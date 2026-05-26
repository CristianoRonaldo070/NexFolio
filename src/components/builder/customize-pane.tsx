import { usePortfolioStore } from "@/lib/portfolio/store";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { SectionKey } from "@/lib/portfolio/types";

const sections: { key: SectionKey; label: string }[] = [
  { key: "about", label: "About" },
  { key: "skills", label: "Skills" },
  { key: "projects", label: "Projects" },
  { key: "experience", label: "Experience" },
  { key: "education", label: "Education" },
  { key: "contact", label: "Contact / Footer" },
];

const PRESETS = ["#0a0a0a", "#00ffa3", "#a78bfa", "#7ee787", "#ff5a36", "#3ec6ff", "#ff3ea5", "#ffb800"];

export function CustomizePane() {
  const data = usePortfolioStore(s => s.data);
  const setCustomize = usePortfolioStore(s => s.setCustomize);
  const toggleSection = usePortfolioStore(s => s.toggleSection);
  const c = data.customize;

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-4 py-2.5">
        <p className="font-mono text-xs text-muted-foreground">customize</p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-6">

        <section>
          <Label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Accent color</Label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {PRESETS.map(hex => (
              <button
                key={hex}
                onClick={() => setCustomize({ accent: hex })}
                className={`h-7 w-7 rounded-md ring-1 ring-border transition-all ${c.accent.toLowerCase() === hex.toLowerCase() ? "ring-2 ring-accent scale-110" : "hover:scale-105"}`}
                style={{ background: hex }}
                aria-label={hex}
              />
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <input
              type="color"
              value={c.accent}
              onChange={e => setCustomize({ accent: e.target.value })}
              className="h-9 w-12 rounded border border-border bg-transparent cursor-pointer"
            />
            <input
              type="text"
              value={c.accent}
              onChange={e => setCustomize({ accent: e.target.value })}
              className="flex-1 rounded-md border border-input bg-background px-2.5 py-1.5 font-mono text-xs uppercase"
            />
          </div>
        </section>

        <section>
          <Label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Theme</Label>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["dark","light"] as const).map(m => (
              <button
                key={m}
                onClick={() => setCustomize({ mode: m })}
                className={`rounded-md border px-3 py-2 text-sm capitalize transition-colors ${c.mode === m ? "border-accent bg-accent/10 text-accent" : "border-border bg-surface text-muted-foreground hover:text-foreground"}`}
              >
                {m}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <Label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Effects</Label>
          <div className="flex items-center justify-between rounded-md border border-border bg-surface px-3 py-2">
            <span className="text-sm">Animations</span>
            <Switch checked={c.animations} onCheckedChange={(v) => setCustomize({ animations: v })} />
          </div>
          <div className="flex items-center justify-between rounded-md border border-border bg-surface px-3 py-2">
            <span className="text-sm">Decorative effects</span>
            <Switch checked={c.effects} onCheckedChange={(v) => setCustomize({ effects: v })} />
          </div>
        </section>

        <section>
          <Label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Section visibility</Label>
          <div className="mt-2 space-y-1.5">
            {sections.map(sec => (
              <div key={sec.key} className="flex items-center justify-between rounded-md border border-border bg-surface px-3 py-2">
                <span className="text-sm">{sec.label}</span>
                <Switch checked={c.visibility[sec.key]} onCheckedChange={() => toggleSection(sec.key)} />
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
