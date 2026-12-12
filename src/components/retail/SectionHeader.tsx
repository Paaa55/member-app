import Link from 'next/link';
import { IconChevronRight } from '@/components/ui/Icons';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionHref,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#027A36] mb-2">
            <span className="h-1.5 w-5 rounded-full bg-[#04A148]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </p>
        )}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C2918] tracking-tight leading-snug">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm sm:text-base text-[#4A6254] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1 self-start sm:self-end text-sm font-bold text-[#027A36] hover:text-[#025625] px-4 py-2 rounded-full border border-[#04A148]/25 bg-white hover:bg-[#F2FAF5] transition shrink-0"
        >
          <span>{actionLabel}</span>
          <IconChevronRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
