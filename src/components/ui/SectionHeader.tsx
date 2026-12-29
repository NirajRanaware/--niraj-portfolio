interface SectionHeaderProps {
  indexLabel: string;
  title: string;
  showDivider?: boolean;
  size?: 'display-lg' | 'headline-lg';
  description?: string;
  trailingLabel?: string;
  className?: string;
}

export function SectionHeader({
  indexLabel,
  title,
  showDivider = false,
  size = 'display-lg',
  description,
  trailingLabel,
  className = '',
}: SectionHeaderProps) {
  const headingClass =
    size === 'display-lg'
      ? 'font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase'
      : 'font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase';

  if (description || trailingLabel) {
    return (
      <div
        className={`flex flex-col md:flex-row md:items-end md:justify-between gap-3 md:gap-6 ${className}`}
      >
        <div className="flex flex-col gap-2 md:gap-3">
          <span className="font-label text-label-sm md:text-label-md text-primary uppercase md:tracking-wider">
            {indexLabel}
          </span>
          <h2 className={headingClass}>{title}</h2>
        </div>
        {description ? (
          <p className="hidden md:block font-body text-body-md text-on-surface-variant max-w-md text-right">
            {description}
          </p>
        ) : null}
        {trailingLabel ? (
          <span className="hidden md:block font-label text-label-sm text-on-surface-variant uppercase">
            {trailingLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-2 md:gap-3 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="font-label text-label-sm md:text-label-md text-primary uppercase md:tracking-wider">
          {indexLabel}
        </span>
        {showDivider ? (
          <span className="hidden md:block h-px flex-1 bg-outline" aria-hidden="true" />
        ) : null}
      </div>
      <h2 className={headingClass}>{title}</h2>
    </div>
  );
}
