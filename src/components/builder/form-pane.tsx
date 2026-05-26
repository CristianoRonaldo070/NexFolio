import { useRef, useState, type KeyboardEvent, type ChangeEvent } from "react";
import { Plus, Trash2, Upload, X } from "lucide-react";
import { usePortfolioStore } from "@/lib/portfolio/store";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

function readImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <Label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{children}</Label>;
}

export function FormPane() {
  const data = usePortfolioStore(s => s.data);
  const s = usePortfolioStore();

  const onAvatar = async (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = await readImage(f);
    s.setProfile({ avatarDataUrl: url });
  };

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-4 py-2.5">
        <p className="font-mono text-xs text-muted-foreground">content</p>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <Accordion type="multiple" defaultValue={["profile", "projects"]} className="space-y-2">
          <AccordionItem value="profile" className="border border-border rounded-lg bg-surface px-4">
            <AccordionTrigger className="hover:no-underline">Profile</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-2 pb-4">
              <div>
                <SectionLabel>Name</SectionLabel>
                <Input value={data.profile.name} onChange={e => s.setProfile({ name: e.target.value })} />
              </div>
              <div>
                <SectionLabel>Headline / Role</SectionLabel>
                <Input value={data.profile.headline} onChange={e => s.setProfile({ headline: e.target.value })} />
              </div>
              <div>
                <SectionLabel>Location</SectionLabel>
                <Input value={data.profile.location ?? ""} onChange={e => s.setProfile({ location: e.target.value })} placeholder="City, Country"/>
              </div>
              <div>
                <SectionLabel>About</SectionLabel>
                <Textarea rows={4} value={data.profile.about} onChange={e => s.setProfile({ about: e.target.value })} />
              </div>
              <div>
                <SectionLabel>Profile image</SectionLabel>
                <div className="mt-2 flex items-center gap-3">
                  {data.profile.avatarDataUrl ? (
                    <div className="relative">
                      <img src={data.profile.avatarDataUrl} alt="" className="h-14 w-14 rounded-full object-cover border border-border" />
                      <button
                        onClick={() => s.setProfile({ avatarDataUrl: undefined })}
                        className="absolute -right-1 -top-1 rounded-full bg-destructive p-0.5 text-destructive-foreground"
                      ><X className="h-3 w-3"/></button>
                    </div>
                  ) : (
                    <div className="h-14 w-14 rounded-full bg-muted grid place-items-center text-muted-foreground text-xs">empty</div>
                  )}
                  <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs hover:bg-surface-elevated">
                    <Upload className="h-3.5 w-3.5"/> Upload
                    <input type="file" accept="image/*" className="hidden" onChange={onAvatar}/>
                  </label>
                </div>
              </div>
              <div>
                <SectionLabel>Resume URL</SectionLabel>
                <Input value={data.profile.resumeUrl ?? ""} onChange={e => s.setProfile({ resumeUrl: e.target.value })} placeholder="https://..."/>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="skills" className="border border-border rounded-lg bg-surface px-4">
            <AccordionTrigger className="hover:no-underline">Skills</AccordionTrigger>
            <AccordionContent className="pt-2 pb-4">
              <SkillsInput value={data.skills} onChange={s.setSkills}/>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="projects" className="border border-border rounded-lg bg-surface px-4">
            <AccordionTrigger className="hover:no-underline">Projects ({data.projects.length})</AccordionTrigger>
            <AccordionContent className="space-y-3 pt-2 pb-4">
              {data.projects.map((p) => (
                <div key={p.id} className="rounded-md border border-border bg-background p-3 space-y-2">
                  <div className="flex items-start gap-2">
                    <Input value={p.title} onChange={e => s.updateProject(p.id, { title: e.target.value })} placeholder="Project title" />
                    <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground hover:text-destructive" onClick={() => s.removeProject(p.id)}><Trash2 className="h-4 w-4"/></Button>
                  </div>
                  <Textarea rows={2} value={p.description} onChange={e => s.updateProject(p.id, { description: e.target.value })} placeholder="Short description" />
                  <Input value={p.link ?? ""} onChange={e => s.updateProject(p.id, { link: e.target.value })} placeholder="https://link.to/project"/>
                  <ProjectImage value={p.imageDataUrl} onChange={url => s.updateProject(p.id, { imageDataUrl: url })}/>
                </div>
              ))}
              <Button variant="outline" onClick={s.addProject} className="w-full"><Plus className="h-4 w-4 mr-1"/>Add project</Button>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="experience" className="border border-border rounded-lg bg-surface px-4">
            <AccordionTrigger className="hover:no-underline">Experience ({data.experience.length})</AccordionTrigger>
            <AccordionContent className="space-y-3 pt-2 pb-4">
              {data.experience.map(e => (
                <div key={e.id} className="rounded-md border border-border bg-background p-3 space-y-2">
                  <div className="flex items-start gap-2">
                    <Input value={e.role} onChange={ev => s.updateExperience(e.id, { role: ev.target.value })} placeholder="Role"/>
                    <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground hover:text-destructive" onClick={() => s.removeExperience(e.id)}><Trash2 className="h-4 w-4"/></Button>
                  </div>
                  <Input value={e.company} onChange={ev => s.updateExperience(e.id, { company: ev.target.value })} placeholder="Company"/>
                  <div className="grid grid-cols-2 gap-2">
                    <Input value={e.start} onChange={ev => s.updateExperience(e.id, { start: ev.target.value })} placeholder="Start"/>
                    <Input value={e.end ?? ""} onChange={ev => s.updateExperience(e.id, { end: ev.target.value })} placeholder="End / Present"/>
                  </div>
                  <Textarea rows={2} value={e.description} onChange={ev => s.updateExperience(e.id, { description: ev.target.value })} placeholder="What did you do?"/>
                </div>
              ))}
              <Button variant="outline" onClick={s.addExperience} className="w-full"><Plus className="h-4 w-4 mr-1"/>Add role</Button>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="education" className="border border-border rounded-lg bg-surface px-4">
            <AccordionTrigger className="hover:no-underline">Education ({data.education.length})</AccordionTrigger>
            <AccordionContent className="space-y-3 pt-2 pb-4">
              {data.education.map(e => (
                <div key={e.id} className="rounded-md border border-border bg-background p-3 space-y-2">
                  <div className="flex items-start gap-2">
                    <Input value={e.degree} onChange={ev => s.updateEducation(e.id, { degree: ev.target.value })} placeholder="Degree"/>
                    <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground hover:text-destructive" onClick={() => s.removeEducation(e.id)}><Trash2 className="h-4 w-4"/></Button>
                  </div>
                  <Input value={e.school} onChange={ev => s.updateEducation(e.id, { school: ev.target.value })} placeholder="School"/>
                  <div className="grid grid-cols-2 gap-2">
                    <Input value={e.start} onChange={ev => s.updateEducation(e.id, { start: ev.target.value })} placeholder="Start"/>
                    <Input value={e.end ?? ""} onChange={ev => s.updateEducation(e.id, { end: ev.target.value })} placeholder="End"/>
                  </div>
                </div>
              ))}
              <Button variant="outline" onClick={s.addEducation} className="w-full"><Plus className="h-4 w-4 mr-1"/>Add education</Button>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="socials" className="border border-border rounded-lg bg-surface px-4">
            <AccordionTrigger className="hover:no-underline">Social Links</AccordionTrigger>
            <AccordionContent className="space-y-3 pt-2 pb-4">
              {(["github","linkedin","twitter","website","email"] as const).map(k => (
                <div key={k}>
                  <SectionLabel>{k}</SectionLabel>
                  <Input value={data.socials[k] ?? ""} onChange={e => s.setSocials({ [k]: e.target.value })} placeholder={k === "email" ? "you@example.com" : "https://..."}/>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}

function SkillsInput({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const [input, setInput] = useState("");
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && input.trim()) {
      e.preventDefault();
      const next = [...value, input.trim()];
      onChange(next);
      setInput("");
    } else if (e.key === "Backspace" && !input && value.length) {
      onChange(value.slice(0, -1));
    }
  };
  return (
    <div className="rounded-md border border-input bg-background p-2 flex flex-wrap gap-1.5">
      {value.map((s, i) => (
        <span key={i} className="inline-flex items-center gap-1 rounded bg-accent/15 text-accent px-2 py-0.5 text-xs">
          {s}
          <button onClick={() => onChange(value.filter((_, j) => j !== i))} className="opacity-60 hover:opacity-100"><X className="h-3 w-3"/></button>
        </span>
      ))}
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={onKey}
        placeholder={value.length ? "" : "Type and press Enter…"}
        className="flex-1 min-w-[120px] bg-transparent outline-none text-sm py-0.5"
      />
    </div>
  );
}

function ProjectImage({ value, onChange }: { value?: string; onChange: (v?: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="flex items-center gap-2">
      {value ? (
        <div className="relative">
          <img src={value} alt="" className="h-12 w-16 object-cover rounded border border-border"/>
          <button onClick={() => onChange(undefined)} className="absolute -right-1 -top-1 rounded-full bg-destructive p-0.5 text-destructive-foreground"><X className="h-3 w-3"/></button>
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs hover:bg-surface-elevated"
      >
        <Upload className="h-3 w-3"/>{value ? "Replace" : "Upload image"}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async e => {
          const f = e.target.files?.[0];
          if (f) onChange(await readImage(f));
        }}
      />
    </div>
  );
}
