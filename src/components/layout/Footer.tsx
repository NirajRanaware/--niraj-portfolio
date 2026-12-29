import { PROFILE_DATA } from '../../data/profile';
import { BrandMark } from '../ui/BrandMark';
import { Icon } from '../ui/Icon';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-outline bg-surface">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-6 md:py-8 flex items-center justify-between gap-4 md:gap-6">
        <div className="flex items-center gap-3 min-w-0">
          <BrandMark size={24} className="hidden md:block shrink-0" />
          <span className="hidden md:inline font-label text-label-sm text-on-surface-variant uppercase">
            {PROFILE_DATA.copyrightDesktop}
          </span>
          <span className="md:hidden font-label text-label-sm text-on-surface-variant uppercase">
            {PROFILE_DATA.copyrightMobile}
          </span>
        </div>

        <a
          href="#home"
          className="hidden md:inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant uppercase hover:text-primary transition-colors shrink-0"
        >
          <span>BACK TO TOP</span>
          <Icon name="north" className="w-3.5 h-3.5 shrink-0" />
        </a>

        <a
          href="#home"
          className="md:hidden font-label text-label-sm text-primary uppercase min-h-[44px] inline-flex items-center px-1 shrink-0"
        >
          TOP
        </a>
      </div>
    </footer>
  );
}
