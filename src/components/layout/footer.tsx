import { NAV_LINKS, SITE } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-glass-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-glass text-lg">
              🥔
            </div>
            <div>
              <div className="text-sm font-semibold text-text-white">
                {SITE.name}
              </div>
              <div className="text-xs text-muted">
                Local inference for tinkerers
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
            {NAV_LINKS.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="transition hover:text-text-white"
              >
                {n.label}
              </a>
            ))}
            <a
              href={SITE.github}
              className="transition hover:text-text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>

          <div className="text-xs text-muted/60">
            &copy; {new Date().getFullYear()} {SITE.name}
          </div>
        </div>
      </div>
    </footer>
  );
}
