import { Badge } from "@/components/ui/badge";
import { FAQItem } from "@/components/interactive/faq-item";
import { ScrollReveal } from "@/components/interactive/scroll-reveal";
import { FAQ_ITEMS } from "@/lib/content";

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <div className="mb-3">
              <Badge>FAQ</Badge>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-text-white sm:text-3xl">
              Common questions
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {FAQ_ITEMS.map((item) => (
            <ScrollReveal key={item.q}>
              <FAQItem q={item.q} a={item.a} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
