import { Link, useRouterState } from "@tanstack/react-router";

export function SiteHeader() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const linkCls = (active: boolean) =>
    `text-sm transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2 font-mono text-sm font-semibold">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-accent shadow-[0_0_12px_var(--accent-glow)]" />
          <span>Nex<span className="text-accent">Folio</span></span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link to="/my-projects" className={linkCls(path.startsWith("/my-projects"))}>My Projects</Link>
          <Link to="/templates" className={linkCls(path.startsWith("/templates"))}>Templates</Link>
          <Link to="/about" className={linkCls(path === "/about")}>About</Link>
          <Link
            to="/templates"
            className="rounded-md bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-foreground transition-all hover:bg-accent/90 hover:shadow-[0_0_20px_var(--accent-glow)]"
          >
            Start building →
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted-foreground">
          NexFolio — frontend-only, no signup, no database
        </p>
        <div className="flex gap-6 text-xs text-muted-foreground">
          <Link to="/my-projects" className="hover:text-foreground">My Projects</Link>
          <Link to="/templates" className="hover:text-foreground">Templates</Link>
          <Link to="/about" className="hover:text-foreground">About</Link>
        </div>
      </div>
    </footer>
  );
}
