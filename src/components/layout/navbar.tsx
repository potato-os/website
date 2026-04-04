import { NAV_LINKS, SITE } from "@/lib/site-config";
import { MobileMenu } from "@/components/interactive/mobile-menu";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-glass-border bg-background/70 backdrop-blur-lg">
      <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#" className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 text-lg">
            🥔
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-white">{SITE.name}</div>
            <div className="text-xs text-muted">{SITE.tagline}</div>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-muted sm:flex">
          {NAV_LINKS.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="transition hover:text-white"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <a
            href="#get-started"
            className="rounded-xl border border-glass-border bg-white/5 px-3 py-2 text-sm text-foreground/90 transition hover:bg-white/10"
          >
            Get started
          </a>
          <a
            href="#devs"
            className="rounded-xl bg-accent px-3 py-2 text-sm font-semibold text-black transition hover:bg-accent-hover"
          >
            API + SSH
          </a>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
