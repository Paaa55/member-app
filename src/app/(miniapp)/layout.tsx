import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { LiffProvider } from '@/providers/LiffProvider';

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

/**
 * LINE MINI App Route Group Layout.
 * Isolates LiffProvider strictly to MINI App and legacy member routes.
 */
export default function MiniAppLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <LiffProvider>{children}</LiffProvider>;
}
