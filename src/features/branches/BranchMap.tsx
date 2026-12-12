'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

import { DEFAULT_MAP_CENTER } from '@/data/demoBranches';
import { RouteLineString } from '@/services/mapboxDirectionsApi';
import { BranchWithDistance, GeolocationStatus, UserLocation } from '@/types/branch';
import { IconAlertTriangle, IconLocate, IconMap } from '@/components/ui/Icons';

const ROUTE_SOURCE_ID = 'tj-driving-route-source';
const ROUTE_CASING_LAYER_ID = 'tj-driving-route-casing';
const ROUTE_LINE_LAYER_ID = 'tj-driving-route-line';

interface BranchMapProps {
  branches: BranchWithDistance[];
  userLocation: UserLocation | null;
  geoStatus: GeolocationStatus;
  selectedBranchId: string | null;
  focusNonce: number;
  routeGeometry: RouteLineString | null;
  onSelectBranch: (branch: BranchWithDistance) => void;
  onRequestLocation: () => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
  heightClassName?: string;
}

function createBranchMarkerElement(
  branch: BranchWithDistance,
  isSelected: boolean,
): HTMLButtonElement {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', `เลือกสาขา ${branch.name}`);
  button.className = 'group relative flex flex-col items-center cursor-pointer focus:outline-none';
  button.style.zIndex = isSelected ? '20' : '10';

  if (isSelected) {
    const label = document.createElement('span');
    label.textContent = branch.name;
    label.className =
      'mb-1.5 max-w-[190px] truncate rounded-full bg-[#0C2918] px-2.5 py-1 text-[10px] font-extrabold text-white shadow-lg ring-2 ring-white';
    button.appendChild(label);
  }

  const pin = document.createElement('div');
  pin.className = isSelected
    ? 'relative flex h-11 w-11 items-center justify-center rounded-full bg-[#027A36] text-white ring-[3.5px] ring-[#FFF08A] shadow-[0_8px_22px_rgba(2,86,37,0.5)] scale-110 transition-transform'
    : 'relative flex h-10 w-10 items-center justify-center rounded-full bg-[#04A148] text-white ring-[2.5px] ring-white shadow-[0_6px_16px_rgba(2,86,37,0.42)] hover:scale-110 transition-transform';

  pin.innerHTML = `
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M3 9l1.5-5h15L21 9M4 9v11a1 1 0 001 1h14a1 1 0 001-1V9M9 21v-7h6v7M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0" />
    </svg>
  `;

  if (branch.isDemo) {
    const demoDot = document.createElement('span');
    demoDot.textContent = 'D';
    demoDot.title = 'Demo Branch';
    demoDot.className =
      'absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F59E0B] text-[9px] font-black text-white ring-2 ring-white';
    pin.appendChild(demoDot);
  }

  const tip = document.createElement('div');
  tip.className = isSelected
    ? 'h-2.5 w-2.5 -mt-1.5 rotate-45 bg-[#027A36] ring-1 ring-[#FFF08A]/80'
    : 'h-2.5 w-2.5 -mt-1.5 rotate-45 bg-[#04A148]';

  button.appendChild(pin);
  button.appendChild(tip);

  return button;
}

function createUserLocationMarkerElement(): HTMLDivElement {
  const wrapper = document.createElement('div');
  wrapper.setAttribute('aria-label', 'ตำแหน่งปัจจุบันของคุณ');
  wrapper.className = 'relative flex h-9 w-9 items-center justify-center pointer-events-none';

  const pulse = document.createElement('span');
  pulse.className =
    'absolute h-7 w-7 rounded-full bg-[#2563EB]/45 tj-user-marker-pulse';

  const dot = document.createElement('span');
  dot.className =
    'relative h-4.5 w-4.5 rounded-full bg-[#2563EB] ring-[3px] ring-white shadow-[0_2px_12px_rgba(37,99,235,0.65)]';

  wrapper.appendChild(pulse);
  wrapper.appendChild(dot);

  return wrapper;
}

