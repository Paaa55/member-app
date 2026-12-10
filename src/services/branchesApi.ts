import { DEMO_BRANCHES } from '@/data/demoBranches';
import { Branch, BranchDataSource, BranchesFetchResult } from '@/types/branch';

interface BranchesApiResponse {
  data?: Branch[];
  meta?: {
    total?: number;
    dataSource?: BranchDataSource;
    hasDemoData?: boolean;
  };
}

function getApiBaseUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (!raw) return null;
  return raw.replace(/\/$/, '');
}

/**
 * Fetches active branches from the NestJS backend (`GET /api/branches`).
 *
 * - When `NEXT_PUBLIC_API_BASE_URL` is configured and `/api/branches` responds
 *   successfully, returns the API payload directly (database or backend demo).
 * - When no backend URL is configured or the API is unreachable during local
 *   frontend demo testing, gracefully falls back to the isolated `DEMO_BRANCHES`
 *   dataset with `dataSource: 'demo'`.
 */
export async function fetchBranches(signal?: AbortSignal): Promise<BranchesFetchResult> {
  const baseUrl = getApiBaseUrl();

  if (!baseUrl) {
    return {
      branches: DEMO_BRANCHES.filter((b) => b.isActive),
      dataSource: 'demo',
      hasDemoData: true,
      fallbackReason: 'ยังไม่ได้ตั้งค่า NEXT_PUBLIC_API_BASE_URL (แสดงข้อมูลจำลอง Demo)',
    };
  }

  try {
    const response = await fetch(`${baseUrl}/api/branches`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const payload = (await response.json()) as BranchesApiResponse | Branch[];
    const items = Array.isArray(payload) ? payload : payload.data ?? [];
    const activeItems = items.filter((branch) => branch.isActive !== false);

    if (activeItems.length === 0) {
      return {
        branches: [],
        dataSource: (!Array.isArray(payload) && payload.meta?.dataSource) || 'database',
        hasDemoData: false,
      };
    }

    const hasDemoData = activeItems.some((branch) => branch.isDemo);
    const dataSource: BranchDataSource =
      (!Array.isArray(payload) && payload.meta?.dataSource) ||
      (hasDemoData ? 'demo' : 'database');

    return {
      branches: activeItems,
      dataSource,
      hasDemoData,
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }

    return {
      branches: DEMO_BRANCHES.filter((b) => b.isActive),
      dataSource: 'demo',
      hasDemoData: true,
      fallbackReason: 'ไม่สามารถเชื่อมต่อ API สาขาได้ชั่วคราว (แสดงข้อมูลจำลอง Demo)',
    };
  }
}

/**
 * Fetches a single branch detail from `GET /api/branches/:id`,
 * falling back cleanly to the isolated demo dataset when API is unavailable.
 */
export async function fetchBranchById(
  id: string,
  signal?: AbortSignal,
): Promise<Branch | null> {
  const baseUrl = getApiBaseUrl();

  if (baseUrl) {
    try {
      const response = await fetch(`${baseUrl}/api/branches/${encodeURIComponent(id)}`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal,
      });

      if (response.ok) {
        return (await response.json()) as Branch;
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
    }
  }

  return DEMO_BRANCHES.find((b) => b.id === id || b.branchCode === id) ?? null;
}
