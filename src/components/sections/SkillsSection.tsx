import { motion } from 'framer-motion';
import { SKILLS_DATA } from '../../data/skills';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';
import { TechIcon } from '../ui/TechIcon';

export function SkillsSection() {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 1, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24 border-b border-outline"
    >
      <SectionHeader
        indexLabel="03 // TECHNICAL ARSENAL"
        title="TOOLS OF THE TRADE."
        trailingLabel="LANGUAGES, INTERESTS & TOOLS"
        className="mb-6 md:mb-12"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-stretch">
        {SKILLS_DATA.map((category) => (
          <article
            key={category.id}
            className="group h-full bg-surface-container border border-outline rounded-md p-4 md:p-6 flex flex-col justify-between gap-3 md:gap-5 transition-colors duration-state-change md:hover:border-primary"
          >
            <div className="flex flex-col gap-3 md:gap-5">
              {/* Desktop Header */}
              <header className="hidden md:flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-primary uppercase">
                    {category.codeDesktop}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {category.title}
                  </h3>
                </div>
                <span className="w-9 h-9 rounded bg-surface-container-low border border-outline flex items-center justify-center text-on-surface-variant group-hover:text-primary group-hover:border-primary transition-colors">
                  <Icon name={category.iconName} className="w-4 h-4 shrink-0" />
                </span>
              </header>

              {/* Mobile Header */}
              <header className="flex md:hidden items-center justify-between">
                <span className="font-label text-label-sm text-primary uppercase">
                  {category.codeMobile}
                </span>
                <Icon name={category.iconName} className="w-4 h-4 text-on-surface-variant shrink-0" />
              </header>

              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-1.5 md:gap-2 px-2.5 py-1 md:py-1.5 rounded-sm bg-surface-container-low border border-outline font-label text-label-sm text-on-surface"
                  >
                    <TechIcon name={item.icon} />
                    <span>{item.name}</span>
                    {item.statusTag ? (
                      <span className="px-1.5 py-0.5 rounded-sm bg-surface-container border border-primary/40 text-primary uppercase text-[10px] leading-none tracking-wider">
                        {item.statusTag}
                      </span>
                    ) : null}
                  </span>
                ))}
              </div>
            </div>

            <p className="font-label text-label-sm text-on-surface-variant pt-2 border-t border-outline/60">
              {category.note}
            </p>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
