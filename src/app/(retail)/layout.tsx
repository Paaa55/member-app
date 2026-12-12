import type { ReactNode } from 'react';

/**
 * Retail Website Route Group Layout.
 * Intentionally isolated from LiffProvider so public retail pages
 * never initialize LIFF or trigger automatic LINE login.
 */
export default function RetailLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <div className="flex-1 flex flex-col">{children}</div>;
}
