import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Trash2, Download, FolderOpen, Plus, Clock, Layout, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { useSavedProjectsStore, type SavedProject } from "@/lib/portfolio/saved-projects";
import { usePortfolioStore } from "@/lib/portfolio/store";
import { downloadPortfolioZip } from "@/lib/portfolio/export-zip";
import { getTemplate } from "@/lib/portfolio/registry";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/my-projects")({
  head: () => ({
    meta: [
      { title: "My Projects — NexFolio" },
      {
        name: "description",
        content:
          "View and manage your locally saved portfolio projects.",
      },
      { property: "og:title", content: "My Projects — NexFolio" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: MyProjects,
});

function MyProjects() {
  const projects = useSavedProjectsStore((s) => s.projects);
  const deleteProject = useSavedProjectsStore((s) => s.deleteProject);
  const loadProject = useSavedProjectsStore((s) => s.loadProject);
  const setTemplate = usePortfolioStore((s) => s.setTemplate);
  const navigate = useNavigate();
  const [downloading, setDownloading] = useState<string | null>(null);

  const handleLoad = (project: SavedProject) => {
    const data = loadProject(project.id);
    if (!data) {
      toast.error("Failed to load project");
      return;
    }
    // Load data into store
    usePortfolioStore.setState({ data });
    toast.success(`Loaded "${project.name}"`);
    navigate({ to: "/builder/$slug", params: { slug: data.templateSlug } });
  };

  const handleDelete = (project: SavedProject) => {
    if (confirm(`Delete "${project.name}"? This cannot be undone.`)) {
      deleteProject(project.id);
      toast.success("Project deleted");
    }
  };

  const handleDownload = async (project: SavedProject) => {
    try {
      setDownloading(project.id);
      const data = loadProject(project.id);
      if (!data) throw new Error("Project not found");
      await downloadPortfolioZip(data);
      toast.success("Downloaded!");
    } catch (e) {
      toast.error("Download failed", { description: String(e) });
    } finally {
      setDownloading(null);
    }
  };

  const formatDate = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          $ ls projects/
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
          My Projects
        </h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Your locally saved portfolio projects. Everything is stored in your
          browser — no cloud, no accounts.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24">
        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface/30 py-20">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent mb-6">
              <FolderOpen className="h-8 w-8" />
            </div>
            <h2 className="font-display text-xl font-semibold">
              No saved projects yet
            </h2>
            <p className="mt-2 text-sm text-muted-foreground max-w-md text-center">
              Start building a portfolio, then save it from the builder to see it
              here.
            </p>
            <Link
              to="/templates"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-all hover:shadow-[0_0_32px_var(--accent-glow)]"
            >
              <Plus className="h-4 w-4" />
              Start building
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const tpl = getTemplate(project.templateSlug);
              return (
                <div
                  key={project.id}
                  className="group rounded-xl border border-border bg-surface overflow-hidden transition-all hover:border-accent/40 hover:shadow-[0_0_24px_-8px_var(--accent-glow)]"
                >
                  {/* Color bar */}
                  <div
                    className="h-2"
                    style={{
                      background: tpl?.defaultAccent ?? "var(--accent)",
                    }}
                  />

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold truncate">
                          {project.name}
                        </h3>
                        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                          <Layout className="h-3 w-3" />
                          <span>{tpl?.name ?? project.templateSlug}</span>
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{formatDate(project.savedAt)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleLoad(project)}
                        className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                      >
                        <FolderOpen className="h-3.5 w-3.5 mr-1" />
                        Load
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDownload(project)}
                        disabled={downloading === project.id}
                      >
                        {downloading === project.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Download className="h-3.5 w-3.5" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(project)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}
