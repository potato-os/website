import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/interactive/scroll-reveal";
import { REQUIREMENTS } from "@/lib/content";
import { SITE } from "@/lib/site-config";

export function GetStarted() {
  return (
    <section id="get-started" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <div className="mb-3">
              <Badge>Get started</Badge>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-text-white sm:text-3xl">
              Bring your own Pi, we&apos;ll bring the local inference
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <ScrollReveal className="lg:col-span-2">
            <div className="h-full rounded-3xl border border-glass-border bg-glass p-6">
              <div className="text-base font-semibold text-text-white">
                What you&apos;ll need
              </div>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {REQUIREMENTS.map((r) => (
                  <li key={r}>&bull; {r}</li>
                ))}
              </ul>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Button href={SITE.download}>Download image</Button>
                <Button href="#how" variant="secondary">
                  Read the flow
                </Button>
              </div>

              <div className="mt-6 text-xs text-muted/60">
                Download links point to GitHub releases. Check the repo for the
                latest image.
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="h-full rounded-3xl border border-glass-border bg-gradient-to-br from-amber-500/15 via-red-500/10 to-emerald-500/10 p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-glass-border text-2xl">
                  🥔
                </div>
                <div>
                  <div className="text-base font-semibold text-text-white">
                    {SITE.name}
                  </div>
                  <div className="text-sm text-muted">
                    Local AI, the fun way
                  </div>
                </div>
              </div>
              <div className="mt-5 space-y-3 text-sm text-foreground/80">
                <div className="rounded-2xl border border-glass-border bg-card-status-bg p-4">
                  <div className="font-semibold text-text-white">Target user</div>
                  <div className="mt-1 text-muted">
                    People who want to run models locally without spending a
                    weekend on setup.
                  </div>
                </div>
                <div className="rounded-2xl border border-glass-border bg-card-status-bg p-4">
                  <div className="font-semibold text-text-white">Core promise</div>
                  <div className="mt-1 text-muted">
                    Flash &rarr; boot &rarr; chat on your LAN.
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
