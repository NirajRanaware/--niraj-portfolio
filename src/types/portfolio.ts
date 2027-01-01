export type NavSectionId =
  | 'home'
  | 'about'
  | 'projects'
  | 'skills'
  | 'journey'
  | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
  href: string;
}

export interface ProfileHighlight {
  labelDesktop: string;
  labelMobile: string;
  value: string;
  mobileVisible: boolean;
}

export interface SocialLinkConfig {
  id: 'github' | 'linkedin' | 'instagram' | 'google-dev';
  label: string;
  displayValue: string;
  mobileLabel: string;
  url: string | null;
}

export interface ProfileData {
  displayName: string;
  navbarName: string;
  professionalTitle: string;
  positioning: string;
  tagline: string;
  availabilityDesktop: string;
  availabilityMobile: string;
  statusText: string;
  exploringDesktop: string;
  exploringMobile: string;
  location: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroDescriptionDesktop: string;
  heroDescriptionMobile: string;
  /** Supplied real portfolio portrait under public/assets/portrait/. */
  portraitSrc: string;
  portraitAlt: string;
  aboutHeading: string;
  aboutParagraphsDesktop: string[];
  aboutParagraphMobile: string;
  highlights: ProfileHighlight[];
  email: string;
  contactHeadingStart: string;
  contactHeadingAccent: string;
  contactDescription: string;
  socials: SocialLinkConfig[];
  copyrightDesktop: string;
  copyrightMobile: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: string;
  status: string;
  packageId?: string;
  teamRole?: string;
  description: string;
  descriptionMobile: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  caseStudy: string;
  isTeamProject?: boolean;
}

export type TechIconKey =
  | 'c'
  | 'python'
  | 'cpp'
  | 'html'
  | 'css'
  | 'ai'
  | 'ml'
  | 'vscode'
  | 'androidstudio'
  | 'antigravity'
  | 'github'
  | 'n8n';

export interface SkillItem {
  name: string;
  icon: TechIconKey;
  statusTag?: string;
}

export interface SkillCategory {
  id: string;
  codeDesktop: string;
  codeMobile: string;
  title: string;
  iconName: string;
  items: SkillItem[];
  note: string;
}

export interface JourneyEntry {
  id: string;
  kind: 'experience' | 'education';
  categoryDesktop: string;
  categoryMobile: string;
  meta: string;
  title: string;
  subtitle?: string;
  description: string;
  detailLine?: string;
  isCurrent: boolean;
}

export interface CertificateItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  date: string;
  recognition: string;
  location?: string;
  description?: string;
  /** Optional local image path under public/assets/certificates/ (only rendered when available). */
  imagePath?: string;
  imageAspectRatio?: string;
  imageAvailable: boolean;
}

export interface CompetitionEntry {
  id: string;
  title: string;
  date: string;
  recognition: string;
}

export interface CredentialsData {
  certificates: CertificateItem[];
  competitions: CompetitionEntry[];
  googleDeveloperProfileUrl: string;
  googleDeveloperNote: string;
}

export interface GitHubProfileSummary {
  login: string;
  avatarUrl: string;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  htmlUrl: string;
  updatedAt: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionCalendarData {
  total: number;
  contributions: ContributionDay[];
}

export interface ActivityConfig {
  githubUsername: string;
  profileUrl: string;
  featuredRepoNames: string[];
  matrixWeeksDesktop: number;
  matrixWeeksMobile: number;
}
