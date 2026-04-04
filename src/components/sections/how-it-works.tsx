import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/ui/code-block";
import { ScrollReveal } from "@/components/interactive/scroll-reveal";
import { HOW_STEPS, AGENT_CODE } from "@/lib/content";

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <div className="mb-3">
              <Badge>The flow</Badge>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Flash &rarr; Boot &rarr; Portal &rarr; Chat
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {HOW_STEPS.map((step) => (
            <ScrollReveal key={step.step}>
              <div className="h-full rounded-3xl border border-glass-border bg-white/[0.02] p-6">
                <div className="flex items-center justify-between">
                  <Badge>Step {step.step}</Badge>
                  <span className="text-sm text-muted">{step.timing}</span>
                </div>
                <div className="mt-4 text-base font-semibold text-white">
                  {step.title}
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {step.description}
                </p>
                <div className="mt-4">
                  <CodeBlock>{step.code}</CodeBlock>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <ScrollReveal>
            <div className="h-full rounded-3xl border border-glass-border bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6">
              <div className="text-base font-semibold text-white">
                Agent-friendly conventions
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">
                One command to set up dev, one command to build the image, and
                simple diagnostics/logs so tools can work with the box
                predictably.
              </p>
              <div className="mt-4">
                <CodeBlock>{AGENT_CODE}</CodeBlock>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="h-full rounded-3xl border border-glass-border bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6">
              <div className="text-base font-semibold text-white">
                Keep it simple
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">
                The MVP optimizes for &ldquo;it just works&rdquo; on a trusted
                LAN. Security hardening and multi-user features can come later.
              </p>
              <div className="mt-4">
                <ul className="space-y-2 text-sm text-muted">
                  <li>&bull; LAN-only by default</li>
                  <li>&bull; Minimal portal auth (MVP)</li>
                  <li>&bull; Default model link baked in</li>
                  <li>&bull; Easy to reflash if you mess it up</li>
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
