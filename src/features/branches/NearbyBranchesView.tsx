'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

import { useGeolocation } from '@/hooks/useGeolocation';
import { calculateHaversineDistanceMeters } from '@/lib/geo';
import { fetchBranches } from '@/services/branchesApi';
import { Branch, BranchSortMode, BranchWithDistance } from '@/types/branch';
import { IconArrowLeft, IconRefresh, IconStore } from '@/components/ui/Icons';

import BranchMap from './BranchMap';
import BranchSearchFilter from './BranchSearchFilter';
import BranchList from './BranchList';
import BranchDetailSheet from './BranchDetailSheet';

interface NearbyBranchesViewProps {
  /**
   * When true, renders as an in-dashboard tab/page inside the main LINE MINI App
   * shell (preserving DashboardHeader & BottomNav, matching CouponsTab).
   */
  embedded?: boolean;
  onBack?: () => void;
}

export default function NearbyBranchesView({
  embedded = false,
  onBack,
}: NearbyBranchesViewProps) {
  const router = useRouter();
  const {
    location,
    status: geoStatus,
    errorMessage: geoErrorMessage,
    requestLocation,
  } = useGeolocation(true);

  const [rawBranches, setRawBranches] = useState<Branch[]>([]);
  const [isLoadingBranches, setIsLoadingBranches] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<BranchSortMode>('distance');
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [focusNonce, setFocusNonce] = useState(0);
  const [isMapExpanded, setIsMapExpanded] = useState(false);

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

  const branchesWithDistance = useMemo<BranchWithDistance[]>(() => {
    return rawBranches.map((branch) => {
      if (!location) {
        return {
          ...branch,
          distanceMeters: null,
          distanceKm: null,
        };
      }

      const distanceMeters = calculateHaversineDistanceMeters(
        location.latitude,
        location.longitude,
        branch.latitude,
        branch.longitude,
      );

      return {
        ...branch,
        distanceMeters,
        distanceKm: Number((distanceMeters / 1000).toFixed(2)),
      };
    });
  }, [rawBranches, location]);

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
      filtered.sort(
        (a, b) =>
          (a.distanceMeters ?? Number.POSITIVE_INFINITY) -
          (b.distanceMeters ?? Number.POSITIVE_INFINITY),
      );
    } else {
      filtered.sort((a, b) => a.branchCode.localeCompare(b.branchCode, 'th'));
    }

    return filtered;
  }, [branchesWithDistance, searchQuery, sortMode, location]);

  const selectedBranch = useMemo<BranchWithDistance | null>(() => {
    if (!selectedBranchId) return null;
    return branchesWithDistance.find((b) => b.id === selectedBranchId) ?? null;
  }, [branchesWithDistance, selectedBranchId]);

  const handleSelectBranchFromList = useCallback((branch: BranchWithDistance) => {
    setSelectedBranchId(branch.id);
    setFocusNonce((n) => n + 1);
    setIsDetailOpen(true);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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

  const handleBack = useCallback(() => {
    if (onBack) {
      onBack();
      return;
    }
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/liff-test');
    }
  }, [onBack, router]);

  const content = (
    <div className="space-y-3.5">
      {/* Embedded Tab Header (Matches CouponsTab.tsx style seamlessly) */}
      {embedded && (
        <div className="flex items-center justify-between gap-2 px-0.5">
          <div className="flex items-center gap-2 min-w-0">
            {onBack && (
              <button
                type="button"
                onClick={handleBack}
                aria-label="กลับหน้าหลัก"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#0C2918] border border-[#04A148]/18 shadow-2xs hover:bg-[#E9F7EF] hover:text-[#027A36] active:scale-95 transition"
              >
                <IconArrowLeft className="h-4 w-4" />
              </button>
            )}
            <div className="min-w-0">
              <h2 className="text-base font-extrabold text-[#0C2918] leading-tight">
                เตือนใจใกล้ฉัน
              </h2>
              <p className="text-xs text-gray-500">
                แตะหมุดบนแผนที่หรือเลือกรายการเพื่อดูรายละเอียดสาขา
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full bg-[#E9F7EF] border border-[#04A148]/20 px-3 py-1 text-xs font-extrabold text-[#027A36]">
            {rawBranches.length} สาขา
          </span>
        </div>
      )}

      {/* 1. Prominent Interactive Mapbox Section */}
      <BranchMap
        branches={displayedBranches}
        userLocation={location}
        geoStatus={geoStatus}
        selectedBranchId={selectedBranchId}
        focusNonce={focusNonce}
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
        onSelectBranch={handleSelectBranchFromList}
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
    <main className="min-h-dvh tj-page-bg text-[#112418] pb-[calc(2rem+env(safe-area-inset-bottom))] selection:bg-[#04A148]/20">
      {/* Standalone Route Sticky Header (/branches) */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#04A148]/12 pt-[env(safe-area-inset-top)] shadow-[0_2px_12px_rgba(12,41,24,0.04)]">
        <div className="max-w-md mx-auto px-4 py-2.5 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={handleBack}
              aria-label="กลับหน้าหลัก"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F2F9F5] text-[#0C2918] border border-[#04A148]/18 hover:bg-[#E9F7EF] hover:text-[#027A36] active:scale-95 transition"
            >
              <IconArrowLeft className="h-4.5 w-4.5" />
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#06B853] to-[#027A36] text-white shadow-[0_4px_12px_rgba(4,161,72,0.28)]">
                <IconStore className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0">
                <h1 className="text-[15px] font-extrabold text-[#0C2918] tracking-tight leading-tight truncate">
                  เตือนใจใกล้ฉัน
                </h1>
                <p className="text-[11px] font-semibold text-[#027A36] leading-tight mt-0.5 truncate">
                  ค้นหาสาขาใกล้ตำแหน่งของคุณ
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void loadBranches()}
            disabled={isLoadingBranches}
            aria-label="รีเฟรชข้อมูลสาขา"
            title="รีเฟรชข้อมูลสาขา"
            className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-white text-[#143723] border border-gray-200/90 shadow-xs hover:text-[#027A36] hover:border-[#04A148]/45 active:scale-95 transition disabled:opacity-50"
          >
            <div className={isLoadingBranches ? 'animate-spin text-[#04A148]' : ''}>
              <IconRefresh className="h-3.5 w-3.5" />
            </div>
          </button>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 pt-3.5">{content}</div>
    </main>
  );
}
