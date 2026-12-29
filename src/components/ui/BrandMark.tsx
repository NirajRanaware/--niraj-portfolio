interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 32, className = 'shrink-0' }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="6"
        stroke="#252525"
        strokeWidth="1.5"
        fill="#141414"
      />
      <path
        d="M9 22V10H15.5C18.5 10 20.5 11.8 20.5 14.5C20.5 17.2 18.5 19 15.5 19H12"
        stroke="#F5F5F5"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <rect x="19" y="19" width="4" height="4" fill="#C8FF00" />
    </svg>
  );
}
