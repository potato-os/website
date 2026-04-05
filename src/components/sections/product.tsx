import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ScrollReveal } from "@/components/interactive/scroll-reveal";
import { FEATURE_CARDS } from "@/lib/content";

export function Product() {
  return (
    <section id="product" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <div className="mb-3">
              <Badge>What Potato OS includes</Badge>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-text-white sm:text-3xl">
              Everything you need to run local models (and nothing you
              don&apos;t)
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURE_CARDS.map((card) => (
            <ScrollReveal key={card.title}>
              <Card
                title={card.title}
                icon={<span className="text-lg">{card.icon}</span>}
              >
                {card.description}
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mt-10 rounded-3xl border border-glass-border bg-glass p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-semibold text-text-white">
                  MVP boundaries
                </div>
                <div className="mt-1 text-sm text-muted">
                  Trusted local network only &bull; Minimal auth &bull; One
                  default model link
                </div>
              </div>
              <a
                href="#faq"
                className="inline-flex items-center justify-center rounded-xl border border-glass-border bg-glass px-4 py-2 text-sm text-foreground/90 transition hover:bg-glass-border"
              >
                Read FAQ
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
