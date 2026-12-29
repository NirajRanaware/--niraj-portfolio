import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS, PROFILE_DATA } from '../../data/profile';
import type { NavSectionId } from '../../types/portfolio';
import { BrandMark } from '../ui/BrandMark';
import { Icon } from '../ui/Icon';
import { StatusChip } from '../ui/StatusChip';

interface HeaderProps {
  activeSection: NavSectionId;
  onSelectSection: (id: NavSectionId) => void;
}

export function Header({ activeSection, onSelectSection }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (!drawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        toggleRef.current?.focus();
      }
    };

    const mq = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setDrawerOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    mq.addEventListener('change', handleViewportChange);
    const focusTimer = window.requestAnimationFrame(() => {
      firstLinkRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      mq.removeEventListener('change', handleViewportChange);
      window.cancelAnimationFrame(focusTimer);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline">
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-14 md:h-16 flex items-center justify-between gap-3 md:gap-6">
          <a
            href="#home"
            onClick={() => {
              onSelectSection('home');
              setDrawerOpen(false);
            }}
            className="flex items-center gap-2.5 md:gap-3 shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <BrandMark size={28} className="md:hidden shrink-0" />
            <BrandMark size={32} className="hidden md:block shrink-0" />
            <span className="font-label text-label-sm md:text-label-md text-on-surface uppercase tracking-wider md:tracking-widest whitespace-nowrap">
              {PROFILE_DATA.navbarName}
            </span>
          </a>

          {/* Desktop Pill Navigation (lg+ prevents crowding at 768px tablet) */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1 bg-surface-container-low border border-outline rounded-full px-2 py-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => onSelectSection(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-1.5 rounded-full font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change ${
                    isActive
                      ? 'text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{
                        duration: 0.22,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="absolute inset-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Availability Indicator */}
          <StatusChip
            label={PROFILE_DATA.availabilityDesktop}
            className="hidden lg:inline-flex px-3.5"
          />

          {/* Mobile & Tablet Status + Drawer Toggle */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <StatusChip label={PROFILE_DATA.availabilityMobile} compact />
            <button
              ref={toggleRef}
              type="button"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen((open) => !open)}
              className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface-container text-on-surface border border-outline active:border-primary active:scale-95 transition-all"
            >
              <Icon name={drawerOpen ? 'close' : 'menu'} className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {drawerOpen ? (
            <motion.nav
              id="mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              className="lg:hidden relative z-50 px-5 md:px-8 py-4 border-t border-outline bg-surface-container-low flex flex-col gap-1.5"
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    ref={idx === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => {
                      onSelectSection(item.id);
                      setDrawerOpen(false);
                    }}
                    className={`min-h-[44px] flex items-center px-3.5 py-2.5 rounded font-label text-label-sm uppercase transition-colors ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer Backdrop */}
      <AnimatePresence>
        {drawerOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            aria-hidden="true"
            onClick={() => {
              setDrawerOpen(false);
              toggleRef.current?.focus();
            }}
            className="fixed inset-0 top-14 md:top-16 z-30 bg-surface/70 backdrop-blur-[2px] lg:hidden"
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
