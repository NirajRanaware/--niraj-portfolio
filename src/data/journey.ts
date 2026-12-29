import type { JourneyEntry } from '../types/portfolio';

/**
 * Verified freelance work experience (separate from software engineering)
 * and academic education records for Niraj Ranaware.
 * No admission dates, graduation years, ranks, or awards are invented.
 */
export const JOURNEY_DATA: JourneyEntry[] = [
  {
    id: 'edu-be',
    kind: 'education',
    categoryDesktop: '01 // CURRENT EDUCATION',
    categoryMobile: 'CURRENT EDUCATION',
    meta: 'FIRST YEAR UNDERGRADUATE',
    title: 'ASM Nextgen Technical Campus',
    subtitle: 'Bachelor of Engineering (B.E.) — Computer Science and Engineering',
    description:
      'Pursuing undergraduate studies in Computer Science and Engineering, building software projects and exploring artificial intelligence.',
    isCurrent: true,
  },
  {
    id: 'exp-starrayto',
    kind: 'experience',
    categoryDesktop: '02 // FREELANCE EXPERIENCE',
    categoryMobile: 'FREELANCE EXPERIENCE',
    meta: 'DEC 2024 – DEC 2025',
    title: 'Freelance Video Editor — Starrayto Agency',
    subtitle: 'Contract-based freelance work • Tool: CapCut PC',
    description:
      'Worked as a contract-based freelance video editor, editing different types of video content for Starrayto Agency.',
    detailLine: 'Separate from software engineering employment',
    isCurrent: false,
  },
  {
    id: 'edu-12th',
    kind: 'education',
    categoryDesktop: '03 // PREVIOUS EDUCATION (12TH)',
    categoryMobile: '12TH GRADE',
    meta: 'RESULT: 64%',
    title: 'ASM Geetamata Junior College',
    subtitle: 'Higher Secondary Certificate (12th)',
    description: 'Completed 12th grade with an aggregate result of 64%.',
    isCurrent: false,
  },
  {
    id: 'edu-10th',
    kind: 'education',
    categoryDesktop: '04 // PREVIOUS EDUCATION (10TH)',
    categoryMobile: '10TH GRADE',
    meta: 'RESULT: 79.40%',
    title: 'Jagadguru English Medium School',
    subtitle: 'Secondary School Certificate (10th)',
    description: 'Completed 10th grade with an aggregate result of 79.40%.',
    isCurrent: false,
  },
];
