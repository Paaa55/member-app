import { Branch, UserLocation } from '@/types/branch';

export interface RouteLineString {
  type: 'LineString';
  coordinates: [number, number][];
}

export interface DrivingRouteResult {
  geometry: RouteLineString;
  distanceMeters: number;
  durationSeconds: number;
}

interface MapboxDirectionsResponse {
  code?: string;
  routes?: Array<{
    distance?: number;
    duration?: number;
    geometry?: {
      type?: string;
      coordinates?: [number, number][];
    };
  }>;
}

/**
 * Fetches a real driving route polyline (GeoJSON LineString) between the user's
 * current coordinates and a selected branch using the Mapbox Directions API v5.
 */
export async function fetchDrivingRoute(
  origin: UserLocation,
  destination: Pick<Branch, 'latitude' | 'longitude'>,
  signal?: AbortSignal,
): Promise<DrivingRouteResult | null> {
  const token = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN?.trim();
  if (!token) return null;

  const coords = `${origin.longitude},${origin.latitude};${destination.longitude},${destination.latitude}`;
  const url =
    `https://api.mapbox.com/directions/v5/mapbox/driving/${coords}` +
    `?geometries=geojson&overview=full&access_token=${encodeURIComponent(token)}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      signal,
    });

    if (!response.ok) return null;

    const data = (await response.json()) as MapboxDirectionsResponse;
    const primaryRoute = data.routes?.[0];
    if (
      data.code !== 'Ok' ||
      !primaryRoute?.geometry ||
      primaryRoute.geometry.type !== 'LineString' ||
      !Array.isArray(primaryRoute.geometry.coordinates) ||
      primaryRoute.geometry.coordinates.length < 2
    ) {
      return null;
    }

    return {
      geometry: {
        type: 'LineString',
        coordinates: primaryRoute.geometry.coordinates,
      },
      distanceMeters: Math.round(primaryRoute.distance ?? 0),
      durationSeconds: Math.round(primaryRoute.duration ?? 0),
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    return null;
  }
}
