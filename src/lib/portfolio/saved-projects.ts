import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { PortfolioData } from "./types";

export interface SavedProject {
  id: string;
  name: string;
  templateSlug: string;
  savedAt: number; // timestamp
  data: PortfolioData;
}

interface SavedProjectsStore {
  projects: SavedProject[];
  saveProject: (name: string, data: PortfolioData) => void;
  loadProject: (id: string) => PortfolioData | undefined;
  deleteProject: (id: string) => void;
  renameProject: (id: string, name: string) => void;
}

const STORAGE_KEY = "nexfolio:saved-projects";

function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export const useSavedProjectsStore = create<SavedProjectsStore>()(
  persist(
    (set, get) => ({
      projects: [],
      saveProject: (name, data) =>
        set((s) => ({
          projects: [
            {
              id: uid(),
              name,
              templateSlug: data.templateSlug,
              savedAt: Date.now(),
              data,
            },
            ...s.projects,
          ],
        })),
      loadProject: (id) => {
        const p = get().projects.find((p) => p.id === id);
        return p?.data;
      },
      deleteProject: (id) =>
        set((s) => ({ projects: s.projects.filter((p) => p.id !== id) })),
      renameProject: (id, name) =>
        set((s) => ({
          projects: s.projects.map((p) => (p.id === id ? { ...p, name } : p)),
        })),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? localStorage : (undefined as never)
      ),
    }
  )
);
