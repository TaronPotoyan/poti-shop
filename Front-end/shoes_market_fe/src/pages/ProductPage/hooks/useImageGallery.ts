import { useState } from 'react';

export const useImageGallery = (images: string[]) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = Math.min(activeIndex, Math.max(images.length - 1, 0));

  return {
    activeImage: images[safeIndex],
    activeIndex: safeIndex,
    selectImage: setActiveIndex,
    next: () => setActiveIndex((safeIndex + 1) % images.length),
    previous: () =>
      setActiveIndex((safeIndex - 1 + images.length) % images.length),
  };
};
