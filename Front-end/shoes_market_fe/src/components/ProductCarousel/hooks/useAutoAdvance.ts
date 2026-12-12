import {
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

const advanceIntervalMs = 3500;
const resumeAfterInteractionMs = 7000;

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const useAutoAdvance = (
  containerRef: RefObject<HTMLElement | null>,
  isEnabled: boolean,
) => {
  const [isPaused, setIsPaused] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(false);
  const resumeTimerRef = useRef<number | undefined>(undefined);

  const pauseForInteraction = useCallback(() => {
    setIsPaused(true);
    window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(
      () => setIsPaused(false),
      resumeAfterInteractionMs,
    );
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => setIsOnScreen(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.4 },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef]);

  useEffect(() => {
    if (!isEnabled || isPaused || !isOnScreen || prefersReducedMotion()) return;
    const intervalId = window.setInterval(() => {
      const container = containerRef.current;
      const firstCard = container?.firstElementChild as HTMLElement | null;
      if (!container || !firstCard || document.hidden) return;
      const cardGap = parseFloat(getComputedStyle(container).columnGap) || 0;
      const isAtEnd =
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth - 4;
      container.scrollTo({
        left: isAtEnd
          ? 0
          : container.scrollLeft + firstCard.offsetWidth + cardGap,
        behavior: 'smooth',
      });
    }, advanceIntervalMs);
    return () => window.clearInterval(intervalId);
  }, [containerRef, isEnabled, isOnScreen, isPaused]);

  useEffect(() => () => window.clearTimeout(resumeTimerRef.current), []);

  return pauseForInteraction;
};
