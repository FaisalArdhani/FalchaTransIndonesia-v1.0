import { useEffect, useState } from 'react';

export function CarImage({
  src,
  alt,
  className = '',
  lazy = true,
  fallbackLabel = 'Foto mobil',
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  if (!src || failed) {
    return (
      <div className={`${className} image-fallback`} role="img" aria-label={alt}>
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path d="M9 40h46l-4-13-8-6H23l-9 6-5 13Z" />
          <circle cx="19" cy="42" r="5" />
          <circle cx="45" cy="42" r="5" />
          <path d="M15 30h34M24 30l3-6h12l4 6" />
        </svg>
        <span>{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={lazy ? 'lazy' : 'eager'}
      onError={() => setFailed(true)}
    />
  );
}
