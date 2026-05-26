import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { PortfolioData, Project, ExperienceItem, EducationItem, Socials, Customize, SectionKey } from "./types";
import { createDefaultPortfolio } from "./defaults";
import { getTemplate } from "./registry";

interface PortfolioStore {
  data: PortfolioData;
  setTemplate: (slug: string) => void;
  setProfile: (patch: Partial<PortfolioData["profile"]>) => void;
  setSkills: (skills: string[]) => void;
  addProject: () => void;
  updateProject: (id: string, patch: Partial<Project>) => void;
  removeProject: (id: string) => void;
  addExperience: () => void;
  updateExperience: (id: string, patch: Partial<ExperienceItem>) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, patch: Partial<EducationItem>) => void;
  removeEducation: (id: string) => void;
  setSocials: (patch: Partial<Socials>) => void;
  setCustomize: (patch: Partial<Customize>) => void;
  toggleSection: (key: SectionKey) => void;
  reset: () => void;
}

const STORAGE_KEY = "portfolio-forge:v1";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export const usePortfolioStore = create<PortfolioStore>()(
  persist(
    (set) => ({
      data: createDefaultPortfolio("minimal", "#0a0a0a"),
      setTemplate: (slug) => set((s) => {
        const t = getTemplate(slug);
        return {
          data: {
            ...s.data,
            templateSlug: slug,
            customize: { ...s.data.customize, accent: t?.defaultAccent ?? s.data.customize.accent },
          },
        };
      }),
      setProfile: (patch) => set((s) => ({ data: { ...s.data, profile: { ...s.data.profile, ...patch } } })),
      setSkills: (skills) => set((s) => ({ data: { ...s.data, skills } })),
      addProject: () => set((s) => ({ data: { ...s.data, projects: [...s.data.projects, { id: uid(), title: "New project", description: "What did you build?" }] } })),
      updateProject: (id, patch) => set((s) => ({ data: { ...s.data, projects: s.data.projects.map(p => p.id === id ? { ...p, ...patch } : p) } })),
      removeProject: (id) => set((s) => ({ data: { ...s.data, projects: s.data.projects.filter(p => p.id !== id) } })),
      addExperience: () => set((s) => ({ data: { ...s.data, experience: [...s.data.experience, { id: uid(), role: "Role", company: "Company", start: "2024", end: "Present", description: "" }] } })),
      updateExperience: (id, patch) => set((s) => ({ data: { ...s.data, experience: s.data.experience.map(e => e.id === id ? { ...e, ...patch } : e) } })),
      removeExperience: (id) => set((s) => ({ data: { ...s.data, experience: s.data.experience.filter(e => e.id !== id) } })),
      addEducation: () => set((s) => ({ data: { ...s.data, education: [...s.data.education, { id: uid(), school: "School", degree: "Degree", start: "2020", end: "2024" }] } })),
      updateEducation: (id, patch) => set((s) => ({ data: { ...s.data, education: s.data.education.map(e => e.id === id ? { ...e, ...patch } : e) } })),
      removeEducation: (id) => set((s) => ({ data: { ...s.data, education: s.data.education.filter(e => e.id !== id) } })),
      setSocials: (patch) => set((s) => ({ data: { ...s.data, socials: { ...s.data.socials, ...patch } } })),
      setCustomize: (patch) => set((s) => ({ data: { ...s.data, customize: { ...s.data.customize, ...patch } } })),
      toggleSection: (key) => set((s) => ({ data: { ...s.data, customize: { ...s.data.customize, visibility: { ...s.data.customize.visibility, [key]: !s.data.customize.visibility[key] } } } })),
      reset: () => set((s) => ({ data: createDefaultPortfolio(s.data.templateSlug, getTemplate(s.data.templateSlug)?.defaultAccent ?? "#0a0a0a") })),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => (typeof window !== "undefined" ? localStorage : (undefined as never))),
      skipHydration: true,
    }
  )
);
