import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '../../types/portfolio';
import { Icon } from '../ui/Icon';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const hasExternalLinks = Boolean(project?.githubUrl || project?.liveDemoUrl);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.3, 0, 1, 1] }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-surface/95 md:bg-surface/90 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 md:p-6 overflow-y-auto"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="bg-surface-container border border-outline rounded-lg w-full max-w-md md:max-w-2xl max-h-[calc(100vh-2rem)] md:max-h-[calc(100vh-3rem)] overflow-y-auto p-5 md:p-6 flex flex-col gap-4 md:gap-5 my-auto"
          >
            <div className="flex items-center justify-between gap-3 md:gap-4 border-b border-outline pb-3 md:pb-4">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="font-label text-label-sm text-primary uppercase">
                  {project.code}
                </span>
                {project.packageId ? (
                  <span className="px-2 py-0.5 rounded-sm bg-surface-container-low border border-outline font-label text-label-sm text-on-surface-variant">
                    {project.packageId}
                  </span>
                ) : null}
                {project.teamRole ? (
                  <span className="px-2 py-0.5 rounded-sm bg-surface-container-low border border-primary/40 font-label text-label-sm text-primary uppercase">
                    {project.teamRole}
                  </span>
                ) : null}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="w-11 h-11 md:w-9 md:h-9 shrink-0 rounded bg-surface-container-low border border-outline flex items-center justify-center text-on-surface hover:border-primary hover:text-primary active:border-primary transition-colors"
              >
                <Icon name="close" className="w-[18px] h-[18px]" />
              </button>
            </div>

            <div className="aspect-video w-full md:max-h-[260px] shrink-0 overflow-hidden rounded-md border border-outline bg-surface-container-low">
              <img
                src={project.image}
                alt={project.imageAlt}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-1.5 md:gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  id="modal-project-title"
                  className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface"
                >
                  {project.title}
                </h3>
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  {project.category}
                </span>
              </div>
              <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                {project.caseStudy}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-outline pt-3 md:pt-4">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-primary uppercase">
                  TECHNOLOGIES
                </span>
                {project.technologies.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 md:px-2.5 py-1 rounded-sm bg-surface-container-low border border-outline font-label text-label-sm text-on-surface uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Verified technologies will be listed once this project is published.
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5 md:gap-2 border-t md:border-t-0 border-outline pt-3 md:pt-0">
                <span className="font-label text-label-sm text-primary uppercase">
                  KEY FEATURES
                </span>
                <ul className="flex flex-col gap-1 md:gap-1.5 font-body text-body-sm text-on-surface-variant">
                  {project.keyFeatures.map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 md:gap-4 border-t border-outline pt-3 md:pt-4">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                STATUS // {project.status}
              </span>

              {hasExternalLinks ? (
                <div className="flex items-center gap-2.5 md:gap-3 w-full md:w-auto">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 md:flex-none min-h-[44px] md:min-h-0 inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-4 py-2.5 md:py-2 rounded bg-surface-container-low border border-outline font-label text-label-sm text-on-surface uppercase hover:border-primary hover:text-primary transition-colors"
                    >
                      <Icon name="code" className="hidden md:block w-3.5 h-3.5 shrink-0" />
                      <span className="hidden md:inline">GITHUB REPOSITORY</span>
                      <span className="md:hidden">GITHUB</span>
                    </a>
                  ) : null}
                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 md:flex-none min-h-[44px] md:min-h-0 inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-4 py-2.5 md:py-2 rounded bg-primary text-on-primary font-label text-label-sm uppercase hover:-translate-y-0.5 transition-transform"
                    >
                      <span>LIVE DEMO</span>
                      <Icon name="arrow_outward" className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  ) : null}
                </div>
              ) : (
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  LINKS // NOT YET PUBLISHED
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
