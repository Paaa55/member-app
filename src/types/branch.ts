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

export interface BranchWithDistance extends Branch {
  /** Straight-line distance in meters (Haversine formula), or null when user location is unavailable */
  distanceMeters: number | null;
  /** Straight-line distance in kilometers (Haversine formula), or null when user location is unavailable */
  distanceKm: number | null;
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
