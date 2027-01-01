import { Trees } from 'lucide-react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-full'
      : size === 'lg'
        ? 'w-16 h-16 rounded-full'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-full';

  const bg =
    variant === 'light'
      ? 'bg-[#FAF7EE] border-[#DDD4BE] text-[#1B3B2B]'
      : 'bg-[#1F3E2D] border-[#7BA87F]/60 text-[#FAF7EE]';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <Trees
        className={
          size === 'sm'
            ? 'w-3.5 h-3.5 text-[#27573D]'
            : size === 'lg'
              ? 'w-5 h-5 text-[#27573D]'
              : 'w-4 h-4 text-[#27573D]'
        }
      />
      <span
        className={`font-display font-normal leading-none tracking-normal ${
          variant === 'light' ? 'text-[#6B4A31]' : 'text-[#EFE8D3]'
        } ${size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-base' : 'text-xs'}`}
      >
        AV
      </span>
    </span>
  );
}
