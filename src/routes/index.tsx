import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Code2, Download, Eye, Palette, Save, Sparkles } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { TEMPLATES } from "@/lib/portfolio/registry";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NexFolio — Visual portfolio code builder" },
      { name: "description", content: "Pick a template, fill a form, customize live, and download clean HTML/CSS/JS. No drag-drop bloat. No accounts." },
      { property: "og:title", content: "NexFolio" },
      { property: "og:description", content: "A visual code builder for developer portfolios. Download real code, not lock-in." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-32 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur-sm animate-fade-up">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            v1.0 · frontend-only · no signup
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold tracking-tight md:text-7xl animate-fade-up [animation-delay:80ms]">
            Build a portfolio.
            <br />
            <span className="bg-gradient-to-r from-accent via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              Download the code.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground animate-fade-up [animation-delay:160ms]">
            Pick a template, fill in your details, customize live, then export real HTML, CSS,
            and JS. No drag-drop bloat. No lock-in. No accounts.
          </p>
          <div className="mt-10 flex items-center justify-center gap-3 animate-fade-up [animation-delay:240ms]">
            <Link
              to="/templates"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-all hover:shadow-[0_0_32px_var(--accent-glow)]"
            >
              Pick a template
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/60 px-5 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-surface-elevated"
            >
              How it works
            </Link>
          </div>

          {/* fake terminal */}
          <div className="mx-auto mt-16 max-w-2xl rounded-xl border border-border bg-surface/80 text-left shadow-2xl shadow-black/40 backdrop-blur-xl animate-fade-up [animation-delay:320ms]">
            <div className="flex items-center gap-2 border-b border-border/60 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">portfolio.zip</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-muted-foreground">
{`portfolio/
├── `}<span className="text-accent">index.html</span>{`
├── `}<span className="text-accent">style.css</span>{`
├── `}<span className="text-accent">script.js</span>{`
├── README.md
└── assets/
    ├── avatar.png
    └── project-1.png`}
            </pre>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border/60 bg-surface/30">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Palette, t: "5 distinct templates", d: "Minimal, Cyberpunk, Glass, Developer, Creative — each handcrafted, none generic." },
              { icon: Eye, t: "True live preview", d: "Every keystroke renders inside a sandboxed iframe. What you see is the code you download." },
              { icon: Code2, t: "Clean exported code", d: "Three files. Zero dependencies. Open index.html in any browser. Deploy anywhere." },
              { icon: Sparkles, t: "Per-template customization", d: "Accent color, font pair, dark/light, section visibility, animations, particle effects." },
              { icon: Save, t: "Auto-saved locally", d: "Everything persists in localStorage. Close the tab, come back tomorrow, keep building." },
              { icon: Download, t: "One-click ZIP", d: "JSZip packages your HTML, CSS, JS, README, and uploaded images into a portable bundle." },
            ].map((f) => (
              <div key={f.t} className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/40">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Template strip */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">$ ls templates/</p>
            <h2 className="mt-2 font-display text-3xl font-bold">Five directions, one builder</h2>
          </div>
          <Link to="/templates" className="text-sm text-accent hover:underline">
            Browse all →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {TEMPLATES.map((t) => (
            <Link
              key={t.slug}
              to="/builder/$slug"
              params={{ slug: t.slug }}
              className="group rounded-lg border border-border bg-surface p-5 transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_24px_-8px_var(--accent-glow)]"
            >
              <div
                className="mb-4 h-24 rounded border border-border"
                style={{ background: previewGradient(t.slug, t.defaultAccent) }}
              />
              <h3 className="font-display text-base font-semibold">{t.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{t.tagline}</p>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function previewGradient(slug: string, accent: string) {
  switch (slug) {
    case "minimal":   return "linear-gradient(135deg, #fafaf7, #e8e6e0)";
    case "cyberpunk": return `linear-gradient(135deg, #08060d 0%, ${accent}33 50%, #ff2bd633 100%)`;
    case "glass":     return `linear-gradient(135deg, #1a0b3d, ${accent}66, #2a0b3d)`;
    case "developer": return `linear-gradient(135deg, #0d1117, ${accent}33)`;
    case "creative":  return `linear-gradient(135deg, #f6f2ea, ${accent}66)`;
    default:          return `linear-gradient(135deg, var(--surface), ${accent}33)`;
  }
}
