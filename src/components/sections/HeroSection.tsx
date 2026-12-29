import { useRef } from 'react';
import type { PointerEvent } from 'react';
import { motion } from 'framer-motion';
import { PROFILE_DATA } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useUtcClock } from '../../hooks/useUtcClock';
import { AmbientGlow } from '../ui/AmbientGlow';
import { ActionLink } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { StatusChip } from '../ui/StatusChip';

interface HeroSectionProps {
  coordsRef: React.RefObject<HTMLSpanElement>;
}

const TELEMETRY_BARS = [
  { heightClass: 'h-3 bg-primary', delayMs: 0 },
  { heightClass: 'h-5 bg-primary', delayMs: 250 },
  { heightClass: 'h-3.5 bg-primary', delayMs: 500 },
  { heightClass: 'h-4 bg-primary', delayMs: 750 },
  { heightClass: 'h-2.5 bg-outline-variant', delayMs: 1000 },
];

const HERO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({ coordsRef }: HeroSectionProps) {
  const clock = useUtcClock();
  const prefersReduced = useReducedMotion();
  const frameRef = useRef<HTMLDivElement | null>(null);

  const handleFramePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || event.pointerType !== 'mouse' || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const cx = (event.clientX - rect.left) / rect.width - 0.5;
    const cy = (event.clientY - rect.top) / rect.height - 0.5;
    frameRef.current.style.setProperty('--rx', `${(-cy * 4).toFixed(2)}deg`);
    frameRef.current.style.setProperty('--ry', `${(cx * 4).toFixed(2)}deg`);
  };

  const handleFramePointerLeave = () => {
    if (!frameRef.current) return;
    frameRef.current.style.setProperty('--rx', '0deg');
    frameRef.current.style.setProperty('--ry', '0deg');
  };

  return (
    <section
      id="home"
      className="max-w-7xl mx-auto px-5 md:px-8 pt-10 pb-14 md:pt-16 md:pb-24 border-b border-outline"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
        {/* Left Copy Column with Subtle Staggered Entrance */}
        <div className="md:col-span-7 flex flex-col gap-5 md:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: HERO_EASE }}
            className="flex flex-col items-start md:flex-row md:flex-wrap md:items-center gap-2 md:gap-3"
          >
            <StatusChip label={PROFILE_DATA.statusText} className="py-1 md:py-1.5" />
            <span className="hidden md:inline-flex px-3 py-1.5 rounded-sm bg-surface-container-low border border-outline font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
              {PROFILE_DATA.exploringDesktop}
            </span>
            <span className="md:hidden px-3 py-1 rounded-sm bg-surface-container-low border border-outline font-label text-label-sm text-on-surface-variant uppercase">
              {PROFILE_DATA.exploringMobile}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.05, ease: HERO_EASE }}
            className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase text-balance"
          >
            {PROFILE_DATA.heroTitleStart}{' '}
            <span className="text-primary">{PROFILE_DATA.heroTitleAccent}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.11, ease: HERO_EASE }}
            className="flex flex-col gap-3"
          >
            <p className="font-label text-label-sm md:text-label-md text-primary">
              &ldquo;{PROFILE_DATA.tagline}&rdquo;
            </p>
            <p className="hidden md:block font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {PROFILE_DATA.heroDescriptionDesktop}
            </p>
            <p className="md:hidden font-body text-body-md text-on-surface-variant text-pretty">
              {PROFILE_DATA.heroDescriptionMobile}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.16, ease: HERO_EASE }}
            className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 pt-1 md:pt-2"
          >
            <ActionLink href="#projects" variant="primary" magnetic className="w-full md:w-auto group">
              <span>EXPLORE MY WORK</span>
              <Icon
                name="arrow_downward"
                className="w-4 h-4 shrink-0 transition-transform group-hover:translate-y-0.5"
              />
            </ActionLink>
            <ActionLink href="#contact" variant="secondary" magnetic className="w-full md:w-auto">
              <span>LET&apos;S CONNECT</span>
            </ActionLink>
          </motion.div>
        </div>

        {/* Right Supplied Portrait Frame (clean natural presentation, no filters/overlays) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.1, ease: HERO_EASE }}
          className="md:col-span-5 flex flex-col items-center justify-center relative"
        >
          <AmbientGlow className="hidden md:block ambient-glow-drift absolute -inset-6 z-0 opacity-60" />

          <div
            ref={frameRef}
            onPointerMove={handleFramePointerMove}
            onPointerLeave={handleFramePointerLeave}
            className="hero-3d-core relative z-10 w-full max-w-[380px] bg-surface-container border border-outline rounded-lg p-3 md:p-3.5 flex flex-col gap-3 md:hover:border-outline-variant"
          >
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="font-label text-label-sm text-primary uppercase">
                ID // NIRAJ
              </span>
              <span className="font-label text-label-sm text-on-surface-variant uppercase tabular-nums">
                {clock}
              </span>
            </div>

            <div className="aspect-[1790/2240] w-full overflow-hidden rounded-md bg-surface-container-low border border-outline">
              <img
                src={PROFILE_DATA.portraitSrc}
                alt={PROFILE_DATA.portraitAlt}
                width={1200}
                height={1502}
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="flex items-center justify-between gap-3 px-1 pt-0.5">
              <div className="flex items-end gap-1.5 h-4" aria-hidden="true">
                {TELEMETRY_BARS.map((bar) => (
                  <span
                    key={bar.delayMs}
                    className={`telemetry-bar w-1 rounded-sm ${bar.heightClass}`}
                    style={{ animationDelay: `${bar.delayMs}ms` }}
                  />
                ))}
              </div>
              <span
                ref={coordsRef}
                className="hidden md:inline font-label text-label-sm text-on-surface-variant uppercase tabular-nums"
              >
                PTR // X: 000 Y: 000
              </span>
              <span className="md:hidden font-label text-label-sm text-on-surface-variant uppercase">
                PUNE, INDIA
              </span>
              <Icon name="south" className="w-3.5 h-3.5 text-primary shrink-0" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
