export type SectionKey = "about" | "skills" | "projects" | "experience" | "education" | "contact";

export interface Project {
  id: string;
  title: string;
  description: string;
  link?: string;
  imageDataUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  start: string;
  end?: string;
  description: string;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  start: string;
  end?: string;
}

export interface Socials {
  github?: string;
  linkedin?: string;
  twitter?: string;
  website?: string;
  email?: string;
}

export interface Customize {
  accent: string; // hex
  mode: "dark" | "light";
  fontPairId: string;
  visibility: Record<SectionKey, boolean>;
  animations: boolean;
  effects: boolean;
}

export interface PortfolioData {
  templateSlug: string;
  profile: {
    name: string;
    headline: string;
    about: string;
    avatarDataUrl?: string;
    resumeUrl?: string;
    location?: string;
  };
  skills: string[];
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
  socials: Socials;
  customize: Customize;
}

export interface RenderedTemplate {
  html: string;
  css: string;
  js: string;
}

export interface TemplateMeta {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  defaultAccent: string;
  fontPairs: { id: string; label: string }[];
  render: (data: PortfolioData) => RenderedTemplate;
}
