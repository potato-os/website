import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/ui/code-block";
import { ScrollReveal } from "@/components/interactive/scroll-reveal";
import { API_CODE, SSH_CODE, API_BADGES, DEV_LOOP } from "@/lib/content";

export function ForDevelopers() {
  return (
    <section id="devs" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <div className="mb-3">
              <Badge>For developers</Badge>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-text-white sm:text-3xl">
              Use it like a local OpenAI endpoint
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {/* API card */}
          <ScrollReveal>
            <div className="h-full rounded-3xl border border-glass-border bg-glass p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-glass-border text-lg">
                  🔌
                </div>
                <div>
                  <div className="text-base font-semibold text-text-white">
                    OpenAI-compatible API
                  </div>
                  <div className="text-sm text-muted">
                    Drop-in for clients &amp; tools
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-muted">
                Point your SDK or agent tooling at your Potato OS box. Same
                mental model, local latency.
              </p>

              <div className="mt-4">
                <CodeBlock>{API_CODE}</CodeBlock>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {API_BADGES.map((b) => (
                  <Badge key={b}>{b}</Badge>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* SSH card */}
          <ScrollReveal>
            <div className="h-full rounded-3xl border border-glass-border bg-glass p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-glass-border text-lg">
                  🛠️
                </div>
                <div>
                  <div className="text-base font-semibold text-text-white">
                    SSH + logs
                  </div>
                  <div className="text-sm text-muted">
                    Inspect, tweak, rebuild
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-muted">
                You can SSH in and treat it like a tiny server. See logs, restart
                services, or swap models.
              </p>

              <div className="mt-4">
                <CodeBlock>{SSH_CODE}</CodeBlock>
              </div>

              <div className="mt-5 rounded-2xl border border-glass-border bg-card-status-bg p-4">
                <div className="text-sm font-semibold text-text-white">
                  Expected dev loop
                </div>
                <ol className="mt-2 space-y-1 text-sm text-muted">
                  {DEV_LOOP.map((item, i) => (
                    <li key={i}>
                      {i + 1}) {item}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
