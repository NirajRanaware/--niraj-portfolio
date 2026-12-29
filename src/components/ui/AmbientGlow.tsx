interface AmbientGlowProps {
  className?: string;
}

export function AmbientGlow({ className = '' }: AmbientGlowProps) {
  return (
    <div
      className={`pointer-events-none ambient-lime-glow ${className}`}
      aria-hidden="true"
    />
  );
}
