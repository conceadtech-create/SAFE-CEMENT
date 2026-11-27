import React, { useState } from 'react';
import { Shield } from 'lucide-react';

export const OFFICIAL_LOGO_SRC =
  '/assets/aistudio/logo_safe_cement-removebg-preview_91c426e1.png';

export const BrandLogoMark: React.FC<{
  className?: string;
  variant?: 'light' | 'dark';
}> = ({ className = 'h-12 w-auto', variant = 'light' }) => {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <span className="font-display font-extrabold text-lg tracking-tight text-[#0B1F3B]">
        SAFE CEMENT
      </span>
    );
  }

  const img = (
    <img
      src={OFFICIAL_LOGO_SRC}
      alt="SAFE CEMENT Logo"
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={`object-contain shrink-0 select-none ${className}`}
    />
  );

  if (variant === 'dark') {
    return (
      <div className="inline-flex items-center justify-center bg-white rounded-lg px-2.5 py-1.5 shadow-sm shrink-0">
        {img}
      </div>
    );
  }

  return img;
};

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...rest
}) => {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 text-slate-200 p-6 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || 'SAFE CEMENT visual'}
      >
        <Shield className="w-10 h-10 text-red-500 mb-3 opacity-90" />
        <span className="font-display font-semibold text-sm tracking-tight text-white">
          {fallbackTitle || alt || 'SAFE CEMENT'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
      {...rest}
    />
  );
};
