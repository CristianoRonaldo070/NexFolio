import type { TemplateMeta, PortfolioData, RenderedTemplate } from "./types";
import { renderMinimal } from "./templates/minimal";
import { renderCyberpunk } from "./templates/cyberpunk";
import { renderGlass } from "./templates/glass";
import { renderDeveloper } from "./templates/developer";
import { renderCreative } from "./templates/creative";

export const TEMPLATES: TemplateMeta[] = [
  {
    slug: "minimal",
    name: "Minimal",
    tagline: "Quiet typography, room to breathe",
    description: "Editorial layout with serif headings and a single column. For writers, designers, and people who let work speak.",
    defaultAccent: "#0a0a0a",
    fontPairs: [{ id: "default", label: "Instrument Serif × Inter" }],
    render: renderMinimal,
  },
  {
    slug: "cyberpunk",
    name: "Cyberpunk",
    tagline: "Glitch, scanlines, neon overload",
    description: "Heavy mono type with glitch effects, scanline overlays, and terminal-style nav. For devs who like it loud.",
    defaultAccent: "#00ffa3",
    fontPairs: [{ id: "default", label: "Space Grotesk × JetBrains Mono" }],
    render: renderCyberpunk,
  },
  {
    slug: "glass",
    name: "Glassmorphism",
    tagline: "Frosted panels over moving color",
    description: "Translucent cards floating on an animated gradient. Soft, modern, and great for designers.",
    defaultAccent: "#a78bfa",
    fontPairs: [{ id: "default", label: "Space Grotesk × Inter" }],
    render: renderGlass,
  },
  {
    slug: "developer",
    name: "Developer",
    tagline: "Lives inside an IDE",
    description: "VS-Code-style chrome with a sidebar file tree and syntax-highlighted hero. For engineers who love their tools.",
    defaultAccent: "#7ee787",
    fontPairs: [{ id: "default", label: "JetBrains Mono × Inter" }],
    render: renderDeveloper,
  },
  {
    slug: "creative",
    name: "Creative",
    tagline: "Editorial, oversized, unapologetic",
    description: "Bold display type, asymmetric work grid, color tiles. For creative directors and studios.",
    defaultAccent: "#ff5a36",
    fontPairs: [{ id: "default", label: "Instrument Serif × Inter" }],
    render: renderCreative,
  },
];

export function getTemplate(slug: string): TemplateMeta | undefined {
  return TEMPLATES.find(t => t.slug === slug);
}

export function renderTemplate(data: PortfolioData): RenderedTemplate {
  const t = getTemplate(data.templateSlug) ?? TEMPLATES[0];
  return t.render(data);
}

export function renderPreviewSrcDoc(data: PortfolioData): string {
  const { html, css, js } = renderTemplate(data);
  // Inline css + js so the iframe is self-contained without extra requests
  return html
    .replace('<link rel="stylesheet" href="style.css" />', `<style>${css}</style>`)
    .replace('<script src="script.js"></script>', `<script>${js}</script>`);
}
