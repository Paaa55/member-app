import { Branch, UserLocation } from '@/types/branch';

export interface DrivingDistanceMetric {
  distanceMeters: number;
  durationSeconds: number | null;
}

interface MapboxMatrixResponse {
  code?: string;
  distances?: Array<Array<number | null>>;
  durations?: Array<Array<number | null>>;
}

// Mapbox Matrix API v1 allows up to 25 coordinates total (1 source + 24 destinations)
const MAX_DESTINATIONS_PER_BATCH = 24;

/**
 * Fetches real road driving distances and estimated travel times from the user's
 * current coordinates to each branch using the Mapbox Directions Matrix API.
 *
 * Returns a map keyed by `branch.id`. Any branch without a routable road result
 * is omitted so the caller can gracefully fall back to Haversine distance.
 */
export async function fetchDrivingDistances(
  origin: UserLocation,
  branches: Branch[],
  signal?: AbortSignal,
): Promise<Record<string, DrivingDistanceMetric>> {
  const token = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN?.trim();
  if (!token || branches.length === 0) {
    return {};
  }

  const results: Record<string, DrivingDistanceMetric> = {};

  for (let start = 0; start < branches.length; start += MAX_DESTINATIONS_PER_BATCH) {
    const batch = branches.slice(start, start + MAX_DESTINATIONS_PER_BATCH);
    const coordinates = [
      `${origin.longitude},${origin.latitude}`,
      ...batch.map((branch) => `${branch.longitude},${branch.latitude}`),
    ].join(';');

    const destinationIndices = batch.map((_, index) => index + 1).join(';');
    const url =
      `https://api.mapbox.com/directions-matrix/v1/mapbox/driving/${coordinates}` +
      `?sources=0&destinations=${destinationIndices}&annotations=distance,duration` +
      `&access_token=${encodeURIComponent(token)}`;

    try {
      const response = await fetch(url, {
        method: 'GET',
        signal,
      });

      if (!response.ok) continue;

      const data = (await response.json()) as MapboxMatrixResponse;
      if (data.code !== 'Ok' || !Array.isArray(data.distances?.[0])) continue;

      const rowDistances = data.distances[0];
      const rowDurations = data.durations?.[0];

      batch.forEach((branch, idx) => {
        const dist = rowDistances[idx];
        const dur = rowDurations?.[idx];
        if (typeof dist === 'number' && Number.isFinite(dist) && dist >= 0) {
          results[branch.id] = {
            distanceMeters: Math.round(dist),
            durationSeconds:
              typeof dur === 'number' && Number.isFinite(dur) && dur >= 0
                ? Math.round(dur)
                : null,
          };
        }
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
      // Network/API hiccup on a batch: leave missing branches to fallback cleanly
    }
  }

  return results;
}
