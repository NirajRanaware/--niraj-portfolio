import type { TechIconKey } from '../../types/portfolio';

interface TechIconProps {
  name: TechIconKey;
  className?: string;
}

export function TechIcon({
  name,
  className = 'w-[13px] h-[13px] md:w-[14px] md:h-[14px] shrink-0',
}: TechIconProps) {
  switch (name) {
    case 'c':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2" aria-hidden="true" className={className}>
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7" />
          <path d="M15 9.5a4 4 0 1 0 0 5" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2" aria-hidden="true" className={className}>
          <path d="M12 2c-4 0-4 2-4 4v2h4v1H6c-2 0-4 1.5-4 4.5S4 18 6 18h2v-2.5c0-2 1.5-3.5 3.5-3.5h5c1.5 0 2.5-1 2.5-2.5V6c0-2-1.5-4-7-4z" />
          <circle cx="10" cy="5.5" r="1" fill="#C8FF00" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2" aria-hidden="true" className={className}>
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7" />
          <path d="M10 9.5a3.5 3.5 0 1 0 0 5M14 12h4M16 10v4" />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2" aria-hidden="true" className={className}>
          <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" />
          <path d="M8 8h8l-.5 4H9l.3 3L12 16l2.7-1" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2" aria-hidden="true" className={className}>
          <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" />
          <path d="M8 8h8l-.4 3.5H10l.2 2.5L12 15l2-.8" />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="1.9" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="3" />
          <circle cx="5" cy="6" r="1.5" />
          <circle cx="19" cy="6" r="1.5" />
          <circle cx="5" cy="18" r="1.5" />
          <circle cx="19" cy="18" r="1.5" />
          <path d="M6.2 7.2 9.8 10M17.8 7.2 14.2 10M6.2 16.8 9.8 14M17.8 16.8 14.2 14" />
        </svg>
      );
    case 'ml':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2" aria-hidden="true" className={className}>
          <path d="M4 18V8l4 4 4-6 4 6 4-4v10" />
          <path d="M4 20h16" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2" aria-hidden="true" className={className}>
          <path d="M16 3l4 2v14l-4 2-9-8-3 2V9l3 2 9-8z" />
          <path d="M16 3v18" />
        </svg>
      );
    case 'androidstudio':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2" aria-hidden="true" className={className}>
          <circle cx="12" cy="6" r="2.2" />
          <path d="M12 8.2V12M8 20l4-10 4 10M6.5 15.5h11" />
        </svg>
      );
    case 'antigravity':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2" aria-hidden="true" className={className}>
          <path d="M12 3l7 16-7-4-7 4 7-16z" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="1.9" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 19v-3c-3 1-3-1.5-4-2m8 5v-3.5a2.5 2.5 0 0 0-.7-1.9c2.5-.3 5-1.2 5-5.2 0-1.1-.4-2-1-2.7.1-.3.4-1.3-.1-2.7 0 0-.8-.3-2.7 1a9 9 0 0 0-5 0c-1.9-1.3-2.7-1-2.7-1-.5 1.4-.2 2.4-.1 2.7-.6.7-1 1.6-1 2.7 0 4 2.5 4.9 5 5.2a2.5 2.5 0 0 0-.7 1.9V19" />
        </svg>
      );
    case 'n8n':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2" aria-hidden="true" className={className}>
          <circle cx="5" cy="12" r="2.2" />
          <circle cx="12" cy="7" r="2.2" />
          <circle cx="12" cy="17" r="2.2" />
          <circle cx="19" cy="12" r="2.2" />
          <path d="M7 11l3.2-2.6M7 13l3.2 2.6M13.8 8.4L17 11M13.8 15.6L17 13" />
        </svg>
      );
  }
}
