import type { PortfolioData, RenderedTemplate } from "../types";
import { esc, assetRef, buildSocialIcons, wrapDocument } from "../render-helpers";

export function renderMinimal(data: PortfolioData): RenderedTemplate {
  const { profile, skills, projects, experience, education, customize } = data;
  const v = customize.visibility;
  const socials = buildSocialIcons(data.socials);
  const accent = customize.accent;
  const isDark = customize.mode === "dark";
  const avatar = assetRef(profile.avatarDataUrl, "avatar.png");

  const body = `
<main class="wrap${customize.animations ? " anim" : ""}">
  <header class="hero">
    ${avatar ? `<img class="avatar" src="${esc(avatar)}" alt="${esc(profile.name)}" />` : ""}
    <h1 class="name">${esc(profile.name)}</h1>
    <p class="headline">${esc(profile.headline)}</p>
    ${profile.location ? `<p class="loc">${esc(profile.location)}</p>` : ""}
    <div class="socials">
      ${socials.map(s => `<a href="${esc(s.href)}" aria-label="${esc(s.label)}" target="_blank" rel="noopener">${s.svg}</a>`).join("")}
      ${profile.resumeUrl ? `<a class="resume" href="${esc(profile.resumeUrl)}" target="_blank" rel="noopener">Resume</a>` : ""}
    </div>
  </header>

  ${v.about && profile.about ? `
  <section class="block">
    <h2>About</h2>
    <p class="prose">${esc(profile.about)}</p>
  </section>` : ""}

  ${v.skills && skills.length ? `
  <section class="block">
    <h2>Skills</h2>
    <ul class="tags">${skills.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
  </section>` : ""}

  ${v.projects && projects.length ? `
  <section class="block">
    <h2>Selected Work</h2>
    <div class="projects">
      ${projects.map((p, i) => {
        const img = assetRef(p.imageDataUrl, `project-${i + 1}.png`);
        return `<article class="project">
          ${img ? `<div class="thumb"><img src="${esc(img)}" alt="${esc(p.title)}" /></div>` : ""}
          <div class="meta">
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.description)}</p>
            ${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">View →</a>` : ""}
          </div>
        </article>`;
      }).join("")}
    </div>
  </section>` : ""}

  ${v.experience && experience.length ? `
  <section class="block">
    <h2>Experience</h2>
    <ol class="timeline">
      ${experience.map(e => `<li>
        <div class="when">${esc(e.start)} — ${esc(e.end || "Present")}</div>
        <div class="what">
          <h3>${esc(e.role)} · <span>${esc(e.company)}</span></h3>
          <p>${esc(e.description)}</p>
        </div>
      </li>`).join("")}
    </ol>
  </section>` : ""}

  ${v.education && education.length ? `
  <section class="block">
    <h2>Education</h2>
    <ol class="timeline">
      ${education.map(e => `<li>
        <div class="when">${esc(e.start)} — ${esc(e.end || "Present")}</div>
        <div class="what">
          <h3>${esc(e.degree)}</h3>
          <p>${esc(e.school)}</p>
        </div>
      </li>`).join("")}
    </ol>
  </section>` : ""}

  ${v.contact ? `
  <footer class="foot">
    <p>© ${new Date().getFullYear()} ${esc(profile.name)} — Built with NexFolio</p>
  </footer>` : ""}
</main>`;

  const css = `:root{
  --accent: ${accent};
  --bg: ${isDark ? "#0b0b0d" : "#fafaf7"};
  --fg: ${isDark ? "#ededed" : "#111111"};
  --muted: ${isDark ? "#8a8a8a" : "#666666"};
  --line: ${isDark ? "#1f1f22" : "#e5e5e0"};
}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--fg);font-family:'Inter',-apple-system,sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--accent);text-decoration:none}
a:hover{opacity:.75}
.wrap{max-width:720px;margin:0 auto;padding:96px 24px 64px}
.hero .avatar{width:80px;height:80px;border-radius:50%;object-fit:cover;margin-bottom:24px}
.hero .name{font-family:'Instrument Serif',Georgia,serif;font-size:clamp(48px,7vw,72px);font-weight:400;letter-spacing:-.02em;margin:0 0 8px;line-height:1.05}
.hero .headline{font-size:18px;color:var(--muted);margin:0 0 4px}
.hero .loc{font-size:14px;color:var(--muted);margin:0}
.hero .socials{display:flex;gap:16px;align-items:center;margin-top:24px;color:var(--muted)}
.hero .socials a{display:inline-flex;align-items:center;color:var(--muted);transition:color .2s}
.hero .socials a:hover{color:var(--accent)}
.hero .socials .resume{font-size:14px;border:1px solid var(--line);padding:6px 12px;border-radius:999px;color:var(--fg)}
.block{margin-top:64px;border-top:1px solid var(--line);padding-top:32px}
.block h2{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:24px;margin:0 0 20px;color:var(--muted);font-style:italic}
.prose{font-size:17px;line-height:1.65;max-width:60ch;margin:0}
.tags{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:8px}
.tags li{font-size:13px;padding:4px 10px;border:1px solid var(--line);border-radius:999px;color:var(--muted)}
.projects{display:grid;gap:32px}
.project{display:grid;grid-template-columns:1fr;gap:12px}
.project .thumb img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:8px;border:1px solid var(--line)}
.project h3{margin:0;font-size:18px;font-weight:600}
.project p{margin:6px 0;color:var(--muted);font-size:15px;line-height:1.5}
.timeline{list-style:none;padding:0;margin:0;display:grid;gap:24px}
.timeline li{display:grid;grid-template-columns:140px 1fr;gap:24px}
.timeline .when{color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums;padding-top:2px}
.timeline h3{margin:0;font-size:16px;font-weight:600}
.timeline h3 span{font-weight:400;color:var(--muted)}
.timeline p{margin:4px 0 0;color:var(--muted);font-size:14px;line-height:1.5}
.foot{margin-top:96px;padding-top:24px;border-top:1px solid var(--line);font-size:13px;color:var(--muted)}
.anim .hero,.anim .block{animation:fadeUp .7s ease-out both}
.anim .block:nth-of-type(2){animation-delay:.1s}
.anim .block:nth-of-type(3){animation-delay:.2s}
.anim .block:nth-of-type(4){animation-delay:.3s}
@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:560px){.timeline li{grid-template-columns:1fr;gap:4px}}`;

  const js = `// Minimal template — no JS needed.\nconsole.log("Portfolio loaded.");\n`;

  return {
    html: wrapDocument(`${profile.name} — ${profile.headline}`, "", body),
    css,
    js,
  };
}
