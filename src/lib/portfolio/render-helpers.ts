import type { PortfolioData } from "./types";

export function esc(s: string | undefined | null): string {
  if (!s) return "";
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function asset(url: string | undefined, fallback = ""): string {
  return url && url.trim() ? url : fallback;
}

/**
 * If `dataUrl` looks like a data: URL, return the asset path it will live at
 * inside the exported ZIP. Otherwise return the original (or empty) string.
 * The ZIP exporter walks the data to extract those assets to /assets/.
 */
export function assetRef(dataUrl: string | undefined, name: string): string {
  if (!dataUrl) return "";
  if (dataUrl.startsWith("data:")) return `assets/${name}`;
  return dataUrl;
}

export interface SocialIcon {
  key: string;
  label: string;
  href: string;
  svg: string;
}

const icons = {
  github: '<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.32-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.95.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56 4.56-1.52 7.85-5.83 7.85-10.91C23.5 5.65 18.35.5 12 .5z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5v-9h3v9zM6.5 8.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4zM19 19h-3v-4.7c0-1.1-.02-2.5-1.5-2.5s-1.7 1.2-1.7 2.4V19h-3v-9h2.9v1.2h.04c.4-.7 1.4-1.5 2.9-1.5 3.1 0 3.7 2 3.7 4.6V19z"/></svg>',
  twitter: '<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M18.244 2H21l-6.52 7.45L22 22h-6.84l-4.79-6.27L4.8 22H2l7-7.98L1.7 2h6.96l4.34 5.74L18.244 2zm-2.4 18h1.86L7.27 4H5.3l10.544 16z"/></svg>',
  website: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
};

export function buildSocialIcons(s: PortfolioData["socials"]): SocialIcon[] {
  const list: SocialIcon[] = [];
  if (s.github) list.push({ key: "github", label: "GitHub", href: s.github, svg: icons.github });
  if (s.linkedin) list.push({ key: "linkedin", label: "LinkedIn", href: s.linkedin, svg: icons.linkedin });
  if (s.twitter) list.push({ key: "twitter", label: "Twitter", href: s.twitter, svg: icons.twitter });
  if (s.website) list.push({ key: "website", label: "Website", href: s.website, svg: icons.website });
  if (s.email) list.push({ key: "email", label: "Email", href: `mailto:${s.email}`, svg: icons.email });
  return list;
}

export function wrapDocument(title: string, head: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${esc(title)}</title>
${head}
<link rel="stylesheet" href="style.css" />
</head>
<body>
${body}
<script src="script.js"></script>
</body>
</html>`;
}
