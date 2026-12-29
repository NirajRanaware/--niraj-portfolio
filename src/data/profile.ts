import type { NavItem, ProfileData } from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROFILE_DATA: ProfileData = {
  displayName: 'Niraj Ranaware',
  navbarName: 'Niraj',
  professionalTitle: 'Software Developer',
  positioning: 'Aspiring Engineer',
  tagline: 'Curious by nature. Building with code. Exploring what AI makes possible.',
  availabilityDesktop: 'OPEN TO COLLABORATE',
  availabilityMobile: 'ONLINE',
  statusText: 'SOFTWARE DEVELOPER // ASPIRING ENGINEER',
  exploringDesktop: 'EXPLORING: AI & MACHINE LEARNING',
  exploringMobile: 'EXPLORING: AI + ML',
  location: 'Pune, Maharashtra, India',
  heroTitleStart: "BUILDING WHAT'S",
  heroTitleAccent: 'NEXT.',
  heroDescriptionDesktop:
    "I'm Niraj Ranaware, an aspiring software developer exploring the intersection of code, technology, and artificial intelligence. I enjoy learning new technologies, solving problems, and turning ideas into practical projects.",
  heroDescriptionMobile:
    "I'm Niraj Ranaware, an aspiring software developer exploring code, technology, and artificial intelligence through practical projects.",
  portraitSrc: '/assets/portrait/niraj-portfolio-portrait.webp',
  portraitAlt: 'Portrait of Niraj Ranaware.',
  aboutHeading: 'NIRAJ RANAWARE',
  aboutParagraphsDesktop: [
    "I'm a first-year Computer Science and Engineering undergraduate with a growing interest in software development and artificial intelligence.",
    "I enjoy exploring new technologies, experimenting with ideas, and building software projects that help me strengthen my engineering skills. Beyond coding, I'm a cinephile who enjoys discovering films and exploring the creative possibilities of AI.",
    'My goal is to keep learning, build meaningful technology, and grow as a software developer.',
  ],
  aboutParagraphMobile:
    "I'm a first-year Computer Science and Engineering undergraduate exploring software development and AI. Beyond coding, I'm a cinephile fascinated by films and the creative possibilities of AI.",
  highlights: [
    {
      labelDesktop: 'ROLE // IDENTITY',
      labelMobile: 'ROLE',
      value: 'Software Developer',
      mobileVisible: true,
    },
    {
      labelDesktop: 'STATUS // STAGE',
      labelMobile: 'STAGE',
      value: 'Aspiring Engineer',
      mobileVisible: true,
    },
    {
      labelDesktop: 'LOCATION // BASE',
      labelMobile: 'BASE',
      value: 'Pune, India',
      mobileVisible: false,
    },
  ],
  email: 'nirajranaware@gmail.com',
  contactHeadingStart: 'HAVE AN IDEA?',
  contactHeadingAccent: "LET'S BUILD IT.",
  contactDescription:
    "Interested in connecting, exchanging ideas, or collaborating on something interesting? Let's get in touch.",
  socials: [
    {
      id: 'github',
      label: 'GITHUB',
      displayValue: 'github.com/NirajRanaware',
      mobileLabel: 'GITHUB // @NirajRanaware',
      url: 'https://github.com/NirajRanaware',
    },
    {
      id: 'linkedin',
      label: 'LINKEDIN',
      displayValue: 'linkedin.com/in/niraj-ranaware-15636543a',
      mobileLabel: 'LINKEDIN // NIRAJ RANAWARE',
      url: 'https://www.linkedin.com/in/niraj-ranaware-15636543a/',
    },
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      displayValue: '@nxraj.ae',
      mobileLabel: 'INSTAGRAM // @nxraj.ae',
      url: 'https://www.instagram.com/nxraj.ae/',
    },
    {
      id: 'google-dev',
      label: 'GOOGLE DEVELOPER',
      displayValue: 'Google Developer Profile',
      mobileLabel: 'GOOGLE DEVELOPER PROFILE',
      url: 'https://me.developers.google.com/u/102879808590999849769',
    },
  ],
  copyrightDesktop: '© 2026 NIRAJ RANAWARE // PUNE, MAHARASHTRA, INDIA',
  copyrightMobile: '© 2026 // NIRAJ RANAWARE',
};
