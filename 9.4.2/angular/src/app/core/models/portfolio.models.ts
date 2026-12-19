export interface ProfileSummary {
  name: string;
  brandMark: string;
  roleTitle: string;
  headline: string;
  subHeadline: string;
  specializations: string[];
  availability: string;
  location: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  github: string;
  githubUrl: string;
  githubDisplay: string;
  linkedin: string;
  linkedinUrl: string;
  linkedinDisplay: string;
  avatarPath: string;
  resumePdfPath: string;
  executiveSummary: string[];
  coverLetter: string[];
}

export interface EngineeringPillar {
  icon: 'layers' | 'monitor' | 'cloud' | 'users';
  title: string;
  description: string;
}

export interface EducationCredential {
  degree: string;
  institution: string;
  focus: string;
  badge: string;
  languages: { name: string; level: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  mode: string;
  period: string;
  current?: boolean;
  stack: string[];
  summary: string;
  highlights: string[];
}

export type ProjectCategory = 'all' | 'saas' | 'iot' | 'govtech' | 'mobile';

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  featured: boolean;
  mockupImage?: string;
  title: string;
  domain: string;
  organization: string;
  role: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  diagramNodes: [string, string, string];
  shortSummary: string;
  overview: string;
  architectureHighlights: string[];
  techStack: string[];
  liveUrl?: string;
  liveLabel?: string;
}

export type TechCategory = 'all' | 'backend' | 'frontend' | 'cloud' | 'database';

export interface TechSkillTile {
  id: string;
  name: string;
  iconKey: string;
  category: Exclude<TechCategory, 'all'>;
  categoryLabel: string;
  stackBadge: string;
  level: number;
  usage: string;
}

export interface EndorsementItem {
  id: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  highlight: string;
  quote: string;
}

export interface ContactOptions {
  projectTypes: string[];
  budgetTiers: string[];
  communicationChannels: { id: string; label: string; icon: string }[];
}
