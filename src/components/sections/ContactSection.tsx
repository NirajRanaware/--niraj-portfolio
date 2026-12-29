import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE_DATA } from '../../data/profile';
import { AmbientGlow } from '../ui/AmbientGlow';
import { ActionButton, ActionLink } from '../ui/Button';
import { Icon } from '../ui/Icon';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const activeSocials = PROFILE_DATA.socials.filter(
    (channel): channel is typeof channel & { url: string } => Boolean(channel.url),
  );

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE_DATA.email).catch(() => {});
    }
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 1, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24"
    >
      <div className="relative overflow-hidden md:bg-surface-container-low md:border md:border-outline md:rounded-lg md:p-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center">
        <AmbientGlow className="hidden md:block absolute -top-40 -left-40 w-72 h-72 opacity-40 z-0" />

        {/* Left Copy & CTA */}
        <div className="md:col-span-7 flex flex-col gap-6 relative z-10">
          <div className="flex flex-col gap-2 md:gap-6">
            <span className="font-label text-label-sm md:text-label-md text-primary uppercase md:tracking-wider">
              07 // INITIATE CONTACT
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-xl text-on-surface uppercase text-balance">
              {PROFILE_DATA.contactHeadingStart}{' '}
              <span className="text-primary">{PROFILE_DATA.contactHeadingAccent}</span>
            </h2>
          </div>

          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose">
            {PROFILE_DATA.contactDescription}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 md:gap-4 pt-1 md:pt-2">
            <ActionLink
              href={`mailto:${PROFILE_DATA.email}`}
              variant="primary"
              magnetic
              className="w-full sm:w-auto"
            >
              <Icon name="mail" className="w-4 h-4 shrink-0" />
              <span>SEND AN EMAIL</span>
            </ActionLink>

            <ActionButton
              variant="secondary"
              onClick={handleCopyEmail}
              className="hidden md:inline-flex"
            >
              <Icon name={copied ? 'check' : 'mail'} className="w-4 h-4 shrink-0" />
              <span>{copied ? 'COPIED' : 'COPY ADDRESS'}</span>
            </ActionButton>

            <span
              role="status"
              aria-live="polite"
              className={`hidden md:inline font-label text-label-sm text-primary uppercase transition-opacity ${
                copied ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              EMAIL COPIED TO CLIPBOARD
            </span>
          </div>
        </div>

        {/* Right Verified Channels */}
        <div className="md:col-span-5 grid grid-cols-1 gap-3 relative z-10">
          <a
            href={`mailto:${PROFILE_DATA.email}`}
            className="flex group min-h-[48px] md:min-h-0 bg-surface-container border border-outline rounded-md p-4 items-center justify-between gap-4 hover:border-primary active:border-primary transition-all"
          >
            <div className="hidden md:flex flex-col min-w-0">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                EMAIL
              </span>
              <span className="font-title text-title-md text-on-surface truncate">
                {PROFILE_DATA.email}
              </span>
            </div>
            <span className="md:hidden font-label text-label-sm text-on-surface truncate">
              {PROFILE_DATA.email}
            </span>
            <Icon
              name="arrow_outward"
              className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {activeSocials.map((channel) => (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex group min-h-[48px] md:min-h-0 bg-surface-container border border-outline rounded-md p-4 items-center justify-between gap-4 hover:border-primary active:border-primary active:scale-[0.99] md:active:scale-100 transition-all"
            >
              <div className="hidden md:flex flex-col min-w-0">
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  {channel.label}
                </span>
                <span className="font-title text-title-md text-on-surface truncate">
                  {channel.displayValue}
                </span>
              </div>
              <span className="md:hidden font-label text-label-sm text-on-surface uppercase truncate">
                {channel.mobileLabel}
              </span>
              <Icon
                name="arrow_outward"
                className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
