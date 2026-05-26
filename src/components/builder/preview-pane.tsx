import { useEffect, useMemo, useState } from "react";
import type { PortfolioData } from "@/lib/portfolio/types";
import { renderPreviewSrcDoc } from "@/lib/portfolio/registry";

type Device = "desktop" | "tablet" | "mobile";

const widths: Record<Device, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

export function PreviewPane({ data }: { data: PortfolioData }) {
  const [device, setDevice] = useState<Device>("desktop");
  const [debounced, setDebounced] = useState(data);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(data), 150);
    return () => clearTimeout(t);
  }, [data]);

  const srcDoc = useMemo(() => renderPreviewSrcDoc(debounced), [debounced]);

  return (
    <div className="flex h-full flex-col bg-surface/40">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <span className="inline-block h-2 w-2 rounded-full bg-accent animate-pulse" />
          live preview
        </div>
        <div className="flex items-center gap-1 rounded-md border border-border bg-background p-0.5">
          {(["desktop","tablet","mobile"] as Device[]).map(d => (
            <button
              key={d}
              onClick={() => setDevice(d)}
              className={`px-2.5 py-1 text-[11px] font-mono rounded transition-colors ${
                device === d ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-auto p-4 bg-grid-sm flex items-start justify-center">
        <div
          className="bg-white rounded-lg overflow-hidden border border-border shadow-2xl shadow-black/40 transition-all"
          style={{ width: widths[device], maxWidth: "100%", height: "calc(100vh - 12rem)" }}
        >
          <iframe
            title="Portfolio preview"
            srcDoc={srcDoc}
            className="h-full w-full"
            sandbox="allow-same-origin allow-scripts"
          />
        </div>
      </div>
    </div>
  );
}
