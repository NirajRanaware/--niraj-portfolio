import type { RefObject } from 'react';

interface BackgroundLayersProps {
  spotlightRef: RefObject<HTMLDivElement>;
}

export function BackgroundLayers({ spotlightRef }: BackgroundLayersProps) {
  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 bg-tech-grid opacity-45 z-0"
        aria-hidden="true"
      />
      <div
        ref={spotlightRef}
        className="hidden md:block pointer-events-none fixed inset-0 spotlight-layer z-0"
        aria-hidden="true"
      />
    </>
  );
}
