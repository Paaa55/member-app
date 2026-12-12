import Image from 'next/image';
import tuenjaiLogo from '@/public/images/brand/tuenjai-logo.png';

type TuenjaiLogoVariant = 'hero' | 'card' | 'header' | 'badge' | 'icon';

interface TuenjaiLogoProps {
  variant?: TuenjaiLogoVariant;
  className?: string;
  priority?: boolean;
}

export default function TuenjaiLogo({
  variant = 'header',
  className = '',
  priority = false,
}: TuenjaiLogoProps) {
  if (variant === 'hero') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-[26px] bg-[#04A148] px-5 py-3.5 shadow-[0_14px_32px_rgba(4,161,72,0.28)] ring-1 ring-white/40 ${className}`}
      >
        <Image
          src={tuenjaiLogo}
          alt="เตือนใจ ครบดี ถูกดี คู่ชุมชน"
          priority={priority}
          className="h-16 sm:h-[72px] w-auto object-contain select-none"
        />
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div
        className={`inline-flex items-center rounded-2xl bg-[#04A148] px-2.5 py-1.5 ring-1 ring-white/25 shadow-sm ${className}`}
      >
        <Image
          src={tuenjaiLogo}
          alt="เตือนใจ ครบดี ถูกดี คู่ชุมชน"
          priority={priority}
          className="h-9 sm:h-10 w-auto object-contain select-none"
        />
      </div>
    );
  }

  if (variant === 'badge') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-2xl bg-[#04A148] px-3.5 py-2 shadow-[0_8px_20px_rgba(4,161,72,0.24)] ring-1 ring-white/30 ${className}`}
      >
        <Image
          src={tuenjaiLogo}
          alt="เตือนใจ ครบดี ถูกดี คู่ชุมชน"
          priority={priority}
          className="h-10 w-auto object-contain select-none"
        />
      </div>
    );
  }

  if (variant === 'icon') {
    return (
      <div
        className={`inline-flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-[#04A148] p-1 shadow-sm ring-1 ring-[#04A148]/25 ${className}`}
      >
        <Image
          src={tuenjaiLogo}
          alt="เตือนใจ"
          priority={priority}
          className="h-full w-full object-contain select-none"
        />
      </div>
    );
  }

  // Default: 'header' — exact 1:1 square brand emblem (width === height)
  return (
    <div
      className={`inline-flex h-11 w-11 aspect-square shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#04A148] p-1.5 shadow-[0_6px_16px_rgba(4,161,72,0.26)] ring-1 ring-[#04A148]/25 ${className}`}
    >
      <Image
        src={tuenjaiLogo}
        alt="เตือนใจ ครบดี ถูกดี คู่ชุมชน"
        priority={priority}
        className="h-full w-full object-contain select-none"
      />
    </div>
  );
}
