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
  skills: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  result: string;
  grade: string;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  credentialUrl?: string;
};

export type StatItem = {
  value: string;
  label: string;
};

export type SiteData = {
  name: string;
  email: string;
  location: string;
  roles: string[];
  kicker: string;
  subtext: string;
  status: string;
  links: {
    github: string;
    linkedin: string;
  };
  closingBanner: {
    text: string;
    cta: string;
  };
  meta: {
    title: string;
    description: string;
  };
};
