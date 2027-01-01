import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CREDENTIALS_DATA } from '../../data/credentials';
import type { CertificateItem } from '../../types/portfolio';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';

export function CertificatesSection() {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setActiveCert(null);
        window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
      } else if (event.key === 'Tab') {
        // Only the close button is focusable inside this image lightbox
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCert]);

  const handleClose = () => {
    setActiveCert(null);
    window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
  };

  return (
    <motion.section
      id="achievements"
      initial={{ opacity: 1, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24 border-b border-outline"
    >
      <SectionHeader
        indexLabel="05 // CREDENTIALS"
        title="CERTIFICATES & ACHIEVEMENTS."
        description="Verified workshop certificates, competition participation records, and Google Developer Program profile."
        className="mb-6 md:mb-12"
      />

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 items-stretch">
        {CREDENTIALS_DATA.certificates.map((cert) => (
          <article
            key={cert.id}
            className="bg-surface-container border border-outline rounded-lg overflow-hidden flex flex-col justify-between md:hover:border-primary transition-colors"
          >
            {cert.imageAvailable && cert.imagePath ? (
              <button
                type="button"
                aria-label={`Enlarge ${cert.title} certificate`}
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget;
                  setActiveCert(cert);
                }}
                style={{ aspectRatio: cert.imageAspectRatio ?? '16 / 10' }}
                className="group relative w-full overflow-hidden border-b border-outline bg-surface-container-low cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <img
                  src={cert.imagePath}
                  alt={`${cert.title} — ${cert.recognition} issued by ${cert.issuer} on ${cert.date}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain bg-white transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
            ) : null}

            <div className="p-5 md:p-6 flex-1 flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-label text-label-sm text-primary uppercase">
                    <Icon name="award" className="w-4 h-4 shrink-0" />
                    <span>{cert.code}</span>
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase tabular-nums">
                    {cert.date}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md md:text-title-lg text-on-surface">
                    {cert.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {cert.issuer}
                    {cert.location ? ` • ${cert.location}` : ''}
                  </p>
                  {cert.description ? (
                    <p className="font-body text-body-sm text-on-surface-variant pt-1">
                      {cert.description}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="pt-2 border-t border-outline/60 flex flex-wrap items-center justify-between gap-2">
                <span className="font-label text-label-sm text-on-surface uppercase">
                  {cert.recognition}
                </span>
                {cert.imageAvailable && cert.imagePath ? (
                  <button
                    type="button"
                    onClick={(event) => {
                      lastTriggerRef.current = event.currentTarget;
                      setActiveCert(cert);
                    }}
                    className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary uppercase hover:underline"
                  >
                    <span>PREVIEW</span>
                    <Icon name="arrow_outward" className="w-3.5 h-3.5 shrink-0" />
                  </button>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Competition Participation & Google Developer Profile */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-stretch">
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CREDENTIALS_DATA.competitions.map((comp) => (
            <article
              key={comp.id}
              className="bg-surface-container border border-outline rounded-md p-4 md:p-5 flex flex-col justify-between gap-3 md:hover:border-outline-variant transition-colors"
            >
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-primary uppercase">
                  COMPETITION // {comp.date}
                </span>
                <h3 className="font-title text-title-md text-on-surface">
                  {comp.title}
                </h3>
              </div>
              <span className="font-label text-label-sm text-on-surface-variant uppercase pt-2 border-t border-outline/60">
                {comp.recognition}
              </span>
            </article>
          ))}
        </div>

        <article className="md:col-span-5 bg-surface-container-low border border-outline rounded-md p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-primary uppercase">
              GOOGLE DEVELOPER PROGRAM
            </span>
            <h3 className="font-title text-title-md text-on-surface">
              Verified Developer Profile
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              {CREDENTIALS_DATA.googleDeveloperNote}
            </p>
          </div>

          <a
            href={CREDENTIALS_DATA.googleDeveloperProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-surface-container border border-outline font-label text-label-sm text-primary uppercase hover:border-primary hover:bg-primary hover:text-on-primary transition-colors"
          >
            <span>VIEW GOOGLE DEVELOPER PROFILE</span>
            <Icon name="arrow_outward" className="w-3.5 h-3.5 shrink-0" />
          </a>
        </article>
      </div>

      {/* Accessible Certificate Lightbox Preview Modal */}
      <AnimatePresence>
        {activeCert && activeCert.imagePath ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-preview-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.3, 0, 1, 1] }}
            onClick={(event) => {
              if (event.target === event.currentTarget) handleClose();
            }}
            className="fixed inset-0 z-50 bg-surface/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="bg-surface-container border border-outline rounded-lg w-full max-w-4xl max-h-[calc(100vh-2rem)] overflow-y-auto p-4 md:p-6 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-4 border-b border-outline pb-3">
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="font-label text-label-sm text-primary uppercase">
                    {activeCert.code} // {activeCert.date}
                  </span>
                  <h3
                    id="certificate-preview-title"
                    className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface"
                  >
                    {activeCert.title}
                  </h3>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {activeCert.issuer}
                    {activeCert.location ? ` • ${activeCert.location}` : ''} — {activeCert.recognition}
                  </span>
                  {activeCert.description ? (
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {activeCert.description}
                    </p>
                  ) : null}
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={handleClose}
                  className="w-11 h-11 md:w-10 md:h-10 shrink-0 rounded bg-surface-container-low border border-outline flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors"
                >
                  <Icon name="close" className="w-[18px] h-[18px]" />
                </button>
              </div>

              <div className="w-full overflow-hidden rounded-md border border-outline bg-white">
                <img
                  src={activeCert.imagePath}
                  alt={`${activeCert.title} — ${activeCert.recognition} issued by ${activeCert.issuer} on ${activeCert.date}`}
                  style={{ aspectRatio: activeCert.imageAspectRatio ?? '16 / 10' }}
                  className="w-full h-auto max-h-[70vh] object-contain mx-auto"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.section>
  );
}
