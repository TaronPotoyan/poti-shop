import { useEffect, useState } from 'react';

export type SplashPhase = 'intro' | 'exit' | 'done';

const sessionKey = 'shoesMarketSplashSeen';
const introDurationMs = 2300;
const exitDurationMs = 900;
const reducedMotionDurationMs = 600;

const hasSeenSplash = () => {
  try {
    return sessionStorage.getItem(sessionKey) === 'true';
  } catch {
    return false;
  }
};

const markSplashSeen = () => {
  try {
    sessionStorage.setItem(sessionKey, 'true');
  } catch {
    return;
  }
};

export const useSplashScreen = () => {
  const [phase, setPhase] = useState<SplashPhase>(() =>
    hasSeenSplash() ? 'done' : 'intro',
  );
  const isDone = phase === 'done';

  useEffect(() => {
    if (isDone) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const introDuration = prefersReducedMotion
      ? reducedMotionDurationMs
      : introDurationMs;
    const exitDuration = prefersReducedMotion ? 0 : exitDurationMs;
    document.body.style.overflow = 'hidden';

    const exitTimer = setTimeout(() => setPhase('exit'), introDuration);
    const doneTimer = setTimeout(() => {
      markSplashSeen();
      setPhase('done');
    }, introDuration + exitDuration);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = '';
    };
  }, [isDone]);

  const skip = () => {
    markSplashSeen();
    setPhase('done');
  };

  return { phase, skip };
};
