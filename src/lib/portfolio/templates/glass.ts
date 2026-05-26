import type { PortfolioData, RenderedTemplate } from "../types";
import { esc, assetRef, buildSocialIcons, wrapDocument } from "../render-helpers";

export function renderGlass(data: PortfolioData): RenderedTemplate {
  const { profile, skills, projects, experience, education, customize } = data;
  const v = customize.visibility;
  const socials = buildSocialIcons(data.socials);
  const avatar = assetRef(profile.avatarDataUrl, "avatar.png");
  const accent = customize.accent;

  const body = `
${customize.effects ? `<div class="orbs"><span></span><span></span><span></span></div>` : ""}
<main class="wrap">
  <section class="panel hero">
    ${avatar ? `<img class="avatar" src="${esc(avatar)}" alt="${esc(profile.name)}" />` : `<div class="avatar ph">${esc(profile.name.charAt(0))}</div>`}
    <h1>${esc(profile.name)}</h1>
    <p class="role">${esc(profile.headline)}</p>
    ${profile.location ? `<p class="loc">📍 ${esc(profile.location)}</p>` : ""}
    <div class="socials">
      ${socials.map(s => `<a href="${esc(s.href)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${s.svg}</a>`).join("")}
    </div>
  </section>

  ${v.about && profile.about ? `<section class="panel"><h2>About</h2><p>${esc(profile.about)}</p></section>` : ""}

  ${v.skills && skills.length ? `<section class="panel"><h2>Skills</h2><div class="chips">${skills.map(s => `<span>${esc(s)}</span>`).join("")}</div></section>` : ""}

  ${v.projects && projects.length ? `
  <section class="panel">
    <h2>Projects</h2>
    <div class="grid">
      ${projects.map((p, i) => {
        const img = assetRef(p.imageDataUrl, `project-${i + 1}.png`);
        return `<article class="proj">
          ${img ? `<img src="${esc(img)}" alt="${esc(p.title)}"/>` : `<div class="proj-ph"></div>`}
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          ${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">Visit →</a>` : ""}
        </article>`;
      }).join("")}
    </div>
  </section>` : ""}

  ${v.experience && experience.length ? `<section class="panel"><h2>Experience</h2>
    <ul class="tl">${experience.map(e => `<li><b>${esc(e.role)}</b><span>${esc(e.company)} · ${esc(e.start)}–${esc(e.end || "Present")}</span><p>${esc(e.description)}</p></li>`).join("")}</ul></section>` : ""}

  ${v.education && education.length ? `<section class="panel"><h2>Education</h2>
    <ul class="tl">${education.map(e => `<li><b>${esc(e.degree)}</b><span>${esc(e.school)} · ${esc(e.start)}–${esc(e.end || "Present")}</span></li>`).join("")}</ul></section>` : ""}

  ${v.contact ? `<footer class="foot"><p>© ${new Date().getFullYear()} ${esc(profile.name)} — Built with NexFolio</p></footer>` : ""}
</main>`;

  const css = `:root{--accent:${accent};--fg:#f5f5ff;--muted:rgba(245,245,255,.65)}
*{box-sizing:border-box}
html,body{margin:0;color:var(--fg);font-family:'Inter',-apple-system,sans-serif;min-height:100vh;background:linear-gradient(120deg,#1a0b3d,#0b1a3d 40%,#2a0b3d);background-attachment:fixed;overflow-x:hidden}
a{color:var(--accent);text-decoration:none}
.orbs{position:fixed;inset:0;overflow:hidden;z-index:0;pointer-events:none}
.orbs span{position:absolute;width:480px;height:480px;border-radius:50%;filter:blur(80px);opacity:.55;animation:float 14s ease-in-out infinite}
.orbs span:nth-child(1){background:${accent};top:-120px;left:-120px}
.orbs span:nth-child(2){background:#ff3ea5;bottom:-160px;right:-120px;animation-delay:-4s}
.orbs span:nth-child(3){background:#3ec6ff;top:40%;left:40%;animation-delay:-8s;opacity:.4}
@keyframes float{50%{transform:translate(40px,-40px) scale(1.1)}}
.wrap{position:relative;z-index:1;max-width:980px;margin:0 auto;padding:64px 24px;display:grid;gap:20px}
.panel{background:rgba(255,255,255,.07);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid rgba(255,255,255,.14);border-radius:24px;padding:36px;box-shadow:0 20px 60px -20px rgba(0,0,0,.5)}
.hero{text-align:center;padding:56px 36px}
.avatar{width:104px;height:104px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,255,255,.25);margin:0 auto 20px;display:block}
.avatar.ph{display:grid;place-items:center;font-size:42px;background:linear-gradient(135deg,var(--accent),#ff3ea5);color:#fff;font-weight:700}
.hero h1{margin:0;font-family:'Space Grotesk',sans-serif;font-size:clamp(40px,6vw,64px);letter-spacing:-.02em}
.role{margin:8px 0 4px;color:var(--muted);font-size:18px}
.loc{margin:0;color:var(--muted);font-size:14px}
.socials{display:flex;justify-content:center;gap:14px;margin-top:24px;color:var(--muted)}
.socials a{color:var(--muted);transition:color .2s,transform .2s;display:inline-flex}
.socials a:hover{color:var(--fg);transform:translateY(-2px)}
.panel h2{margin:0 0 16px;font-family:'Space Grotesk',sans-serif;font-size:22px;letter-spacing:-.01em}
.panel p{margin:0;color:var(--muted);line-height:1.7}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips span{padding:6px 14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:999px;font-size:13px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.proj{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:18px;transition:transform .25s,border-color .25s}
.proj:hover{transform:translateY(-4px);border-color:rgba(255,255,255,.22)}
.proj img,.proj-ph{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:10px;margin-bottom:12px;background:linear-gradient(135deg,${accent}44,#ff3ea544)}
.proj h3{margin:0 0 6px;font-size:16px}
.proj p{font-size:13px;margin:0 0 10px}
.proj a{font-size:13px}
.tl{list-style:none;padding:0;margin:0;display:grid;gap:18px}
.tl li{padding-left:16px;border-left:2px solid var(--accent)}
.tl b{display:block;font-size:15px}
.tl span{display:block;color:var(--muted);font-size:13px;margin:2px 0 6px}
.tl p{font-size:14px}
.foot{text-align:center;color:var(--muted);font-size:13px;padding:24px}
${customize.animations ? `.panel{animation:fadeIn .8s ease-out both}.panel:nth-child(2){animation-delay:.1s}.panel:nth-child(3){animation-delay:.2s}.panel:nth-child(4){animation-delay:.3s}@keyframes fadeIn{from{opacity:0;transform:translateY(20px)}}` : ""}`;

  const js = `// Glass template — gentle parallax\nconst orbs=document.querySelectorAll('.orbs span');\nwindow.addEventListener('mousemove',e=>{const x=(e.clientX/window.innerWidth-.5)*20;const y=(e.clientY/window.innerHeight-.5)*20;orbs.forEach((o,i)=>{o.style.transform=\`translate(\${x*(i+1)*.4}px,\${y*(i+1)*.4}px)\`;});});\n`;

  return { html: wrapDocument(`${profile.name} — ${profile.headline}`, "", body), css, js };
}
