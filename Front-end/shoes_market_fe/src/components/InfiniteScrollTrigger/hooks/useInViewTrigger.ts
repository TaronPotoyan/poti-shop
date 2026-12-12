import { useEffect, useRef } from 'react';

const preloadDistance = '600px 0px';

export const useInViewTrigger = (
  onEnterView: () => void,
  isEnabled: boolean,
) => {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const onEnterViewRef = useRef(onEnterView);

  useEffect(() => {
    onEnterViewRef.current = onEnterView;
  });

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !isEnabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting))
          onEnterViewRef.current();
      },
      { rootMargin: preloadDistance },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isEnabled]);

  return sentinelRef;
};
