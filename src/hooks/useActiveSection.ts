import { useEffect, useState } from 'react';
import type { NavSectionId } from '../types/portfolio';

const SECTION_IDS: NavSectionId[] = [
  'home',
  'about',
  'projects',
  'skills',
  'journey',
  'contact',
];

export function useActiveSection(defaultId: NavSectionId = 'home'): [
  NavSectionId,
  (id: NavSectionId) => void,
] {
  const [activeSection, setActiveSection] = useState<NavSectionId>(defaultId);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            const matched = SECTION_IDS.find((id) => id === entry.target.id);
            if (matched) {
              setActiveSection(matched);
            }
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px' },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const handleScrollBounds = () => {
      if (window.scrollY < 80) {
        setActiveSection('home');
        return;
      }
      const docHeight = document.documentElement.scrollHeight;
      if (window.scrollY + window.innerHeight >= docHeight - 60) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBounds);
    };
  }, []);

  return [activeSection, setActiveSection];
}
