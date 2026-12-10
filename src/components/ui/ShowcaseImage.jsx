import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export default function ShowcaseImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackGradient = 'from-cyan-900 via-slate-900 to-amber-900',
  badgeText,
  badgeColor = 'cyan',
  children,
}) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      {...(imgError ? { role: 'img', 'aria-label': alt } : {})}
    >
      {!imgError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imgClassName}`}
        />
      ) : (
        <div
          className={`w-full h-full bg-gradient-to-br ${fallbackGradient} flex flex-col items-center justify-center p-4 text-center`}
        >
          <Sparkles className="w-8 h-8 text-white/70 mb-2" />
          <span className="text-xs font-semibold uppercase tracking-wider text-white/80">{alt}</span>
        </div>
      )}

      {badgeText && (
        <div className="absolute top-3.5 left-3.5 z-10">
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider backdrop-blur-md shadow-md ${
              badgeColor === 'amber'
                ? 'bg-amber-500/90 text-slate-950'
                : 'bg-cyan-500/90 text-slate-950'
            }`}
          >
            {badgeText}
          </span>
        </div>
      )}

      {children}
    </div>
  );
}
