import { useState } from 'react';

const fallbackImage =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><rect width="300" height="400" fill="#f2f2f2"/><text x="150" y="210" text-anchor="middle" font-family="Arial" font-size="20" font-weight="700" fill="rgb(255,105,180)">POTI</text></svg>',
  );

export const useImageFallback = (src: string) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const hasFailed = failedSrc === src;
  return {
    imageSrc: hasFailed ? fallbackImage : src,
    isImageLoaded: hasFailed || loadedSrc === src,
    handleLoad: () => setLoadedSrc(src),
    handleError: () => setFailedSrc(src),
  };
};
