export interface Branch {
  id: string;
  branchCode: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  phone: string | null;
  openingHours: string | null;
  imageUrl: string | null;
  isActive: boolean;
  isDemo: boolean;
  createdAt: string;
  updatedAt: string;
}

export type DistanceSource = 'driving' | 'straight_line';

export interface BranchWithDistance extends Branch {
  /** Distance in meters (Mapbox driving distance when available, else Haversine fallback) */
  distanceMeters: number | null;
  /** Distance in kilometers */
  distanceKm: number | null;
  /** Estimated driving duration in seconds (available when distanceSource === 'driving') */
  durationSeconds: number | null;
  /** Indicates whether distance is real road driving distance or straight-line fallback */
  distanceSource: DistanceSource | null;
}

export interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

export type GeolocationStatus =
  | 'idle'
  | 'requesting'
  | 'granted'
  | 'denied'
  | 'timeout'
  | 'unavailable'
  | 'unsupported'
  | 'error';

export type BranchDataSource = 'database' | 'demo';

export type BranchSortMode = 'distance' | 'all';

export interface BranchesFetchResult {
  branches: Branch[];
  dataSource: BranchDataSource;
  hasDemoData: boolean;
  fallbackReason?: string;
}
