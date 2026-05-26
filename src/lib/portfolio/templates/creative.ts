import type { PortfolioData, RenderedTemplate } from "../types";
import { esc, assetRef, buildSocialIcons, wrapDocument } from "../render-helpers";

export function renderCreative(data: PortfolioData): RenderedTemplate {
  const { profile, skills, projects, experience, customize } = data;
  const v = customize.visibility;
  const socials = buildSocialIcons(data.socials);
  const avatar = assetRef(profile.avatarDataUrl, "avatar.png");
  const accent = customize.accent;

  const body = `
<header class="nav">
  <span class="mark">★ ${esc(profile.name.split(" ")[0] || "Hello")}</span>
  <span class="year">${new Date().getFullYear()}</span>
</header>

<main class="wrap">
  <section class="hero">
    <p class="kicker">Portfolio · ${esc(profile.location || "Everywhere")}</p>
    <h1>
      <span class="word">${esc(profile.name)}</span>
      <span class="word italic">is a</span>
      <span class="word accent">${esc(profile.headline)}</span>
    </h1>
    <div class="hero-bottom">
      ${avatar ? `<img class="avatar" src="${esc(avatar)}" alt="${esc(profile.name)}"/>` : `<div class="blob"></div>`}
      ${profile.about ? `<p class="lead">${esc(profile.about)}</p>` : ""}
    </div>
  </section>

  ${v.projects && projects.length ? `
  <section class="block">
    <div class="block-head"><h2>Selected Work</h2><span>${projects.length} projects</span></div>
    <div class="works">
      ${projects.map((p, i) => {
        const img = assetRef(p.imageDataUrl, `project-${i + 1}.png`);
        const colors = ["#fff3a0", "#ffb3d9", "#a0e8ff", "#c4ff8f", "#ffb380"];
        const bg = colors[i % colors.length];
        return `<a class="work" ${p.link ? `href="${esc(p.link)}" target="_blank" rel="noopener"` : ""} style="--tile:${bg}">
          <div class="work-num">${String(i + 1).padStart(2, "0")}</div>
          <div class="work-img">${img ? `<img src="${esc(img)}" alt="${esc(p.title)}"/>` : ""}</div>
          <div class="work-info">
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.description)}</p>
          </div>
        </a>`;
      }).join("")}
    </div>
  </section>` : ""}

  ${v.skills && skills.length ? `
  <section class="block">
    <div class="marquee"><div class="track">
      ${[...skills, ...skills].map(s => `<span>${esc(s)}</span><i>✦</i>`).join("")}
    </div></div>
  </section>` : ""}

  ${v.experience && experience.length ? `
  <section class="block">
    <div class="block-head"><h2>Journey</h2></div>
    <ul class="journey">
      ${experience.map(e => `<li>
        <div class="j-year">${esc(e.start)}</div>
        <div class="j-body"><h3>${esc(e.role)}, ${esc(e.company)}</h3><p>${esc(e.description)}</p></div>
      </li>`).join("")}
    </ul>
  </section>` : ""}

  ${v.contact ? `
  <section class="contact">
    <p class="kicker">Get in touch</p>
    <h2>Let's make something <em>memorable</em>.</h2>
    <div class="socials">
      ${socials.map(s => `<a href="${esc(s.href)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("")}
    </div>
  </section>` : ""}

  <footer class="foot">
    <p class="copy">© ${new Date().getFullYear()} ${esc(profile.name)}<br/>Built with NexFolio</p>
  </footer>
</main>`;

  const css = `:root{--accent:${accent};--bg:#f6f2ea;--ink:#0a0a0a;--muted:#5a5a52;--line:#1a1a1a}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--ink);font-family:'Inter',sans-serif;font-size:16px}
a{color:inherit;text-decoration:none}
.nav{display:flex;justify-content:space-between;padding:24px 40px;font-size:14px;letter-spacing:.04em;border-bottom:1px solid var(--line)}
.mark{font-weight:600}
.year{color:var(--muted)}
.wrap{padding:0 40px}
.hero{padding:80px 0 100px;border-bottom:1px solid var(--line)}
.kicker{font-size:13px;text-transform:uppercase;letter-spacing:.2em;margin:0 0 32px;color:var(--muted)}
.hero h1{font-family:'Instrument Serif',serif;font-weight:400;font-size:clamp(56px,11vw,176px);line-height:.92;letter-spacing:-.04em;margin:0;text-transform:uppercase}
.hero h1 .word{display:block}
.hero h1 .italic{font-style:italic;color:var(--muted);font-size:.5em;text-transform:none;margin-left:.4em;letter-spacing:0}
.hero h1 .accent{color:var(--accent);font-style:italic;text-transform:none;font-size:.7em;margin-left:.2em;letter-spacing:-.02em}
.hero-bottom{margin-top:48px;display:grid;grid-template-columns:200px 1fr;gap:48px;align-items:end}
.avatar,.blob{width:200px;height:200px;border-radius:12px;object-fit:cover;background:var(--accent)}
.blob{border-radius:50% 30% 50% 30%/30% 50% 30% 50%}
.lead{font-family:'Instrument Serif',serif;font-size:28px;line-height:1.3;margin:0;max-width:30ch}
.block{padding:80px 0;border-bottom:1px solid var(--line)}
.block-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:48px}
.block-head h2{font-family:'Instrument Serif',serif;font-weight:400;font-style:italic;font-size:48px;margin:0;letter-spacing:-.02em}
.block-head span{font-size:13px;color:var(--muted);letter-spacing:.1em;text-transform:uppercase}
.works{display:grid;gap:24px}
.work{display:grid;grid-template-columns:80px 1fr 1fr;gap:32px;padding:32px;background:var(--tile);border:1px solid var(--line);border-radius:16px;transition:transform .3s ease;align-items:center}
.work:hover{transform:translate(-4px,-4px);box-shadow:8px 8px 0 var(--ink)}
.work-num{font-family:'Instrument Serif',serif;font-size:64px;font-style:italic;line-height:1}
.work-img{aspect-ratio:4/3;background:rgba(0,0,0,.06);border-radius:8px;overflow:hidden;border:1px solid var(--line)}
.work-img img{width:100%;height:100%;object-fit:cover}
.work-info h3{margin:0 0 8px;font-size:24px;font-weight:600}
.work-info p{margin:0;color:var(--muted);font-size:15px;line-height:1.5}
.marquee{overflow:hidden;padding:24px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin:-1px 0}
.track{display:flex;gap:32px;white-space:nowrap;font-family:'Instrument Serif',serif;font-size:48px;font-style:italic;animation:scroll 30s linear infinite;align-items:center}
.track span{color:var(--ink)}
.track i{color:var(--accent);font-size:24px;font-style:normal}
@keyframes scroll{to{transform:translateX(-50%)}}
.journey{list-style:none;padding:0;margin:0;display:grid;gap:32px}
.journey li{display:grid;grid-template-columns:120px 1fr;gap:32px;padding-bottom:32px;border-bottom:1px dashed var(--line)}
.j-year{font-family:'Instrument Serif',serif;font-size:48px;font-style:italic;color:var(--accent);line-height:1}
.j-body h3{margin:0 0 8px;font-size:20px}
.j-body p{margin:0;color:var(--muted)}
.contact{padding:120px 0;text-align:left}
.contact h2{font-family:'Instrument Serif',serif;font-size:clamp(48px,8vw,96px);font-weight:400;margin:0;letter-spacing:-.03em;line-height:1}
.contact em{color:var(--accent)}
.contact .socials{margin-top:48px;display:flex;flex-wrap:wrap;gap:24px}
.contact .socials a{font-size:20px;border-bottom:1px solid var(--ink);padding-bottom:4px}
.contact .socials a:hover{color:var(--accent);border-color:var(--accent)}
.foot{padding:32px 0;font-size:13px;color:var(--muted);border-top:1px solid var(--line);text-align:center}
${customize.animations ? `.hero h1 .word{animation:rise .8s ease-out both}.hero h1 .word:nth-child(2){animation-delay:.1s}.hero h1 .word:nth-child(3){animation-delay:.2s}@keyframes rise{from{opacity:0;transform:translateY(40px)}}` : ""}
@media(max-width:780px){.wrap,.nav{padding-left:20px;padding-right:20px}.hero-bottom{grid-template-columns:1fr;gap:24px}.work{grid-template-columns:1fr;gap:16px}.journey li{grid-template-columns:1fr;gap:8px}}`;

  const js = `// Creative template — no JS needed.\n`;

  return { html: wrapDocument(`${profile.name} — ${profile.headline}`, "", body), css, js };
}
