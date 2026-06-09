import { outOfScope } from "@/lib/data";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/ui";
import { ArrowRight } from "@/components/icons";

export function OutOfScope() {
  return (
    <Section id="afbakening">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <SectionHeading
          eyebrow="Bewuste afbakening"
          title="Gefaseerd, zodat het beheersbaar blijft"
          intro="Deze onderdelen zijn niet onbelangrijk, maar vragen om een stabiel fundament. Door ze op de roadmap te zetten in plaats van direct in de eerste scope, blijft het eerste project betaalbaar, beheersbaar en sneller live."
        />

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-ink-soft">
            Niet inbegrepen in de eerste opdracht
          </p>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {outOfScope.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-dashed border-line bg-surface/60 px-4 py-3 text-sm text-ink-soft"
              >
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft/50" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-ink-soft">
            Allemaal terug te vinden op de{" "}
            <a
              href="#roadmap"
              className="font-semibold text-brand underline-offset-4 hover:underline"
            >
              roadmap na fase 1
            </a>
            .
          </p>
        </div>
      </div>
    </Section>
  );
}
