import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BackgroundLayers } from './components/layout/BackgroundLayers';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { AboutSection } from './components/sections/AboutSection';
import { ActivitySection } from './components/sections/ActivitySection';
import { CertificatesSection } from './components/sections/CertificatesSection';
import { ContactSection } from './components/sections/ContactSection';
import { HeroSection } from './components/sections/HeroSection';
import { JourneySection } from './components/sections/JourneySection';
import { ProjectModal } from './components/sections/ProjectModal';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { useActiveSection } from './hooks/useActiveSection';
import { usePointerSpotlight } from './hooks/usePointerEffects';
import { useReducedMotion } from './hooks/useReducedMotion';
import type { ProjectItem } from './types/portfolio';

export function App() {
  const prefersReduced = useReducedMotion();
  const [activeSection, setActiveSection] = useActiveSection('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const coordsRef = useRef<HTMLSpanElement | null>(null);

  const handleCoordsChange = useCallback((x: number, y: number) => {
    if (!coordsRef.current) return;
    const xStr = String(x).padStart(3, '0');
    const yStr = String(y).padStart(3, '0');
    coordsRef.current.textContent = `PTR // X: ${xStr} Y: ${yStr}`;
  }, []);

  usePointerSpotlight(spotlightRef, {
    disabled: prefersReduced,
    onCoordsChange: handleCoordsChange,
  });

  const handleInspectProject = useCallback(
    (project: ProjectItem, trigger: HTMLButtonElement) => {
      lastTriggerRef.current = trigger;
      setSelectedProject(project);
    },
    [],
  );

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === 'function') {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative overflow-x-clip bg-surface">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 md:focus:top-3 md:focus:left-3 focus:z-50 focus:px-3 md:focus:px-4 focus:py-2 focus:rounded focus:bg-primary focus:text-on-primary focus:font-label focus:text-label-sm focus:uppercase"
        >
          Skip to main content
        </a>

        <BackgroundLayers spotlightRef={spotlightRef} />

        <Header
          activeSection={activeSection}
          onSelectSection={setActiveSection}
        />

        <main id="main-content" className="relative z-10">
          <HeroSection coordsRef={coordsRef} />
          <AboutSection />
          <ProjectsSection onInspectProject={handleInspectProject} />
          <SkillsSection />
          <JourneySection />
          <CertificatesSection />
          <ActivitySection />
          <ContactSection />
        </main>

        <Footer />

        <ProjectModal project={selectedProject} onClose={handleCloseModal} />
      </div>
    </MotionConfig>
  );
}

export default App;
