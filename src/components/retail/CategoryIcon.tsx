import { ProductCategory } from '@/types/retail';

interface CategoryIconProps {
  iconKey: ProductCategory['iconKey'];
  className?: string;
}

export default function CategoryIcon({
  iconKey,
  className = 'w-6 h-6',
}: CategoryIconProps) {
  switch (iconKey) {
    case 'groceries':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 7h12l-1.2 12a2 2 0 01-2 1.8H9.2a2 2 0 01-2-1.8L6 7zM9 7V5a3 3 0 016 0v2M9 12h6" />
        </svg>
      );
    case 'beverages':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 3h8l-1 5v11a2 2 0 01-2 2h-2a2 2 0 01-2-2V8L8 3zM9 12h6" />
        </svg>
      );
    case 'homecare':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5M5 9.5V20a1 1 0 001 1h12a1 1 0 001-1V9.5M9 14h6M12 11v6" />
        </svg>
      );
    case 'kitchen':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 11h16M5 11v5a4 4 0 004 4h6a4 4 0 004-4v-5M9 7h6M12 4v3" />
        </svg>
      );
    case 'personal':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m-3 0h6m-5 0h4l1 4v8a2 2 0 01-2 2h-2a2 2 0 01-2-2v-8l1-4z" />
        </svg>
      );
    case 'snacks':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 4h12l1 16H5L6 4zM9 10h6M9 14h6" />
        </svg>
      );
    case 'fresh':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 20c4.5 0 8-3.5 8-8 0-4-3-7-7-7-3 0-5 2-5 5 0 3.5 2.5 6 6 6M12 5C9.5 3.5 7 3.5 5 5c0 4 2.5 7 7 7" />
        </svg>
      );
    case 'seasonal':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 12v8a1 1 0 01-1 1H5a1 1 0 01-1-1v-8m16 0H4m16 0V8a1 1 0 00-1-1H5a1 1 0 00-1 1v4m8-5v14m0-14H8.5a2.5 2.5 0 110-5C10.8 2 12 4.5 12 7zm0 0h3.5a2.5 2.5 0 100-5C13.2 2 12 4.5 12 7z" />
        </svg>
      );
  }
}
