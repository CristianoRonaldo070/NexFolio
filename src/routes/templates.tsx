import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { TEMPLATES } from "@/lib/portfolio/registry";

export const Route = createFileRoute("/templates")({
  head: () => ({
    meta: [
      { title: "Templates — NexFolio" },
      { name: "description", content: "Browse 5 distinct portfolio templates: Minimal, Cyberpunk, Glassmorphism, Developer, Creative. Pick one and start building." },
      { property: "og:title", content: "Templates — NexFolio" },
      { property: "og:description", content: "Five handcrafted portfolio templates. No generic AI slop." },
    ],
  }),
  component: Templates,
});

function Templates() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">$ ls templates/</p>
        <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">Pick your direction</h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Five hand-built templates, each with its own personality. You can swap templates anytime — your content carries over.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((t, i) => (
            <Link
              key={t.slug}
              to="/builder/$slug"
              params={{ slug: t.slug }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_20px_60px_-20px_var(--accent-glow)]"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div
                className="relative h-48 overflow-hidden border-b border-border"
                style={{ background: previewGradient(t.slug, t.defaultAccent) }}
              >
                <MiniPreview slug={t.slug} accent={t.defaultAccent} />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold">{t.name}</h2>
                  <span
                    className="h-3 w-3 rounded-full ring-1 ring-border"
                    style={{ background: t.defaultAccent }}
                    aria-label="accent color"
                  />
                </div>
                <p className="mt-1 font-mono text-xs text-accent">{t.tagline}</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t.description}</p>

                <div className="mt-5 flex items-center justify-between">
                  <ul className="flex gap-1.5 text-[10px] text-muted-foreground">
                    <li className="flex items-center gap-1"><Check className="h-3 w-3 text-accent"/>Responsive</li>
                    <li className="flex items-center gap-1"><Check className="h-3 w-3 text-accent"/>Animated</li>
                  </ul>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
                    Build with this <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"/>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}

function MiniPreview({ slug, accent }: { slug: string; accent: string }) {
  // tiny stylized preview shape per template
  if (slug === "minimal") {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
        <div className="h-10 w-10 rounded-full bg-neutral-300 mb-2" />
        <div className="font-serif text-2xl text-neutral-900" style={{ fontFamily: "'Instrument Serif', serif" }}>Akshit P.</div>
        <div className="text-[10px] text-neutral-600 mt-1">Frontend Developer</div>
      </div>
    );
  }
  if (slug === "cyberpunk") {
    return (
      <div className="absolute inset-0 p-4 font-mono text-xs text-white">
        <div className="opacity-60">// init.sys</div>
        <div className="text-2xl font-bold mt-2 tracking-wider" style={{ color: accent, textShadow: `0 0 16px ${accent}` }}>AKSHIT.P</div>
        <div className="opacity-70 mt-1">{">"} frontend_dev</div>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 2px,transparent 2px 4px)" }}/>
      </div>
    );
  }
  if (slug === "glass") {
    return (
      <div className="absolute inset-0 p-4 flex items-center justify-center">
        <div className="rounded-xl border border-white/20 bg-white/10 backdrop-blur-md p-4 text-center">
          <div className="h-8 w-8 rounded-full mx-auto mb-2" style={{ background: `linear-gradient(135deg, ${accent}, #ff3ea5)` }} />
          <div className="text-white text-sm font-semibold">Akshit Pawar</div>
          <div className="text-white/60 text-[10px]">Frontend Developer</div>
        </div>
      </div>
    );
  }
  if (slug === "developer") {
    return (
      <div className="absolute inset-0 p-3 font-mono text-[10px] text-[#c9d1d9] bg-[#0d1117]">
        <div className="text-[#7ee787]">const developer = {"{"}</div>
        <div className="pl-3"><span className="text-[#7ee787]">name</span>: <span className="text-[#a5d6ff]">"Akshit"</span>,</div>
        <div className="pl-3"><span className="text-[#7ee787]">role</span>: <span className="text-[#a5d6ff]">"Frontend"</span>,</div>
        <div>{"}"};</div>
      </div>
    );
  }
  // creative
  return (
    <div className="absolute inset-0 p-4 text-neutral-900">
      <div className="text-[10px] uppercase tracking-widest text-neutral-600">Portfolio 2026</div>
      <div className="font-serif italic text-3xl leading-none mt-1" style={{ fontFamily: "'Instrument Serif', serif" }}>
        AKSHIT<br/>
        <span style={{ color: accent }}>is a designer</span>
      </div>
    </div>
  );
}

function previewGradient(slug: string, accent: string) {
  switch (slug) {
    case "minimal":   return "linear-gradient(135deg, #fafaf7, #e8e6e0)";
    case "cyberpunk": return `linear-gradient(135deg, #08060d 0%, #1d1830 60%, ${accent}22)`;
    case "glass":     return `linear-gradient(135deg, #1a0b3d, ${accent}66, #2a0b3d)`;
    case "developer": return `linear-gradient(135deg, #0d1117, ${accent}33)`;
    case "creative":  return `linear-gradient(135deg, #f6f2ea, ${accent}88)`;
    default:          return `var(--surface)`;
  }
}
