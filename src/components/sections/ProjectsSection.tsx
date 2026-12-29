import { useRef } from 'react';
import type { PointerEvent } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS_DATA } from '../../data/projects';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { ProjectItem } from '../../types/portfolio';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem, trigger: HTMLButtonElement) => void;
}

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem, trigger: HTMLButtonElement) => void;
}

function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReduced || event.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  const previewTags = project.technologies.slice(0, 4);
  const isOngoing = project.status === 'ONGOING';

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="tilt-card relative h-full bg-surface-container border border-outline rounded-lg overflow-hidden flex flex-col justify-between md:hover:border-primary"
    >
      <div className="md:hidden h-0.5 w-full bg-primary" aria-hidden="true" />
      <div className="hidden md:block project-accent-line h-0.5 w-full bg-primary" aria-hidden="true" />

      <div>
        <div className="aspect-video w-full overflow-hidden border-b border-outline bg-surface-container-low relative">
          <img
            src={project.image}
            alt={project.imageAlt}
            decoding="async"
            className="project-img w-full h-full object-cover"
          />
        </div>

        <div className="p-5 md:p-7 flex flex-col gap-3 md:gap-4">
          <header className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-sm text-primary uppercase">
              {project.code}
            </span>
            <span
              className={`hidden md:inline-flex px-2 py-0.5 rounded-sm bg-surface-container-low border font-label text-label-sm uppercase ${
                isOngoing
                  ? 'border-primary/40 text-primary'
                  : 'border-outline text-on-surface-variant'
              }`}
            >
              {project.status}
            </span>
          </header>

          <div className="flex flex-col gap-1">
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface">
              {project.title}
            </h3>
            {project.teamRole ? (
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                {project.teamRole}
              </span>
            ) : null}
          </div>

          <p className="hidden md:block font-body text-body-md text-on-surface-variant">
            {project.description}
          </p>
          <p className="md:hidden font-body text-body-sm text-on-surface-variant">
            {project.descriptionMobile}
          </p>

          <div className="hidden md:flex flex-wrap gap-2 pt-1">
            {previewTags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-sm bg-surface-container-low border border-outline font-label text-label-sm text-on-surface uppercase"
              >
                {tag}
              </span>
            ))}
            {project.technologies.length > 4 ? (
              <span className="px-2.5 py-1 rounded-sm bg-surface-container-low border border-outline font-label text-label-sm text-on-surface-variant uppercase">
                +{project.technologies.length - 4}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <footer className="px-5 md:px-7 py-3.5 md:py-4 flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 border-t border-outline bg-surface-container-low/60">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-variant hover:text-primary uppercase transition-colors whitespace-nowrap"
          >
            <span>GITHUB // REPO</span>
            <Icon name="arrow_outward" className="w-3 h-3 shrink-0" />
          </a>
        ) : (
          <span className="font-label text-label-sm text-on-surface-variant uppercase whitespace-nowrap truncate">
            {project.packageId ? `PKG // ${project.packageId}` : 'REPO // PRIVATE'}
          </span>
        )}
        <button
          type="button"
          onClick={(event) => onInspect(project, event.currentTarget)}
          className="self-end sm:self-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 md:gap-2 px-4 sm:px-3.5 py-1.5 rounded bg-surface-container border border-outline font-label text-label-sm text-primary uppercase hover:border-primary hover:bg-primary hover:text-on-primary active:bg-primary active:text-on-primary transition-colors shrink-0"
        >
          <span>INSPECT</span>
          <Icon name="arrow_outward" className="w-3.5 h-3.5 shrink-0" />
        </button>
      </footer>
    </article>
  );
}

export function ProjectsSection({ onInspectProject }: ProjectsSectionProps) {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 1, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24 border-b border-outline"
    >
      <SectionHeader
        indexLabel="02 // PROJECT SHOWCASE"
        title="SELECTED WORK."
        description="Four verified engineering builds spanning Android launcher design, AI vulnerability scanning, software attendance tracking, and C desktop development."
        className="mb-6 md:mb-12"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
        {PROJECTS_DATA.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onInspect={onInspectProject}
          />
        ))}
      </div>
    </motion.section>
  );
}
