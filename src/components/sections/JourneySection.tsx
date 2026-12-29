import { motion } from 'framer-motion';
import { JOURNEY_DATA } from '../../data/journey';
import { SectionHeader } from '../ui/SectionHeader';

export function JourneySection() {
  return (
    <motion.section
      id="journey"
      initial={{ opacity: 1, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24 border-b border-outline"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
        <div className="md:col-span-4 flex flex-col gap-2 md:gap-4">
          <SectionHeader indexLabel="04 // JOURNEY" title="EDUCATION & EXPERIENCE." />
          <p className="hidden md:block font-body text-body-md text-on-surface-variant text-pretty">
            Current undergraduate studies in Computer Science and Engineering, previous academic records, and contract-based freelance creative work.
          </p>
        </div>

        <div className="md:col-span-8">
          <div className="relative pl-6 md:pl-10 border-l border-outline flex flex-col gap-5 md:gap-7">
            {JOURNEY_DATA.map((entry) => (
              <div
                key={entry.id}
                className="relative bg-surface-container border border-outline rounded-md p-4 md:p-6 flex flex-col gap-1.5 md:gap-0 md:hover:border-outline-variant transition-colors"
              >
                {entry.isCurrent ? (
                  <span
                    className="hidden md:flex w-4 h-4 rounded-full bg-primary/25 border border-primary items-center justify-center absolute -left-[48px] top-7"
                    aria-hidden="true"
                  >
                    <span className="w-2 h-2 rounded-full bg-primary" />
                  </span>
                ) : (
                  <span
                    className="hidden md:block w-3.5 h-3.5 rounded-full bg-surface-container-high border border-outline-variant absolute -left-[47px] top-7"
                    aria-hidden="true"
                  />
                )}

                <span
                  className={`md:hidden w-2.5 h-2.5 rounded-full border-2 border-surface absolute -left-[30px] top-5 ${
                    entry.isCurrent ? 'bg-primary' : 'bg-outline-variant'
                  }`}
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 md:gap-4 md:mb-2 md:border-b md:border-outline/60 md:pb-3">
                  <span className="hidden md:inline font-label text-label-sm text-primary uppercase">
                    {entry.categoryDesktop}
                  </span>
                  <span className="md:hidden font-label text-label-sm text-primary uppercase">
                    {entry.categoryMobile}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase tabular-nums">
                    {entry.meta}
                  </span>
                </div>

                <h3 className="font-title text-title-md md:text-title-lg text-on-surface md:mb-1">
                  {entry.title}
                </h3>

                {entry.subtitle ? (
                  <p className="font-label text-label-sm text-on-surface-variant md:mb-2">
                    {entry.subtitle}
                  </p>
                ) : null}

                <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                  {entry.description}
                </p>

                {entry.detailLine ? (
                  <p className="font-label text-label-sm text-on-surface-variant/80 uppercase pt-2 mt-2 border-t border-outline/60">
                    {entry.detailLine}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
