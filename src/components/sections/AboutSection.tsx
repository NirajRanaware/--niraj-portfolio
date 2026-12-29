import { motion } from 'framer-motion';
import { PROFILE_DATA } from '../../data/profile';
import { AmbientGlow } from '../ui/AmbientGlow';

export function AboutSection() {
  const [firstWord, ...restWords] = PROFILE_DATA.aboutHeading.split(' ');
  const restText = restWords.join(' ');

  return (
    <motion.section
      id="about"
      initial={{ opacity: 1, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24 border-b border-outline"
    >
      <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
        <AmbientGlow className="hidden md:block absolute -top-12 -right-8 w-72 h-72 opacity-50 z-0" />

        {/* Bio Column with Prominent Personal Identity Display Heading */}
        <div className="md:col-span-8 flex flex-col gap-5 md:gap-6 relative z-10 min-w-0">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="font-label text-label-sm md:text-label-md text-primary uppercase md:tracking-wider">
                01 // ABOUT ME
              </span>
              <span className="hidden md:block h-px flex-1 bg-outline" aria-hidden="true" />
            </div>

            <h2 className="font-display font-bold uppercase text-[clamp(2.15rem,5.2vw,4rem)] leading-[1.02] tracking-[-0.035em] text-on-surface">
              <span>{firstWord}</span>{' '}
              {restText ? (
                <span className="text-primary">{restText}</span>
              ) : null}
            </h2>
            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="h-[2px] w-14 bg-primary" />
              <span className="h-px flex-1 bg-outline max-w-xs" />
            </div>
          </div>

          <div className="hidden md:flex flex-col gap-5">
            {PROFILE_DATA.aboutParagraphsDesktop.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? 'font-body text-body-lg text-on-surface leading-relaxed max-w-prose text-pretty'
                    : 'font-body text-body-md text-on-surface-variant max-w-prose text-pretty'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <p className="md:hidden font-body text-body-md text-on-surface-variant text-pretty">
            {PROFILE_DATA.aboutParagraphMobile}
          </p>
        </div>

        {/* Identity Highlights Column */}
        <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-3 md:gap-4 md:pt-12 relative z-10">
          {PROFILE_DATA.highlights.map((item) => (
            <div
              key={item.labelDesktop}
              className={`${
                item.mobileVisible ? 'flex' : 'hidden md:flex'
              } bg-surface-container border border-outline rounded-md p-4 flex-col gap-1.5 md:hover:border-primary transition-colors`}
            >
              <span className="hidden md:inline font-label text-label-sm text-primary uppercase">
                {item.labelDesktop}
              </span>
              <span className="md:hidden font-label text-label-sm text-primary uppercase">
                {item.labelMobile}
              </span>
              <span className="font-title text-title-md text-on-surface">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