export default function BranchMap({
  branches,
  userLocation,
  geoStatus,
  selectedBranchId,
  focusNonce,
  routeGeometry,
  onSelectBranch,
  onRequestLocation,
  isExpanded,
  onToggleExpand,
  heightClassName,
}: BranchMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const branchMarkersRef = useRef<mapboxgl.Marker[]>([]);
  const userMarkerRef = useRef<mapboxgl.Marker | null>(null);
  const hasAutoFittedRef = useRef(false);

  const [mapError, setMapError] = useState<string | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN?.trim() || '';

  const fitAllBranches = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;

    if (branches.length === 0) {
      if (userLocation) {
        map.flyTo({
          center: [userLocation.longitude, userLocation.latitude],
          zoom: 14,
          duration: 700,
        });
      }
      return;
    }

    if (branches.length === 1) {
      map.flyTo({
        center: [branches[0].longitude, branches[0].latitude],
        zoom: 15,
        duration: 700,
      });
      return;
    }

    const bounds = new mapboxgl.LngLatBounds();
    for (const branch of branches) {
      bounds.extend([branch.longitude, branch.latitude]);
    }

    if (userLocation) {
      const nearestMeters = branches.reduce(
        (min, b) =>
          b.distanceMeters !== null && b.distanceMeters < min ? b.distanceMeters : min,
        Number.POSITIVE_INFINITY,
      );
      if (nearestMeters <= 80_000) {
        bounds.extend([userLocation.longitude, userLocation.latitude]);
      }
    }

    map.fitBounds(bounds, {
      padding: { top: 56, bottom: 56, left: 44, right: 44 },
      maxZoom: 15,
      duration: 750,
    });
  }, [branches, userLocation]);

  useEffect(() => {
    if (!mapboxToken || !mapContainerRef.current) return;

    let mapInstance: mapboxgl.Map | null = null;
    try {
      mapboxgl.accessToken = mapboxToken;
      mapInstance = new mapboxgl.Map({
        container: mapContainerRef.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: DEFAULT_MAP_CENTER,
        zoom: 12.6,
        attributionControl: true,
        cooperativeGestures: false,
      });

      mapInstance.addControl(
        new mapboxgl.NavigationControl({ showCompass: false, showZoom: true }),
        'top-right',
      );

      mapInstance.on('load', () => {
        if (mapInstance && !mapInstance.getSource(ROUTE_SOURCE_ID)) {
          mapInstance.addSource(ROUTE_SOURCE_ID, {
            type: 'geojson',
            data: {
              type: 'FeatureCollection',
              features: [],
            },
          });

          mapInstance.addLayer({
            id: ROUTE_CASING_LAYER_ID,
            type: 'line',
            source: ROUTE_SOURCE_ID,
            layout: {
              'line-join': 'round',
              'line-cap': 'round',
            },
            paint: {
              'line-color': '#FFFFFF',
              'line-width': 8,
              'line-opacity': 0.92,
            },
          });

          mapInstance.addLayer({
            id: ROUTE_LINE_LAYER_ID,
            type: 'line',
            source: ROUTE_SOURCE_ID,
            layout: {
              'line-join': 'round',
              'line-cap': 'round',
            },
            paint: {
              'line-color': '#04A148',
              'line-width': 4.5,
              'line-opacity': 0.95,
            },
          });
        }

        setMapReady(true);
        setMapError(null);
      });

      mapInstance.on('error', (event) => {
        if (!mapInstance?.loaded() && event?.error) {
          setMapError('ไม่สามารถโหลดแผนที่ Mapbox ได้ กรุณาตรวจสอบ Token หรือการเชื่อมต่ออินเทอร์เน็ต');
        }
      });

      mapRef.current = mapInstance;
    } catch {
      queueMicrotask(() => {
        setMapError('เบราว์เซอร์ไม่รองรับ WebGL สำหรับแสดงแผนที่ Mapbox');
      });
    }

    return () => {
      branchMarkersRef.current.forEach((marker) => marker.remove());
      branchMarkersRef.current = [];
      userMarkerRef.current?.remove();
      userMarkerRef.current = null;
      mapInstance?.remove();
      mapRef.current = null;
      hasAutoFittedRef.current = false;
      setMapReady(false);
    };
  }, [mapboxToken]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const timer = window.setTimeout(() => {
      map.resize();
    }, 260);
    return () => window.clearTimeout(timer);
  }, [isExpanded]);

  useEffect(() => {
    const container = mapContainerRef.current;
    const map = mapRef.current;
    if (!container || !map || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      map.resize();
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    branchMarkersRef.current.forEach((marker) => marker.remove());
    branchMarkersRef.current = [];

    for (const branch of branches) {
      const isSelected = branch.id === selectedBranchId;
      const el = createBranchMarkerElement(branch, isSelected);
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        onSelectBranch(branch);
      });

      const marker = new mapboxgl.Marker({
        element: el,
        anchor: 'bottom',
      })
        .setLngLat([branch.longitude, branch.latitude])
        .addTo(map);

      branchMarkersRef.current.push(marker);
    }

    if (mapReady && branches.length > 0 && !hasAutoFittedRef.current) {
      hasAutoFittedRef.current = true;
      fitAllBranches();
    }
  }, [branches, selectedBranchId, mapReady, onSelectBranch, fitAllBranches]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (!userLocation) {
      userMarkerRef.current?.remove();
      userMarkerRef.current = null;
      return;
    }

    if (!userMarkerRef.current) {
      const el = createUserLocationMarkerElement();
      userMarkerRef.current = new mapboxgl.Marker({
        element: el,
        anchor: 'center',
      })
        .setLngLat([userLocation.longitude, userLocation.latitude])
        .addTo(map);
    } else {
      userMarkerRef.current.setLngLat([userLocation.longitude, userLocation.latitude]);
    }
  }, [userLocation, mapReady]);

  // Draw or clear the driving route polyline on the map when a branch is selected
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const source = map.getSource(ROUTE_SOURCE_ID) as mapboxgl.GeoJSONSource | undefined;
    if (!source) return;

    if (!routeGeometry || routeGeometry.coordinates.length < 2) {
      source.setData({
        type: 'FeatureCollection',
        features: [],
      });
      return;
    }

    source.setData({
      type: 'Feature',
      properties: {},
      geometry: routeGeometry,
    });

    const bounds = new mapboxgl.LngLatBounds();
    for (const coord of routeGeometry.coordinates) {
      bounds.extend(coord);
    }

    map.fitBounds(bounds, {
      padding: { top: 72, bottom: 72, left: 44, right: 44 },
      maxZoom: 15.5,
      duration: 750,
    });
  }, [routeGeometry, mapReady]);

  // Focus map when user selects a branch (when no route polyline is available to fit)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedBranchId) return;
    if (routeGeometry && routeGeometry.coordinates.length >= 2) return;

    const target = branches.find((b) => b.id === selectedBranchId);
    if (!target) return;

    map.flyTo({
      center: [target.longitude, target.latitude],
      zoom: Math.max(map.getZoom(), 14.8),
      duration: 650,
      essential: true,
    });
  }, [selectedBranchId, focusNonce, branches, routeGeometry]);

  const handleRecenterToUser = () => {
    const map = mapRef.current;
    if (userLocation && map) {
      map.flyTo({
        center: [userLocation.longitude, userLocation.latitude],
        zoom: 15,
        duration: 700,
        essential: true,
      });
      return;
    }

    onRequestLocation();
  };

  if (!mapboxToken) {
    return (
      <div
        className={`relative flex w-full flex-col items-center justify-center rounded-[20px] border border-amber-200 bg-amber-50/90 px-5 text-center ${
          heightClassName ?? 'h-[300px]'
        }`}
      >
        <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
          <IconAlertTriangle className="h-5 w-5" />
        </div>
        <p className="text-sm font-extrabold text-[#0C2918]">
          ยังไม่ได้ตั้งค่า Mapbox Access Token
        </p>
        <p className="mt-1 text-xs leading-relaxed text-gray-600">
          โปรดกำหนดค่า Environment Variable{' '}
          <code className="rounded bg-white px-1.5 py-0.5 text-[11px] font-bold text-[#027A36]">
            NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN
          </code>{' '}
          เพื่อแสดงแผนที่ Mapbox
        </p>
      </div>
    );
  }

  return (
    <div
      className={`tj-mapbox-container relative w-full overflow-hidden rounded-[20px] border-2 border-[#04A148]/22 bg-[#E8F3EC] shadow-[0_10px_28px_-6px_rgba(2,86,37,0.18)] transition-[height] duration-300 ${
        heightClassName ??
        (isExpanded
          ? 'h-[68dvh] min-h-[440px]'
          : 'h-[52dvh] min-h-[360px] max-h-[480px]')
      }`}
    >
      {/* Mapbox Canvas Container */}
      <div ref={mapContainerRef} className="h-full w-full" aria-label="แผนที่สาขาเตือนใจ" />

      {/* Initial tile loading indicator */}
      {!mapReady && !mapError && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#EBF6EF]/85">
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#027A36] shadow-md border border-[#04A148]/18">
            <span className="h-2 w-2 rounded-full bg-[#04A148] animate-ping" />
            <span>กำลังโหลดแผนที่...</span>
          </div>
        </div>
      )}

      {/* Map Runtime Error Fallback */}
      {mapError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 p-5 text-center">
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#C81622]">
            <IconAlertTriangle className="h-5 w-5" />
          </div>
          <p className="text-xs font-extrabold text-[#0C2918]">{mapError}</p>
          <p className="mt-1 text-[11px] text-gray-500">
            ยังสามารถค้นหาและดูรายละเอียดสาขาจากรายการด้านล่างได้
          </p>
        </div>
      )}

      {/* Top-Left Compact Map Legend */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5">
        <div className="flex items-center gap-1.5 rounded-xl bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-[#0C2918] shadow-sm border border-[#04A148]/18">
          <span className="h-2.5 w-2.5 rounded-full bg-[#04A148] ring-2 ring-[#E9F7EF]" />
          <span>สาขา ({branches.length})</span>
        </div>
        {userLocation && (
          <div className="flex items-center gap-1.5 rounded-xl bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-[#1D4ED8] shadow-sm border border-blue-200">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB] ring-2 ring-blue-100" />
            <span>ตำแหน่งคุณ</span>
          </div>
        )}
      </div>

      {/* Bottom-Left: Expand/Compact Map Toggle */}
      <button
        type="button"
        onClick={onToggleExpand}
        className="absolute bottom-8 left-3 z-10 rounded-xl bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#0C2918] shadow-md border border-[#04A148]/18 hover:bg-[#F2FBF6] active:scale-95 transition"
      >
        {isExpanded ? 'ย่อแผนที่' : 'ขยายแผนที่'}
      </button>

      {/* Bottom-Right Floating Map Controls */}
      <div className="absolute bottom-8 right-3 z-10 flex flex-col gap-2">
        <button
          type="button"
          onClick={fitAllBranches}
          title="แสดงสาขาทั้งหมดบนแผนที่"
          aria-label="แสดงสาขาทั้งหมดบนแผนที่"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#0C2918] shadow-md border border-[#04A148]/20 hover:bg-[#F2FBF6] hover:text-[#027A36] active:scale-95 transition"
        >
          <IconMap className="h-4.5 w-4.5" />
        </button>

        <button
          type="button"
          onClick={handleRecenterToUser}
          title="กลับไปยังตำแหน่งปัจจุบัน"
          aria-label="กลับไปยังตำแหน่งปัจจุบัน"
          className={`flex h-10 w-10 items-center justify-center rounded-xl shadow-md border active:scale-95 transition ${
            userLocation
              ? 'bg-[#2563EB] text-white border-white/85 hover:bg-[#1D4ED8]'
              : 'bg-white/95 text-[#027A36] border-[#04A148]/25 hover:bg-[#E9F7EF]'
          }`}
        >
          <IconLocate
            className={`h-4.5 w-4.5 ${geoStatus === 'requesting' ? 'animate-pulse' : ''}`}
          />
        </button>
      </div>
    </div>
  );
}
