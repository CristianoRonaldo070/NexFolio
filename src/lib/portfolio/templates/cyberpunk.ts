import type { PortfolioData, RenderedTemplate } from "../types";
import { esc, assetRef, buildSocialIcons, wrapDocument } from "../render-helpers";

export function renderCyberpunk(data: PortfolioData): RenderedTemplate {
  const { profile, skills, projects, experience, customize } = data;
  const v = customize.visibility;
  const socials = buildSocialIcons(data.socials);
  const avatar = assetRef(profile.avatarDataUrl, "avatar.png");
  const accent = customize.accent;

  const body = `
<div class="scan"></div>
<div class="grid-bg"></div>

<header class="nav">
  <span class="logo">// ${esc(profile.name.split(" ")[0] || "user")}.sys</span>
  <span class="status"><i></i>ONLINE</span>
</header>

<main class="wrap">
  <section class="hero">
    ${avatar ? `<img class="avatar" src="${esc(avatar)}" alt="${esc(profile.name)}" />` : ""}
    <p class="kicker">> initializing identity_matrix...</p>
    <h1 class="name glitch" data-text="${esc(profile.name)}">${esc(profile.name)}</h1>
    <p class="headline">${esc(profile.headline)}</p>
    <div class="socials">
      ${socials.map(s => `<a href="${esc(s.href)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${s.svg}</a>`).join("")}
    </div>
  </section>

  ${v.about && profile.about ? `
  <section class="block">
    <h2><span class="brk">[</span>about<span class="brk">]</span></h2>
    <p>${esc(profile.about)}</p>
  </section>` : ""}

  ${v.skills && skills.length ? `
  <section class="block">
    <h2><span class="brk">[</span>stack<span class="brk">]</span></h2>
    <div class="chips">${skills.map(s => `<span>${esc(s)}</span>`).join("")}</div>
  </section>` : ""}

  ${v.projects && projects.length ? `
  <section class="block">
    <h2><span class="brk">[</span>projects<span class="brk">]</span></h2>
    <div class="cards">
      ${projects.map((p, i) => {
        const img = assetRef(p.imageDataUrl, `project-${i + 1}.png`);
        return `<a class="card" ${p.link ? `href="${esc(p.link)}" target="_blank" rel="noopener"` : ""}>
          ${img ? `<div class="thumb"><img src="${esc(img)}" alt="${esc(p.title)}"/></div>` : `<div class="thumb empty">${String(i + 1).padStart(2, "0")}</div>`}
          <div class="meta">
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.description)}</p>
            <span class="arrow">→ access</span>
          </div>
        </a>`;
      }).join("")}
    </div>
  </section>` : ""}

  ${v.experience && experience.length ? `
  <section class="block">
    <h2><span class="brk">[</span>log<span class="brk">]</span></h2>
    <ul class="logs">
      ${experience.map(e => `<li>
        <span class="ts">${esc(e.start)}/${esc(e.end || "now")}</span>
        <div>
          <strong>${esc(e.role)}</strong> @ ${esc(e.company)}
          <p>${esc(e.description)}</p>
        </div>
      </li>`).join("")}
    </ul>
  </section>` : ""}

  ${v.contact ? `
  <footer class="foot">
    <p>SYSTEM.YEAR: ${new Date().getFullYear()} // AUTHOR: ${esc(profile.name)} // POWERED_BY: NexFolio</p>
  </footer>` : ""}
