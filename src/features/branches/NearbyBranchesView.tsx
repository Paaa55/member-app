'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

import { useGeolocation } from '@/hooks/useGeolocation';
import { calculateHaversineDistanceMeters } from '@/lib/geo';
import { fetchBranches } from '@/services/branchesApi';
import {
  Branch,
  BranchDataSource,
  BranchSortMode,
  BranchWithDistance,
} from '@/types/branch';
import { IconArrowLeft, IconInfo, IconRefresh, IconStore } from '@/components/ui/Icons';

import BranchMap from './BranchMap';
import BranchSearchFilter from './BranchSearchFilter';
import BranchList from './BranchList';
import BranchDetailSheet from './BranchDetailSheet';

export default function NearbyBranchesView() {
  const router = useRouter();
  const { location, status: geoStatus, errorMessage: geoErrorMessage, requestLocation } =
    useGeolocation(true);

  const [rawBranches, setRawBranches] = useState<Branch[]>([]);
  const [dataSource, setDataSource] = useState<BranchDataSource>('demo');
  const [hasDemoData, setHasDemoData] = useState(false);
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
      setDataSource(result.dataSource);
      setHasDemoData(result.hasDemoData);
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

  // Attach Haversine straight-line distances whenever user location is available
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

  // Filter by search keyword & sort according to active mode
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
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/liff-test');
    }
  }, [router]);

  return (
    <main className="min-h-dvh tj-page-bg text-[#112418] pb-[calc(2rem+env(safe-area-inset-bottom))] selection:bg-[#04A148]/20">
      {/* Sticky LINE MINI App Header */}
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

          <div className="flex items-center gap-1.5 shrink-0">
            {hasDemoData && (
              <span className="rounded-full bg-amber-100 border border-amber-300/80 px-2.5 py-1 text-[10px] font-extrabold text-amber-800">
                Demo Mode
              </span>
            )}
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
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 pt-3.5 space-y-3.5">
        {/* Transparent Demo Notice Banner (only when displaying demo branches) */}
        {hasDemoData && (
          <div className="flex items-start gap-2 rounded-2xl border border-amber-200/90 bg-amber-50/90 px-3.5 py-2.5 text-[11px] text-amber-900">
            <IconInfo className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <p className="leading-relaxed">
              <strong className="font-extrabold">ข้อมูลสาขาจำลอง (Demo Data):</strong>{' '}
              รายการและพิกัดด้านล่างใช้สำหรับทดสอบระบบแผนที่และการค้นหาสาขาเท่านั้น
              {dataSource === 'demo' ? ' พร้อมเชื่อมต่อข้อมูลสาขาจริงจาก API ได้ทันที' : ''}
            </p>
          </div>
        )}

        {/* 1. Interactive Mapbox Section */}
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
      </div>

      {/* 4. Branch Detail Bottom Sheet */}
      <BranchDetailSheet
        branch={isDetailOpen ? selectedBranch : null}
        userLocation={location}
        onClose={() => setIsDetailOpen(false)}
      />
    </main>
  );
}
