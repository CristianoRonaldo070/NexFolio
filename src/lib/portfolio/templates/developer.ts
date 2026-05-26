import type { PortfolioData, RenderedTemplate } from "../types";
import { esc, assetRef, buildSocialIcons, wrapDocument } from "../render-helpers";

export function renderDeveloper(data: PortfolioData): RenderedTemplate {
  const { profile, skills, projects, experience, education, customize } = data;
  const v = customize.visibility;
  const socials = buildSocialIcons(data.socials);
  const avatar = assetRef(profile.avatarDataUrl, "avatar.png");
  const accent = customize.accent;
  const username = (profile.name || "user").toLowerCase().replace(/\s+/g, "");

  const body = `
<div class="ide">
  <header class="titlebar">
    <div class="dots"><i></i><i></i><i></i></div>
    <span class="path">~/${esc(username)}/portfolio.tsx</span>
    <span class="branch">main</span>
  </header>

  <div class="body">
    <aside class="sidebar">
      <div class="folder">▸ src</div>
      <a class="file active" href="#about">  portfolio.tsx</a>
      <a class="file" href="#projects">  projects.json</a>
      <a class="file" href="#experience">  experience.md</a>
      <a class="file" href="#skills">  stack.yaml</a>
      <a class="file" href="#contact">  README.md</a>
    </aside>

    <main class="editor">
      <section class="hero" id="about">
        <div class="lineno">1</div>
        <div class="line"><span class="kw">const</span> <span class="var">developer</span> <span class="op">=</span> {</div>
        <div class="lineno">2</div>
        <div class="line indent"><span class="prop">name</span>: <span class="str">"${esc(profile.name)}"</span>,</div>
        <div class="lineno">3</div>
        <div class="line indent"><span class="prop">role</span>: <span class="str">"${esc(profile.headline)}"</span>,</div>
        ${profile.location ? `<div class="lineno">4</div><div class="line indent"><span class="prop">location</span>: <span class="str">"${esc(profile.location)}"</span>,</div>` : ""}
        <div class="lineno">+</div>
        <div class="line">};</div>

        ${avatar ? `<img class="avatar" src="${esc(avatar)}" alt="${esc(profile.name)}"/>` : ""}
      </section>

      ${v.about && profile.about ? `
      <section class="block">
        <h2><span class="hash">##</span> about</h2>
        <p class="md">${esc(profile.about)}</p>
      </section>` : ""}

      ${v.skills && skills.length ? `
      <section class="block" id="skills">
        <h2><span class="hash">##</span> stack</h2>
        <pre class="code"><span class="kw">export</span> <span class="kw">const</span> <span class="var">stack</span> <span class="op">=</span> [
${skills.map(s => `  <span class="str">"${esc(s)}"</span>,`).join("\n")}
];</pre>
      </section>` : ""}

      ${v.projects && projects.length ? `
      <section class="block" id="projects">
        <h2><span class="hash">##</span> projects</h2>
        <div class="repos">
          ${projects.map(p => `<a class="repo" ${p.link ? `href="${esc(p.link)}" target="_blank" rel="noopener"` : ""}>
            <div class="repo-head"><span class="ic"> </span>${esc(p.title)}</div>
            <p>${esc(p.description)}</p>
            <div class="repo-meta">★ open-source · ${esc(p.link ? "live" : "wip")}</div>
          </a>`).join("")}
        </div>
      </section>` : ""}

      ${v.experience && experience.length ? `
      <section class="block" id="experience">
        <h2><span class="hash">##</span> experience</h2>
        <div class="exp">
          ${experience.map(e => `<div class="row">
            <div class="dur">${esc(e.start)} → ${esc(e.end || "now")}</div>
            <div>
              <div class="title"><b>${esc(e.role)}</b> <span class="at">at ${esc(e.company)}</span></div>
              <p>${esc(e.description)}</p>
            </div>
          </div>`).join("")}
        </div>
      </section>` : ""}

      ${v.education && education.length ? `
      <section class="block">
        <h2><span class="hash">##</span> education</h2>
        ${education.map(e => `<div class="row"><div class="dur">${esc(e.start)} → ${esc(e.end || "now")}</div><div><b>${esc(e.degree)}</b><p>${esc(e.school)}</p></div></div>`).join("")}
      </section>` : ""}

      ${v.contact ? `
      <section class="block" id="contact">
        <h2><span class="hash">##</span> contact</h2>
        <p class="md">Find me here:</p>
        <div class="socials">
          ${socials.map(s => `<a href="${esc(s.href)}" target="_blank" rel="noopener">${s.svg}<span>${esc(s.label)}</span></a>`).join("")}
        </div>
      </section>` : ""}

      <footer class="status">
        <span><i></i> ready</span>
        <span>UTF-8</span>
        <span>TypeScript</span>
        <p>/* © ${new Date().getFullYear()} ${esc(profile.name)} · Built with NexFolio */</p>
      </footer>
    </main>
  </div>
</div>`;

  const css = `:root{
  --accent:${accent};--bg:#0d1117;--panel:#161b22;--line:#21262d;
  --fg:#c9d1d9;--muted:#8b949e;--kw:#ff7b72;--str:#a5d6ff;--prop:#7ee787;--var:#d2a8ff;
}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--fg);font-family:'JetBrains Mono',ui-monospace,monospace;font-size:14px;line-height:1.6}
a{color:var(--accent);text-decoration:none}
.ide{min-height:100vh;display:flex;flex-direction:column}
.titlebar{display:flex;align-items:center;gap:16px;padding:10px 16px;background:#010409;border-bottom:1px solid var(--line);font-size:12px;color:var(--muted)}
.dots{display:flex;gap:6px}.dots i{width:12px;height:12px;border-radius:50%;background:#3a3a3a}
.dots i:nth-child(1){background:#ff5f56}.dots i:nth-child(2){background:#ffbd2e}.dots i:nth-child(3){background:#27c93f}
.path{flex:1;text-align:center}
.branch{color:var(--accent)}
.body{display:grid;grid-template-columns:240px 1fr;flex:1;min-height:0}
.sidebar{background:var(--panel);border-right:1px solid var(--line);padding:18px 8px;font-size:13px}
.folder{color:var(--muted);padding:4px 10px}
.file{display:block;padding:6px 12px;color:var(--fg);border-radius:6px;white-space:pre}
.file:hover{background:#21262d}
.file.active{background:#21262d;color:var(--accent)}
.editor{padding:32px 40px;overflow-y:auto;max-width:980px}
.hero{position:relative;padding:24px 0 40px;border-bottom:1px solid var(--line)}
.hero .lineno,.hero .line{display:inline-block;vertical-align:top}
.hero .lineno{width:36px;color:#484f58;text-align:right;padding-right:14px;user-select:none;font-size:12px}
.hero .line{font-size:16px}
.hero .line.indent{padding-left:0}
.kw{color:var(--kw)}.var{color:var(--var)}.prop{color:var(--prop)}.str{color:var(--str)}.op{color:var(--fg)}
.hero .avatar{position:absolute;right:0;top:0;width:96px;height:96px;border-radius:8px;object-fit:cover;border:1px solid var(--line)}
.block{padding:40px 0;border-bottom:1px solid var(--line)}
.block h2{margin:0 0 16px;font-size:18px;color:var(--fg)}
.hash{color:var(--accent);margin-right:8px}
.md{color:var(--muted);max-width:70ch;font-family:'Inter',sans-serif;font-size:15px}
.code{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:18px;overflow:auto;font-size:13px;line-height:1.7;margin:0}
.repos{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px}
.repo{display:block;background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:16px;color:var(--fg);transition:border-color .2s}
.repo:hover{border-color:var(--accent)}
.repo-head{color:var(--accent);font-weight:600;margin-bottom:6px;font-size:14px}
.repo p{margin:0 0 10px;color:var(--muted);font-size:13px;font-family:'Inter',sans-serif;line-height:1.5}
.repo-meta{font-size:11px;color:var(--muted)}
.exp .row,.block .row{display:grid;grid-template-columns:160px 1fr;gap:20px;padding:14px 0;border-bottom:1px dashed var(--line)}
.exp .row:last-child{border-bottom:none}
.dur{color:var(--accent);font-size:12px}
.title b{color:var(--fg)}.at{color:var(--muted);font-weight:400}
.row p{margin:6px 0 0;color:var(--muted);font-family:'Inter',sans-serif;font-size:14px}
.socials{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
.socials a{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;background:var(--panel);border:1px solid var(--line);border-radius:8px;font-size:13px;color:var(--fg)}
.socials a:hover{border-color:var(--accent);color:var(--accent)}
.status{display:flex;gap:24px;padding:18px 0;color:var(--muted);font-size:12px;margin-top:24px}
.status i{display:inline-block;width:8px;height:8px;background:var(--accent);border-radius:50%;margin-right:6px;box-shadow:0 0 8px var(--accent)}
${customize.animations ? `.block{animation:fade .5s ease-out both}@keyframes fade{from{opacity:0;transform:translateY(8px)}}` : ""}
@media(max-width:780px){.body{grid-template-columns:1fr}.sidebar{display:none}.editor{padding:20px}.hero .avatar{position:static;margin-bottom:16px}.exp .row,.block .row{grid-template-columns:1fr;gap:4px}}`;

  const js = `// Developer template
document.querySelectorAll('.file').forEach(a=>{a.addEventListener('click',()=>{document.querySelectorAll('.file').forEach(f=>f.classList.remove('active'));a.classList.add('active');});});
`;

  return { html: wrapDocument(`${profile.name} — dev portfolio`, "", body), css, js };
}
