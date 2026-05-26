import type { PortfolioData } from "./types";

export const SAMPLE_PROFILE: Omit<PortfolioData, "templateSlug" | "customize"> = {
  profile: {
    name: "Alex Smith",
    headline: "Full Stack Developer",
    about:
      "I build fast, accessible interfaces with a focus on motion and typography. Currently exploring design systems and developer tooling.",
    location: "New York, USA",
    resumeUrl: "",
  },
  skills: ["TypeScript", "React", "Next.js", "Tailwind", "Node.js", "Figma"],
  projects: [
    {
      id: "p1",
      title: "Lumen Analytics",
      description: "Realtime product analytics dashboard with custom query builder.",
      link: "https://example.com",
    },
    {
      id: "p2",
      title: "Drift OS",
      description: "Keyboard-first command palette for engineers. Plugin SDK in TypeScript.",
      link: "https://example.com",
    },
  ],
  experience: [
    {
      id: "e1",
      role: "Senior Frontend Engineer",
      company: "Nimbus Labs",
      start: "2023",
      end: "Present",
      description: "Leading the design system and motion library used across 6 products.",
    },
    {
      id: "e2",
      role: "Frontend Engineer",
      company: "Polygon Studio",
      start: "2021",
      end: "2023",
      description: "Shipped marketing sites and interactive product demos for B2B SaaS clients.",
    },
  ],
  education: [
    { id: "ed1", school: "University of Technology", degree: "B.S. Computer Science", start: "2017", end: "2021" },
  ],
  socials: {
    github: "https://github.com/alexsmith",
    linkedin: "https://linkedin.com/in/alexsmith",
    twitter: "https://twitter.com/alexsmith",
    website: "https://alexsmith.dev",
    email: "hello@alexsmith.dev",
  },
};

export function createDefaultPortfolio(templateSlug: string, accent: string): PortfolioData {
  return {
    templateSlug,
    ...SAMPLE_PROFILE,
    customize: {
      accent,
      mode: "dark",
      fontPairId: "default",
      visibility: {
        about: true,
        skills: true,
        projects: true,
        experience: true,
        education: true,
        contact: true,
      },
      animations: true,
      effects: true,
    },
  };
}
