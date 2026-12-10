'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import { useGeolocation } from '@/hooks/useGeolocation';
import { calculateHaversineDistanceMeters } from '@/lib/geo';
import { fetchBranches } from '@/services/branchesApi';
import {
  DrivingDistanceMetric,
  fetchDrivingDistances,
} from '@/services/mapboxMatrixApi';
import {
  fetchDrivingRoute,
  RouteLineString,
} from '@/services/mapboxDirectionsApi';
import { Branch, BranchSortMode, BranchWithDistance } from '@/types/branch';

import BranchMap from './BranchMap';
import BranchSearchFilter from './BranchSearchFilter';
import BranchList from './BranchList';
import BranchDetailSheet from './BranchDetailSheet';

const NEARBY_LIMIT = 5;
const MATRIX_CANDIDATE_LIMIT = 15;

interface NearbyBranchesViewProps {
  /**
   * When true, renders directly inside the main LINE MINI App dashboard shell
   * (without duplicating outer <main> wrapper).
   */
  embedded?: boolean;
}

export default function NearbyBranchesView({
  embedded = false,
}: NearbyBranchesViewProps) {
  const {
    location,
    status: geoStatus,
    errorMessage: geoErrorMessage,
    requestLocation,
  } = useGeolocation(true);

  const [rawBranches, setRawBranches] = useState<Branch[]>([]);
  const [isLoadingBranches, setIsLoadingBranches] = useState(true);

  const [drivingMetrics, setDrivingMetrics] = useState<
    Record<string, DrivingDistanceMetric>
  >({});
  const [isCalculatingDriving, setIsCalculatingDriving] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<BranchSortMode>('distance');
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [focusNonce, setFocusNonce] = useState(0);
  const [isMapExpanded, setIsMapExpanded] = useState(false);
  const [routeGeometry, setRouteGeometry] = useState<RouteLineString | null>(null);

  const loadBranches = useCallback(async (signal?: AbortSignal, showLoading = true) => {
    if (showLoading) {
      setIsLoadingBranches(true);
    }
    try {
      const result = await fetchBranches(signal);
      setRawBranches(result.branches);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
    } finally {
      if (!signal?.aborted) {
        setIsLoadingBranches(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    queueMicrotask(() => {
      if (!controller.signal.aborted) {
        void loadBranches(controller.signal, false);
      }
    });
    return () => controller.abort();
  }, [loadBranches]);

  // Pre-filter closest candidates with Haversine (up to 15), then fetch real driving distances via Mapbox Matrix API
  useEffect(() => {
    if (!location || rawBranches.length === 0) {
      return;
    }

    const candidates = [...rawBranches]
      .sort((a, b) => {
        const distA = calculateHaversineDistanceMeters(
          location.latitude,
          location.longitude,
          a.latitude,
          a.longitude,
        );
        const distB = calculateHaversineDistanceMeters(
          location.latitude,
          location.longitude,
          b.latitude,
          b.longitude,
        );
        return distA - distB;
      })
      .slice(0, MATRIX_CANDIDATE_LIMIT);

    const controller = new AbortController();
    queueMicrotask(() => {
      if (!controller.signal.aborted) {
        setIsCalculatingDriving(true);
      }
    });

    fetchDrivingDistances(location, candidates, controller.signal)
      .then((metrics) => {
        if (!controller.signal.aborted) {
          setDrivingMetrics(metrics);
        }
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsCalculatingDriving(false);
        }
      });

    return () => controller.abort();
  }, [location, rawBranches]);

  // Attach real road driving distance when available, gracefully falling back to Haversine
  const branchesWithDistance = useMemo<BranchWithDistance[]>(() => {
    return rawBranches.map((branch) => {
      if (!location) {
        return {
          ...branch,
          distanceMeters: null,
          distanceKm: null,
          durationSeconds: null,
          distanceSource: null,
        };
      }

      const driving = drivingMetrics[branch.id];
      if (driving) {
        return {
          ...branch,
          distanceMeters: driving.distanceMeters,
          distanceKm: Number((driving.distanceMeters / 1000).toFixed(2)),
          durationSeconds: driving.durationSeconds,
          distanceSource: 'driving',
        };
      }

      const straightMeters = calculateHaversineDistanceMeters(
        location.latitude,
        location.longitude,
        branch.latitude,
        branch.longitude,
      );

      return {
        ...branch,
        distanceMeters: straightMeters,
        distanceKm: Number((straightMeters / 1000).toFixed(2)),
        durationSeconds: null,
        distanceSource: 'straight_line',
      };
    });
  }, [rawBranches, location, drivingMetrics]);

  const hasDrivingDistances = useMemo(
    () => branchesWithDistance.some((b) => b.distanceSource === 'driving'),
    [branchesWithDistance],
  );

  const displayedBranches = useMemo<BranchWithDistance[]>(() => {
    const keyword = searchQuery.trim().toLowerCase();

    const filtered = keyword
      ? branchesWithDistance.filter(
          (branch) =>
            branch.name.toLowerCase().includes(keyword) ||
            branch.address.toLowerCase().includes(keyword) ||
            branch.branchCode.toLowerCase().includes(keyword),
        )
      : [...branchesWithDistance];

    if (sortMode === 'distance' && location) {
      filtered.sort((a, b) => {
        if (a.distanceSource !== b.distanceSource) {
          if (a.distanceSource === 'driving') return -1;
          if (b.distanceSource === 'driving') return 1;
        }
        return (
          (a.distanceMeters ?? Number.POSITIVE_INFINITY) -
          (b.distanceMeters ?? Number.POSITIVE_INFINITY)
        );
      });
    } else {
      filtered.sort((a, b) => a.branchCode.localeCompare(b.branchCode, 'th'));
    }

    // In "Nearby" mode without a search filter, show only the top 5 nearest branches
    if (sortMode === 'distance' && !keyword) {
      return filtered.slice(0, NEARBY_LIMIT);
    }

    return filtered;
  }, [branchesWithDistance, searchQuery, sortMode, location]);

  const selectedBranch = useMemo<BranchWithDistance | null>(() => {
    if (!selectedBranchId) return null;
    return branchesWithDistance.find((b) => b.id === selectedBranchId) ?? null;
  }, [branchesWithDistance, selectedBranchId]);

  // Fetch driving route polyline from user's location to the selected branch
  useEffect(() => {
    if (!location || !selectedBranch) {
      queueMicrotask(() => setRouteGeometry(null));
      return;
    }

    const controller = new AbortController();
    fetchDrivingRoute(location, selectedBranch, controller.signal)
      .then((route) => {
        if (!controller.signal.aborted) {
          setRouteGeometry(route?.geometry ?? null);
        }
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (!controller.signal.aborted) {
          setRouteGeometry(null);
        }
      });

    return () => controller.abort();
  }, [location, selectedBranch, focusNonce]);

  const handleFocusBranchFromList = useCallback((branch: BranchWithDistance) => {
    setSelectedBranchId(branch.id);
    setFocusNonce((n) => n + 1);
    setIsDetailOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenBranchDetailFromList = useCallback((branch: BranchWithDistance) => {
    setSelectedBranchId(branch.id);
    setFocusNonce((n) => n + 1);
    setIsDetailOpen(true);
  }, []);

  const handleSelectBranchFromMap = useCallback((branch: BranchWithDistance) => {
    setSelectedBranchId(branch.id);
    setFocusNonce((n) => n + 1);
    setIsDetailOpen(true);
  }, []);

  const handleShowAllBranches = useCallback(() => {
    setSearchQuery('');
    setSortMode('all');
  }, []);

  const content = (
    <div className="space-y-3.5">
      {/* 1. Prominent Interactive Mapbox Section */}
      <BranchMap
        branches={displayedBranches}
        userLocation={location}
        geoStatus={geoStatus}
        selectedBranchId={selectedBranchId}
        focusNonce={focusNonce}
        routeGeometry={routeGeometry}
        onSelectBranch={handleSelectBranchFromMap}
        onRequestLocation={requestLocation}
        isExpanded={isMapExpanded}
        onToggleExpand={() => setIsMapExpanded((prev) => !prev)}
      />

      {/* 2. Search, Filter & Geolocation Guidance */}
      <BranchSearchFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortMode={sortMode}
        onChangeSortMode={setSortMode}
        totalCount={rawBranches.length}
        matchedCount={displayedBranches.length}
        hasUserLocation={Boolean(location)}
        hasDrivingDistances={hasDrivingDistances}
        isCalculatingDriving={isCalculatingDriving}
        geoStatus={geoStatus}
        geoErrorMessage={geoErrorMessage}
        onRequestLocation={requestLocation}
        onShowAllBranches={handleShowAllBranches}
      />

      {/* 3. Nearby Branches List */}
      <BranchList
        branches={displayedBranches}
        selectedBranchId={selectedBranchId}
        isLoading={isLoadingBranches}
        searchQuery={searchQuery}
        onFocusBranch={handleFocusBranchFromList}
        onOpenBranchDetail={handleOpenBranchDetailFromList}
        onClearSearch={() => setSearchQuery('')}
      />

      {/* 4. Branch Detail Bottom Sheet (Matches Promotion Detail Modal Style) */}
      <BranchDetailSheet
        branch={isDetailOpen ? selectedBranch : null}
        userLocation={location}
        onClose={() => setIsDetailOpen(false)}
      />
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <main className="min-h-dvh tj-page-bg text-[#112418] pt-[calc(0.875rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] selection:bg-[#04A148]/20">
      <div className="max-w-md mx-auto px-4">{content}</div>
    </main>
  );
}
