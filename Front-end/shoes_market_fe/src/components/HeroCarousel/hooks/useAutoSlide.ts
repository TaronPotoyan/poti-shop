import { useCallback, useEffect, useRef, useState } from 'react';

const slideIntervalMs = 4500;
const resumeAfterInteractionMs = 7000;

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const useAutoSlide = (slideCount: number) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const [isPaused, setIsPaused] = useState(false);
  const resumeTimerRef = useRef<number | undefined>(undefined);

  const goToSlide = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({
      left: index * track.clientWidth,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  const pauseForInteraction = useCallback(() => {
    setIsPaused(true);
    window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(
      () => setIsPaused(false),
      resumeAfterInteractionMs,
    );
  }, []);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || !track.clientWidth) return;
    const visibleIndex = Math.round(track.scrollLeft / track.clientWidth);
    activeIndexRef.current = visibleIndex;
    setActiveIndex(visibleIndex);
  };

  useEffect(() => {
    if (isPaused || slideCount < 2 || prefersReducedMotion()) return;
    const intervalId = window.setInterval(() => {
      if (document.hidden) return;
      goToSlide((activeIndexRef.current + 1) % slideCount);
    }, slideIntervalMs);
    return () => window.clearInterval(intervalId);
  }, [goToSlide, isPaused, slideCount]);

  useEffect(() => () => window.clearTimeout(resumeTimerRef.current), []);

  return {
    trackRef,
    activeIndex,
    goToSlide,
    handleScroll,
    pauseForInteraction,
  };
};
