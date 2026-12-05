import React, { useEffect, useState } from 'react';
import { Landmark } from 'lucide-react';

interface ArchivalImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  archivalTone?: boolean;
  fallbackLabel?: string;
}

export const ArchivalImage: React.FC<ArchivalImageProps> = ({
  src,
  alt,
  archivalTone = false,
  fallbackLabel,
  className = '',
  style,
  ...rest
}) => {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#3F5145] via-[#6B3E26] to-[#B8864B] p-6 text-center text-[#F5EFE5] ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#E8DCC8]/50 bg-[#3F5145]/60">
          <Landmark className="h-6 w-6 text-[#F5EFE5]" />
        </div>
        <p className="font-serif text-sm font-semibold tracking-wide">
          {fallbackLabel || alt}
        </p>
        <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#E8DCC8]">
          Archival Plate
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#E8DCC8]/50">
      <img
        src={src}
        alt={alt}
        onError={() => setErrored(true)}
        style={{
          ...style,
          filter: archivalTone
            ? 'sepia(38%) contrast(106%) brightness(95%) saturate(76%)'
            : style?.filter,
        }}
        className={className}
        {...rest}
      />
    </div>
  );
};
