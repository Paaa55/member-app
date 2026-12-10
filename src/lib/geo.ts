import { Branch, UserLocation } from '@/types/branch';

const EARTH_RADIUS_METERS = 6_371_000;

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Calculates straight-line (great-circle) distance between two WGS-84 coordinates
 * using the Haversine formula. Returns distance in meters.
 *
 * Used as a resilient fallback when road-routing distance (Mapbox Matrix API) is unavailable.
 */
export function calculateHaversineDistanceMeters(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(EARTH_RADIUS_METERS * c);
}

/**
 * Formats distance for Thai UI display:
 * - Under 1 km: meters (e.g. "450 ม.")
 * - 1 km and above: kilometers with appropriate rounding (e.g. "2.4 กม.", "15 กม.")
 */
export function formatDistance(meters: number | null | undefined): string | null {
  if (meters === null || meters === undefined || Number.isNaN(meters) || meters < 0) {
    return null;
  }

  if (meters < 1000) {
    const roundedMeters =
      meters < 100 ? Math.max(1, Math.round(meters)) : Math.round(meters / 10) * 10;
    return `${roundedMeters.toLocaleString('th-TH')} ม.`;
  }

  const km = meters / 1000;
  if (km < 100) {
    return `${km.toFixed(1)} กม.`;
  }

  return `${Math.round(km).toLocaleString('th-TH')} กม.`;
}

/** Backwards-compatible alias */
export const formatStraightLineDistance = formatDistance;

/**
 * Formats driving duration in seconds into concise Thai travel time (e.g. "6 นาที", "1 ชม. 15 นาที").
 */
export function formatDrivingDuration(seconds: number | null | undefined): string | null {
  if (seconds === null || seconds === undefined || Number.isNaN(seconds) || seconds < 0) {
    return null;
  }

  const totalMinutes = Math.max(1, Math.round(seconds / 60));
  if (totalMinutes < 60) {
    return `${totalMinutes} นาที`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;
  if (remainingMinutes === 0) {
    return `${hours} ชม.`;
  }
  return `${hours} ชม. ${remainingMinutes} นาที`;
}

/**
 * Builds a Google Maps navigation deep link compatible with mobile browsers,
 * iOS, Android, and LINE MINI App external navigation.
 */
export function buildNavigationUrl(
  branch: Pick<Branch, 'latitude' | 'longitude' | 'name'>,
  userLocation?: UserLocation | null,
): string {
  const params = new URLSearchParams({
    api: '1',
    destination: `${branch.latitude},${branch.longitude}`,
    travelmode: 'driving',
  });

  if (userLocation) {
    params.set('origin', `${userLocation.latitude},${userLocation.longitude}`);
  }

  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/**
 * Sanitizes a branch phone string for use in `tel:` links.
 */
export function buildTelHref(phone: string | null | undefined): string | null {
  if (!phone) return null;
  const cleaned = phone.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : null;
}
