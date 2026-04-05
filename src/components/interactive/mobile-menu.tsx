"use client";

import { useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site-config";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="sm:hidden rounded-xl border border-glass-border bg-glass px-3 py-2 text-sm text-foreground/90 transition hover:bg-glass-border"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <div className="sm:hidden absolute top-full left-0 right-0 border-t border-glass-border bg-nav-bg backdrop-blur-lg">
          <div className="mx-auto w-full max-w-6xl px-5 py-4">
            <div className="grid gap-3 text-sm text-foreground/80">
              {NAV_LINKS.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-glass-border bg-glass px-3 py-2 transition hover:bg-glass-border"
                >
                  {n.label}
                </a>
              ))}
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="rounded-xl border border-glass-border bg-glass px-3 py-2 transition hover:bg-glass-border"
              >
                GitHub
              </a>
              <a
                href="#get-started"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-accent px-3 py-2 text-center font-semibold text-[#1C1917] transition hover:bg-accent-hover"
              >
                Get started
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
