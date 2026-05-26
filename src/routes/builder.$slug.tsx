import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Download, ExternalLink, RotateCcw, ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { usePortfolioStore } from "@/lib/portfolio/store";
import { useHydratedStore } from "@/hooks/use-hydrated-store";
import { useSavedProjectsStore } from "@/lib/portfolio/saved-projects";
import { Save } from "lucide-react";
import { getTemplate, TEMPLATES } from "@/lib/portfolio/registry";
import { downloadPortfolioZip } from "@/lib/portfolio/export-zip";
import { FormPane } from "@/components/builder/form-pane";
import { PreviewPane } from "@/components/builder/preview-pane";
import { CustomizePane } from "@/components/builder/customize-pane";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/builder/$slug")({
  head: ({ params }) => {
    const t = TEMPLATES.find(t => t.slug === params.slug);
    const name = t?.name ?? "Builder";
    return {
      meta: [
        { title: `${name} builder — NexFolio` },
        { name: "description", content: `Build a portfolio with the ${name} template. Live preview, full customization, download as clean HTML/CSS/JS.` },
        { property: "og:title", content: `${name} — NexFolio` },
      ],
    };
  },
  component: Builder,
});

function Builder() {
  const { slug } = Route.useParams();
  const hydrated = useHydratedStore();
  const navigate = useNavigate();
  const data = usePortfolioStore(s => s.data);
  const setTemplate = usePortfolioStore(s => s.setTemplate);
  const reset = usePortfolioStore(s => s.reset);
  const saveProject = useSavedProjectsStore(s => s.saveProject);
  const [downloading, setDownloading] = useState(false);
  const tpl = getTemplate(slug);

  // sync URL slug into store
  useEffect(() => {
    if (!hydrated) return;
    if (!tpl) {
      navigate({ to: "/templates" });
      return;
    }
    if (data.templateSlug !== slug) setTemplate(slug);
  }, [hydrated, slug, tpl]); // eslint-disable-line

  if (!hydrated || !tpl) {
    return (
      <div className="min-h-screen grid place-items-center">
        <Loader2 className="h-6 w-6 animate-spin text-accent" />
      </div>
    );
  }

  const handleDownload = async () => {
    try {
      setDownloading(true);
      await downloadPortfolioZip(data);
      toast.success("Portfolio downloaded", { description: "Open the ZIP and double-click index.html." });
    } catch (e) {
      toast.error("Download failed", { description: String(e) });
    } finally {
      setDownloading(false);
    }
  };

  const handleReset = () => {
    if (confirm("Reset all your content back to the sample data?")) {
      reset();
      toast.success("Reset to defaults");
    }
  };

  const handleSave = () => {
    const name = prompt("Project name:", data.profile.name + " Portfolio");
    if (!name?.trim()) return;
    saveProject(name.trim(), data);
    toast.success("Project saved", { description: "Find it in My Projects." });
  };

  return (
    <div className="flex h-screen flex-col bg-background overflow-hidden">
      {/* Top bar */}
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-surface/60 backdrop-blur-sm px-4">
        <div className="flex items-center gap-3">
          <Link to="/templates" className="text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /></Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-muted-foreground">nex/</span>
            <span className="text-foreground font-semibold">{tpl.name.toLowerCase()}</span>
            <span className="text-muted-foreground">.tsx</span>
          </div>
          <span className="hidden md:inline ml-3 text-[10px] font-mono text-accent/80 px-2 py-0.5 rounded bg-accent/10">
            auto-saved
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/preview/$slug"
            params={{ slug }}
            className="hidden md:inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            <ExternalLink className="h-3.5 w-3.5"/>Full preview
          </Link>
          <Button size="sm" variant="ghost" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5 mr-1"/>Reset
          </Button>
          <Button size="sm" variant="outline" onClick={handleSave}>
            <Save className="h-3.5 w-3.5 mr-1"/>Save
          </Button>
          <Button
            size="sm"
            onClick={handleDownload}
            disabled={downloading}
            className="bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-[0_0_18px_var(--accent-glow)]"
          >
            {downloading ? <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin"/> : <Download className="h-3.5 w-3.5 mr-1"/>}
            Download ZIP
          </Button>
        </div>
      </header>

      {/* 3-pane */}
      <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[340px_1fr_320px]">
        <aside className="border-r border-border bg-background min-h-0">
          <FormPane />
        </aside>
        <section className="min-h-0">
          <PreviewPane data={data} />
        </section>
        <aside className="border-l border-border bg-background min-h-0 hidden lg:block">
          <CustomizePane />
        </aside>
      </div>
    </div>
  );
}
