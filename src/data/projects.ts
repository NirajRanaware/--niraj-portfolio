import novaOsImg from '../assets/optimized/project-nova-os.webp';
import aiProjectsImg from '../assets/optimized/project-ai.webp';
import webDevImg from '../assets/optimized/project-web-dev.webp';
import experimentalImg from '../assets/optimized/project-experimental.webp';
import type { ProjectItem } from '../types/portfolio';

/**
 * Only the four verified projects approved by Niraj Ranaware.
 * Both project cards and the detail modal read from this single source.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'nova-os',
    code: 'PROJECT 01 // ANDROID LAUNCHER',
    title: 'NOVA OS',
    category: 'Android Development / Personal Engineering Project',
    status: 'ONGOING',
    packageId: 'os.nova.launcher',
    description:
      'A custom Android launcher project focused on a futuristic, minimal interface, personalization, and a distinctive user experience.',
    descriptionMobile:
      'Ongoing custom Android launcher (os.nova.launcher) with a minimal futuristic interface and built debug APK.',
    image: novaOsImg,
    imageAlt: 'NOVA OS minimal futuristic custom Android launcher visual concept',
    technologies: ['Kotlin', 'Jetpack Compose', 'Android SDK'],
    keyFeatures: [
      'Ongoing custom Android launcher project (not a full replacement Android OS)',
      'Custom design system with light and dark themes',
      'Customization library and wallpaper customization',
      'Notification Center using NOVA SIGNAL terminology',
      'Successful debug APK build',
    ],
    githubUrl: null,
    liveDemoUrl: null,
    caseStudy:
      'NOVA OS is an ongoing personal engineering project (package ID: os.nova.launcher) built as a custom Android launcher focused on a futuristic, minimal interface, personalization, and a distinctive user experience. Implemented with Kotlin, Jetpack Compose, and the Android SDK, it includes a custom design system, light and dark themes, a customization library, a Notification Center, and wallpaper customization, with a successfully built debug APK.',
  },
  {
    id: 'aegis-ai',
    code: 'PROJECT 02 // AI + CYBERSECURITY',
    title: 'AegisAI',
    category: 'AI / Cybersecurity',
    status: 'COMPLETED',
    teamRole: 'AI Integration (Team Project)',
    isTeamProject: true,
    description:
      'An AI-integrated vulnerability scanner developed as a team project, focused on identifying software security vulnerabilities. My contribution: AI integration.',
    descriptionMobile:
      'Team-built AI-integrated vulnerability scanner for software security. My role: AI integration.',
    image: aiProjectsImg,
    imageAlt: 'Abstract neural network geometry representing AegisAI',
    technologies: ['Python'],
    keyFeatures: [
      'Developed collaboratively as a team project',
      'Focused on identifying software security vulnerabilities',
      'Personal contribution: AI integration',
    ],
    githubUrl: 'https://github.com/SujalSawant-97/AegisAI',
    liveDemoUrl: null,
    caseStudy:
      'AegisAI is an AI-integrated vulnerability scanner developed as a team project, focused on identifying software security vulnerabilities. My confirmed contribution to the team build was AI integration, with Python confirmed as the project language. Source repository is hosted on GitHub.',
  },
  {
    id: 'smart-attendance-system',
    code: 'PROJECT 03 // SOFTWARE DEVELOPMENT',
    title: 'Smart Attendance System',
    category: 'Software Development',
    status: 'SOFTWARE VERSION COMPLETED',
    description:
      'A software-based attendance management system with a Flask backend, web dashboard, secure administration, attendance records, and reporting capabilities.',
    descriptionMobile:
      'Flask-based attendance management system with dashboard, records, reporting, and simulated RFID scanner.',
    image: webDevImg,
    imageAlt: 'Modular system architecture visual representing Smart Attendance System',
    technologies: [
      'Python',
      'Flask',
      'SQLite',
      'HTML',
      'CSS',
      'JavaScript',
      'Google Sheets API',
    ],
    keyFeatures: [
      'Flask backend with web dashboard and secure administration',
      'Attendance records and reporting capabilities',
      'SQLite primary database with Google Sheets API secondary sync',
      'Automated tests and a simulated RFID scanner implemented',
      'Physical ESP32 and RC522 hardware integration is planned (not completed)',
    ],
    githubUrl: 'https://github.com/NirajRanaware/Smart-Attendance-System',
    liveDemoUrl: null,
    caseStudy:
      'Smart Attendance System showcases the completed software version only: a Flask backend paired with a web dashboard, secure administration, attendance records, and reporting. SQLite serves as the primary database, with Google Sheets API handling secondary synchronization. Automated tests and a simulated RFID scanner are implemented. Physical ESP32 and RC522 hardware integration is planned for future work and is not yet completed.',
  },
  {
    id: 'guess-the-number',
    code: 'PROJECT 04 // C PROGRAMMING',
    title: 'Guess The Number',
    category: 'C Programming / Desktop Application',
    status: 'COMPLETED',
    description:
      'A desktop number-guessing game built in C, featuring multiple difficulty levels, interactive gameplay, keyboard navigation, sound effects, animations, and persistent settings.',
    descriptionMobile:
      'Desktop C11 number-guessing game using raylib 6.0 with sound effects, animations, and persistent settings.',
    image: experimentalImg,
    imageAlt: 'Geometric wireframe sculpture representing Guess The Number C project',
    technologies: ['C11', 'raylib 6.0', 'GCC', 'GNU Make'],
    keyFeatures: [
      'Easy, Medium, and Hard difficulty modes',
      'Interactive desktop UI with keyboard navigation and animations',
      'Victory and defeat screens with audio controls and sound effects',
      'Persistent settings across sessions',
      'Automated unit tests and WebAssembly browser edition',
    ],
    githubUrl: 'https://github.com/NirajRanaware/Guess-The-Number-C',
    liveDemoUrl: null,
    caseStudy:
      'Guess The Number is a completed desktop game implemented in C11 with raylib 6.0, compiled via GCC and GNU Make. It delivers Easy, Medium, and Hard modes, interactive UI with keyboard navigation, victory and defeat screens, animations, sound effects with audio controls, persistent settings, automated unit tests, and a WebAssembly browser edition.',
  },
];
