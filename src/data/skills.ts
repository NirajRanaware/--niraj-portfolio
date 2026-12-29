import type { SkillCategory } from '../types/portfolio';

/**
 * Verified skills, areas of interest, and tools used by Niraj Ranaware.
 * No percentages, proficiency ratings, or years of experience are assigned.
 */
export const SKILLS_DATA: SkillCategory[] = [
  {
    id: 'languages',
    codeDesktop: 'STACK // 01',
    codeMobile: '01 // PROGRAMMING LANGUAGES',
    title: 'Programming Languages',
    iconName: 'code',
    items: [
      { name: 'C', icon: 'c' },
      { name: 'Python', icon: 'python' },
      { name: 'C++', icon: 'cpp', statusTag: 'Learning' },
    ],
    note: 'C++ is actively being learned through practice',
  },
  {
    id: 'web',
    codeDesktop: 'STACK // 02',
    codeMobile: '02 // WEB TECHNOLOGIES',
    title: 'Web Technologies',
    iconName: 'web',
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
    ],
    note: 'Core markup and styling foundations',
  },
  {
    id: 'interests',
    codeDesktop: 'FOCUS // 03',
    codeMobile: '03 // AREAS OF INTEREST',
    title: 'Areas of Interest',
    iconName: 'memory',
    items: [
      { name: 'Artificial Intelligence', icon: 'ai' },
      { name: 'Machine Learning', icon: 'ml' },
    ],
    note: 'Fields I am actively exploring and studying',
  },
  {
    id: 'tools',
    codeDesktop: 'TOOLS // 04',
    codeMobile: '04 // DEVELOPER TOOLS',
    title: 'Developer Tools',
    iconName: 'terminal',
    items: [
      { name: 'Visual Studio Code', icon: 'vscode' },
      { name: 'Android Studio', icon: 'androidstudio' },
      { name: 'Google Antigravity', icon: 'antigravity' },
      { name: 'GitHub', icon: 'github' },
      { name: 'n8n', icon: 'n8n' },
    ],
    note: 'Editors, workflows, and developer platforms used in projects',
  },
];
