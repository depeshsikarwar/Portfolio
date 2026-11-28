export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  resumeUrl: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  expectedGraduation: string;
  academicDetails: string;
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface TechnicalActivity {
  title: string;
  category: 'Competitive Programming' | 'Hackathon' | 'Open Source' | 'Engineering';
  detail: string;
}

export interface PortfolioConfig {
  name: string;
  monogram: string;
  headline: string;
  subheadline: string;
  tagline: string;
  location: string;
  intro: string;
  aboutParagraphs: string[];
  coreFocus: string[];
  socials: SocialLinks;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  technicalActivities: TechnicalActivity[];
  githubUsername: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  status: string;
  screenshotUrl: string;
  accent: 'violet' | 'cyan' | 'blue';
}

export interface AchievementHighlight {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  description: string;
  organization?: string;
  team?: string;
  prominent?: boolean;
}

export interface CompetitivePlatform {
  name: string;
  url: string;
  handle: string;
}

export interface OpenSourceContribution {
  id: string;
  repository: string;
  title: string;
  explanation: string;
  prUrl: string;
  status: 'merged' | 'open' | 'closed';
  prNumber?: number;
}
