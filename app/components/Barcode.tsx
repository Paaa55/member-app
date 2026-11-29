'use client';

import { useEffect, useRef } from 'react';
import JsBarcode from 'jsbarcode';

interface BarcodeProps {
  value: string;
  format?: 'CODE128' | 'CODE39' | 'EAN13';
  width?: number;
  height?: number;
  displayValue?: boolean;
  className?: string;
  lineColor?: string;
}

export default function Barcode({
  value,
  format = 'CODE128',
  width = 1.9,
  height = 56,
  displayValue = false,
  className = '',
  lineColor = '#0A2518',
}: BarcodeProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (svgRef.current && value) {
      try {
        const cleanValue = value.trim();
        JsBarcode(svgRef.current, cleanValue, {
          format,
          lineColor,
          width,
          height,
          displayValue,
          margin: 0,
          background: 'transparent',
        });
      } catch {
        // Silently ignore invalid characters during typing
      }
    }
  }, [value, format, width, height, displayValue, lineColor]);

  return (
    <svg
      ref={svgRef}
      className={`max-w-full overflow-hidden select-none ${className}`}
      aria-label={`Barcode: ${value}`}
    />
  );
}
