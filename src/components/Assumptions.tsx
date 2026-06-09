import { acceptanceCriteria, assumptions } from "@/lib/data";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/ui";
import { CheckCircle } from "@/components/icons";

export function Assumptions() {
  return (
    <Section id="aannames" surface>
      <SectionHeading
        eyebrow="Aannames & acceptatie"
        title="Waarop dit voorstel is gebaseerd"
        intro="Een eerlijke begroting maakt expliciet waarvan we uitgaan en wanneer het MVP wat ons betreft geslaagd is. Beide maken we definitief in de deep dive."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <h3 className="text-lg font-semibold text-ink">Belangrijke aannames</h3>
          <ul className="mt-5 flex flex-col gap-3">
            {assumptions.map((a) => (
              <li key={a} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                  aria-hidden
                />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-bg p-6 sm:p-7">
          <h3 className="text-lg font-semibold text-ink">
            Acceptatiecriteria voor het MVP
          </h3>
          <p className="mt-2 text-sm text-ink-soft">Het MVP is succesvol wanneer:</p>
          <ul className="mt-5 flex flex-col gap-3">
            {acceptanceCriteria.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm text-ink">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