</main>`;

  const css = `:root{
  --accent:${accent};
  --bg:#08060d;
  --fg:#e8e6f0;
  --muted:#7a7595;
  --line:#1d1830;
  --mag:#ff2bd6;
}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--fg);font-family:'JetBrains Mono',ui-monospace,monospace;overflow-x:hidden}
a{color:var(--accent);text-decoration:none}
.grid-bg{position:fixed;inset:0;background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:48px 48px;mask-image:radial-gradient(ellipse at center,#000 30%,transparent 80%);pointer-events:none;z-index:0;opacity:.5}
${customize.effects ? `.scan{position:fixed;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.02) 0 2px,transparent 2px 4px);pointer-events:none;z-index:1;mix-blend-mode:overlay}` : `.scan{display:none}`}
.nav{position:relative;z-index:2;display:flex;justify-content:space-between;align-items:center;padding:20px 32px;border-bottom:1px solid var(--line);font-size:12px;text-transform:uppercase;letter-spacing:.18em}
.logo{color:var(--accent)}
.status{display:flex;align-items:center;gap:8px;color:var(--muted)}
.status i{width:8px;height:8px;border-radius:50%;background:var(--accent);box-shadow:0 0 12px var(--accent);animation:pulse 1.6s infinite}
@keyframes pulse{50%{opacity:.4}}
.wrap{position:relative;z-index:2;max-width:1100px;margin:0 auto;padding:64px 32px}
.hero{padding:48px 0 64px;border-bottom:1px dashed var(--line)}
.avatar{width:96px;height:96px;border-radius:8px;border:1px solid var(--accent);object-fit:cover;margin-bottom:24px;filter:saturate(1.2) contrast(1.1)}
.kicker{font-size:13px;color:var(--accent);margin:0 0 12px;letter-spacing:.05em}
.name{font-family:'Space Grotesk',sans-serif;font-size:clamp(52px,8vw,104px);font-weight:700;letter-spacing:-.03em;margin:0;line-height:.95;text-transform:uppercase;color:var(--fg);text-shadow:0 0 24px var(--accent)}
${customize.animations ? `.glitch{position:relative}
.glitch::before,.glitch::after{content:attr(data-text);position:absolute;inset:0;mix-blend-mode:screen;pointer-events:none}
.glitch::before{color:var(--mag);transform:translate(2px,0);clip-path:polygon(0 0,100% 0,100% 45%,0 45%);animation:gl1 3s infinite linear alternate}
.glitch::after{color:var(--accent);transform:translate(-2px,0);clip-path:polygon(0 55%,100% 55%,100% 100%,0 100%);animation:gl2 2.6s infinite linear alternate}
@keyframes gl1{0%,100%{transform:translate(2px,0)}50%{transform:translate(-1px,1px)}}
@keyframes gl2{0%,100%{transform:translate(-2px,0)}50%{transform:translate(2px,-1px)}}` : ".glitch::before,.glitch::after{display:none}"}
.headline{margin:24px 0 0;color:var(--muted);font-size:16px;max-width:60ch}
.socials{display:flex;gap:16px;margin-top:32px;color:var(--muted)}
.socials a{color:var(--muted);transition:color .2s,text-shadow .2s}
.socials a:hover{color:var(--accent);text-shadow:0 0 10px var(--accent)}
.block{padding:56px 0;border-bottom:1px dashed var(--line)}
.block h2{font-family:'Space Grotesk',sans-serif;font-size:14px;margin:0 0 24px;text-transform:uppercase;letter-spacing:.25em;color:var(--accent)}
.brk{color:var(--mag)}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips span{font-size:12px;padding:6px 12px;border:1px solid var(--line);background:rgba(255,255,255,.02);color:var(--fg)}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
.card{display:block;border:1px solid var(--line);background:rgba(255,255,255,.02);padding:0;transition:border-color .2s,transform .2s;color:var(--fg)}
.card:hover{border-color:var(--accent);transform:translateY(-2px)}
.card .thumb{aspect-ratio:16/10;background:linear-gradient(135deg,${accent}22,${"#ff2bd622"});display:grid;place-items:center;font-size:48px;font-weight:700;color:var(--accent);border-bottom:1px solid var(--line);overflow:hidden}
.card .thumb img{width:100%;height:100%;object-fit:cover}
.card .meta{padding:18px}
.card h3{margin:0 0 6px;font-size:16px;font-family:'Space Grotesk',sans-serif;text-transform:uppercase;letter-spacing:.04em}
.card p{margin:0 0 12px;color:var(--muted);font-size:13px;line-height:1.5}
.arrow{font-size:12px;color:var(--accent);letter-spacing:.1em}
.logs{list-style:none;padding:0;margin:0;display:grid;gap:18px}
.logs li{display:grid;grid-template-columns:160px 1fr;gap:24px;padding:14px;border-left:2px solid var(--accent);background:rgba(255,255,255,.02)}
.logs .ts{color:var(--accent);font-size:12px}
.logs strong{color:var(--fg);font-size:14px}
.logs p{margin:6px 0 0;color:var(--muted);font-size:13px;line-height:1.5}
.foot{padding:48px 0;text-align:center;color:var(--muted);font-size:12px;letter-spacing:.15em;text-transform:uppercase}`;

  const js = `// Cyberpunk template
const status = document.querySelector('.status');
if (status) {
  let on = true;
  setInterval(() => { on = !on; status.style.opacity = on ? '1' : '.5'; }, 1400);
}
`;

  return {
    html: wrapDocument(`${profile.name} // ${profile.headline}`, "", body),
    css,
    js,
  };
}
