interface StatusChipProps {
  label: string;
  compact?: boolean;
  className?: string;
}

export function StatusChip({
  label,
  compact = false,
  className = '',
}: StatusChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface uppercase tracking-wider shrink-0 ${
        compact ? 'gap-1.5 px-2.5 py-1' : 'gap-2 px-3 py-1.5'
      } ${className}`}
    >
      <span
        className={`rounded-full bg-primary ${compact ? 'w-1.5 h-1.5' : 'w-2 h-2'}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
