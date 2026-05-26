import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — NexFolio" },
      { name: "description", content: "Why NexFolio exists, how it works, and what's coming next." },
      { property: "og:title", content: "About — NexFolio" },
      { property: "og:description", content: "A frontend-only portfolio builder that hands you real code." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <article className="mx-auto max-w-2xl px-6 py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">/about</p>
        <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">About NexFolio</h1>

        <div className="mt-10 space-y-6 text-foreground/90 leading-relaxed">
          <p>
            Most portfolio builders export messy code, drown you in drag-drop UI, or lock your
            site behind a paid plan. NexFolio does the opposite: pick a template, fill a
            form, customize live, then download a clean folder of HTML, CSS, and JS you can host
            anywhere.
          </p>
          <p>
            There's no backend, no account, no database. Everything you type is saved to your
            browser's <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm text-accent">localStorage</code>
            {" "}so your work survives a refresh. Click <em>Download</em> and a ZIP appears with
            three readable files you can edit by hand.
          </p>

          <h2 className="font-display text-2xl font-semibold pt-4">The flow</h2>
          <ol className="ml-5 list-decimal space-y-2 text-muted-foreground">
            <li>Pick one of 5 templates</li>
            <li>Fill in your details with a live form</li>
            <li>Watch the right-side preview update on every keystroke</li>
            <li>Customize accent color, fonts, dark/light, sections, animations</li>
            <li>Click <strong className="text-foreground">Download ZIP</strong></li>
            <li>Drop the folder into Netlify, Vercel, GitHub Pages, or your own server</li>
          </ol>

          <h2 className="font-display text-2xl font-semibold pt-4">What's inside the ZIP</h2>
          <pre className="rounded-lg border border-border bg-surface p-4 font-mono text-sm leading-relaxed text-muted-foreground overflow-x-auto">
{`portfolio/
├── index.html      // your full page
├── style.css       // your accent + fonts baked in
├── script.js       // any template-specific interactions
├── README.md       // how to run it
└── assets/         // your uploaded images`}
          </pre>

          <h2 className="font-display text-2xl font-semibold pt-4">Coming next</h2>
          <ul className="ml-5 list-disc space-y-1.5 text-muted-foreground">
            <li>Optional cloud save (multiple portfolios per account)</li>
            <li>More templates: Brutalist, Magazine, Terminal</li>
            <li>One-click deploy to Netlify and Vercel</li>
            <li>Custom domains for hosted versions</li>
          </ul>

          <div className="pt-6">
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground hover:shadow-[0_0_24px_var(--accent-glow)] transition-all"
            >
              Start building →
            </Link>
          </div>
        </div>
      </article>
      <SiteFooter />
    </div>
  );
}
