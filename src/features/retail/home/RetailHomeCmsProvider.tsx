'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { getApiBaseUrl } from '@/services/apiClient';
import {
  fetchPublicRetailBlocks,
  type PublicCmsRetailBlock,
} from '@/services/cmsApi';

interface RetailHomeCmsContextValue {
  blocks: PublicCmsRetailBlock[];
  isLoading: boolean;
}

const RetailHomeCmsContext = createContext<RetailHomeCmsContextValue>({
  blocks: [],
  isLoading: false,
});

export function RetailHomeCmsProvider({ children }: { children: ReactNode }) {
  const [blocks, setBlocks] = useState<PublicCmsRetailBlock[]>([]);
  const [isLoading, setIsLoading] = useState(() => Boolean(getApiBaseUrl()));

  useEffect(() => {
    if (!getApiBaseUrl()) return;
    const controller = new AbortController();

    fetchPublicRetailBlocks(controller.signal)
      .then((liveBlocks) => {
        if (controller.signal.aborted) return;
        setBlocks(liveBlocks);
        setIsLoading(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <RetailHomeCmsContext.Provider value={{ blocks, isLoading }}>
      {children}
    </RetailHomeCmsContext.Provider>
  );
}

export function useRetailHomeCms() {
  return useContext(RetailHomeCmsContext);
}
