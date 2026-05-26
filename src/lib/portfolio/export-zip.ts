import JSZip from "jszip";
import { saveAs } from "file-saver";
import type { PortfolioData } from "./types";
import { renderTemplate, getTemplate } from "./registry";

function dataUrlToBlob(dataUrl: string): { blob: Blob; ext: string } | null {
  const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
  if (!match) return null;
  const mime = match[1];
  const bin = atob(match[2]);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  const ext = mime.split("/")[1]?.split("+")[0] ?? "png";
  return { blob: new Blob([arr], { type: mime }), ext };
}

export async function downloadPortfolioZip(data: PortfolioData) {
  const tpl = getTemplate(data.templateSlug);
  let { html, css, js } = renderTemplate(data);

  const zip = new JSZip();
  const assets = zip.folder("assets");

  // Avatar
  if (data.profile.avatarDataUrl?.startsWith("data:")) {
    const a = dataUrlToBlob(data.profile.avatarDataUrl);
    if (a && assets) {
      const filename = `avatar.${a.ext === "jpeg" ? "jpg" : a.ext}`;
      assets.file(filename, a.blob);
      // referenced as assets/avatar.png in templates — normalize:
      if (filename !== "avatar.png") {
        html = html.replaceAll("assets/avatar.png", `assets/${filename}`);
      }
    }
  }

  // Project images
  data.projects.forEach((p, i) => {
    if (p.imageDataUrl?.startsWith("data:")) {
      const a = dataUrlToBlob(p.imageDataUrl);
      if (a && assets) {
        const base = `project-${i + 1}`;
        const filename = `${base}.${a.ext === "jpeg" ? "jpg" : a.ext}`;
        assets.file(filename, a.blob);
        if (filename !== `${base}.png`) {
          html = html.replaceAll(`assets/${base}.png`, `assets/${filename}`);
        }
      }
    }
  });

  zip.file("index.html", html);
  zip.file("style.css", css);
  zip.file("script.js", js);
  zip.file(
    "README.md",
    `# ${data.profile.name} — Portfolio

Generated with **NexFolio** using the *${tpl?.name ?? data.templateSlug}* template.

## Run locally
Just open \`index.html\` in your browser. No build step required.

## Deploy
Drop the folder into Netlify, Vercel, GitHub Pages, or any static host.

## Customize
- Edit content directly in \`index.html\`
- Tweak styling in \`style.css\`
- The accent color variable lives at the top of \`style.css\`
`
  );

  const blob = await zip.generateAsync({ type: "blob" });
  const safe = data.profile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "portfolio";
  saveAs(blob, `${safe}-portfolio.zip`);
}
