import { useRef } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PointerEvent, ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type ButtonVariant = 'primary' | 'secondary' | 'icon';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'inline-flex items-center justify-center gap-2 px-5 md:px-6 py-3.5 min-h-[48px] md:min-h-0 rounded bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider transition-all duration-state-change ease-state-change hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] md:active:scale-100',
  secondary:
    'inline-flex items-center justify-center gap-2 px-5 md:px-6 py-3.5 min-h-[48px] md:min-h-0 rounded bg-surface-container text-on-surface border border-outline font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary active:bg-surface-container-high active:scale-[0.98] md:active:scale-100',
  icon:
    'inline-flex items-center justify-center w-11 h-11 rounded bg-surface-container text-on-surface border border-outline active:border-primary active:scale-95 transition-all duration-state-change',
};

function useMagneticHandlers(magnetic: boolean) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!magnetic || prefersReduced || !ref.current) return;
    if (event.pointerType !== 'mouse') return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (event.clientX - rect.left - rect.width / 2) * 0.14;
    const dy = (event.clientY - rect.top - rect.height / 2) * 0.14;
    ref.current.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  };

  const onPointerLeave = () => {
    if (!magnetic || !ref.current) return;
    ref.current.style.transform = 'translate(0px, 0px)';
  };

  return { ref, onPointerMove, onPointerLeave };
}

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  magnetic?: boolean;
  children: ReactNode;
}

export function ActionButton({
  variant = 'primary',
  magnetic = false,
  className = '',
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: ActionButtonProps) {
  const mag = useMagneticHandlers(magnetic);

  return (
    <button
      ref={(node) => {
        mag.ref.current = node;
      }}
      type={rest.type ?? 'button'}
      className={`${VARIANT_CLASSES[variant]} ${className}`}
      onPointerMove={(e) => {
        mag.onPointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        mag.onPointerLeave();
        onPointerLeave?.(e);
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

interface ActionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  magnetic?: boolean;
  children: ReactNode;
}

export function ActionLink({
  variant = 'primary',
  magnetic = false,
  className = '',
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: ActionLinkProps) {
  const mag = useMagneticHandlers(magnetic);

  return (
    <a
      ref={(node) => {
        mag.ref.current = node;
      }}
      className={`${VARIANT_CLASSES[variant]} ${className}`}
      onPointerMove={(e) => {
        mag.onPointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        mag.onPointerLeave();
        onPointerLeave?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
