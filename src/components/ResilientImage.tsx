import { useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  aspectClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  aspectClassName = '',
  loading = 'lazy',
  fetchPriority,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#18181B] text-[#A1A1AA] p-6 text-center ${aspectClassName} ${className}`}
      >
        <div className="w-8 h-px bg-[#93C5FD] mb-3" aria-hidden="true" />
        <span className="text-xs font-mono tracking-wider text-[#71717A] uppercase">
          Visual Archive
        </span>
        <span className="mt-1.5 text-sm font-medium text-[#F4F4F5] max-w-[22ch]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
