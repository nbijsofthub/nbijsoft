import React from 'react';

type BrandLoaderSize = 'sm' | 'md' | 'lg';

const sizeClasses: Record<BrandLoaderSize, { container: string; image: string; ring: string }> = {
  sm: { container: 'w-7 h-7', image: 'w-5 h-5 rounded-[5px]', ring: 'border-2' },
  md: { container: 'w-16 h-16', image: 'w-12 h-12 rounded-xl', ring: 'border-[3px]' },
  lg: { container: 'w-32 h-32', image: 'w-24 h-24 rounded-3xl', ring: 'border-4' },
};

interface BrandLoaderProps {
  size?: BrandLoaderSize;
  label?: string;
  onColoredBackground?: boolean;
  className?: string;
}

export function BrandLoader({ size = 'md', label, onColoredBackground = false, className = '' }: BrandLoaderProps) {
  const sizes = sizeClasses[size];

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`} role="status" aria-label={label || 'Loading'}>
      <div className={`relative ${sizes.container}`} aria-hidden="true">
        <div
          className={`absolute inset-0 rounded-full animate-spin ${sizes.ring} ${
            onColoredBackground
              ? 'border-white/30 border-t-white'
              : 'border-primary-200 dark:border-dark-700 border-t-primary-600 dark:border-t-primary-400'
          }`}
        />
        <img
          src="/favicon-spin.svg"
          alt=""
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${sizes.image}`}
          width={96}
          height={96}
        />
      </div>
      {label && <p className="text-sm text-dark-500 dark:text-dark-400 text-center">{label}</p>}
      <span className="sr-only">Loading…</span>
    </div>
  );
}
