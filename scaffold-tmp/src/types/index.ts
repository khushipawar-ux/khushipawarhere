export type Project = {
  slug: string;
  title: string;
  category: string;
  date: string;
  oneLiner: string;
  why: string;
  what: string;
  how: string;
  result?: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
};

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  distinction: string;
};

export type Certification = {
  title: string;
  issuer: string;
  credentialUrl?: string;
};

export type StatItem = {
  value: string;
  label: string;
};

