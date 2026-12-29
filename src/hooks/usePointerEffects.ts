import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

interface PointerSpotlightOptions {
  disabled: boolean;
  onCoordsChange?: (x: number, y: number) => void;
}

export function usePointerSpotlight(
  spotlightRef: RefObject<HTMLDivElement>,
  options: PointerSpotlightOptions,
): void {
  const { disabled, onCoordsChange } = options;
  const callbackRef = useRef(onCoordsChange);
  callbackRef.current = onCoordsChange;

  useEffect(() => {
    if (disabled) return;
    const hasFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: fine)').matches;
    if (!hasFinePointer) return;

    let rafId = 0;
    const handleMove = (event: PointerEvent) => {
      if (rafId) window.cancelAnimationFrame(rafId);
      const { clientX, clientY } = event;
      rafId = window.requestAnimationFrame(() => {
        const el = spotlightRef.current;
        if (el) {
          el.style.setProperty('--mx', `${clientX}px`);
          el.style.setProperty('--my', `${clientY}px`);
        }
        callbackRef.current?.(Math.round(clientX), Math.round(clientY));
      });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
    };
  }, [spotlightRef, disabled]);
}
