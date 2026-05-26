import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useHydratedStore } from "@/hooks/use-hydrated-store";
import { usePortfolioStore } from "@/lib/portfolio/store";
import { renderPreviewSrcDoc } from "@/lib/portfolio/registry";

export const Route = createFileRoute("/preview/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `Preview — ${params.slug} — NexFolio` },
      { name: "description", content: "Full-screen preview of your portfolio." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Preview,
});

function Preview() {
  const { slug } = Route.useParams();
  const hydrated = useHydratedStore();
  const data = usePortfolioStore(s => s.data);
  const srcDoc = useMemo(() => (hydrated ? renderPreviewSrcDoc(data) : ""), [hydrated, data]);

  if (!hydrated) {
    return (
      <div className="min-h-screen grid place-items-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-black">
      <header className="flex h-10 shrink-0 items-center justify-between bg-surface/80 backdrop-blur-sm px-4 border-b border-border">
        <Link
          to="/builder/$slug"
          params={{ slug }}
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5"/> Back to builder
        </Link>
        <span className="font-mono text-xs text-muted-foreground">full preview</span>
      </header>
      <iframe
        title="Full preview"
        srcDoc={srcDoc}
        className="flex-1 w-full bg-white"
        sandbox="allow-same-origin allow-scripts"
      />
    </div>
  );
}
