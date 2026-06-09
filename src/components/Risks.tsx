import { risks } from "@/lib/data";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/ui";
import { AlertTriangle, Check } from "@/components/icons";

export function Risks() {
  return (
    <Section id="risico">
      <SectionHeading
        eyebrow="Risico's en beheersmaatregelen"
        title="Vooraf benoemd, vooraf afgedekt"
        intro="De grootste valkuil bij dit soort trajecten is te veel beloven. Daarom benoemen we de bekende risico's en hoe we ze beheersbaar houden."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {risks.map((item, i) => (
          <div
            key={item.risk}
            className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6"
          >
            <div className="flex items-start gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-coral/15 text-[#b4512f]">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <h3 className="pt-1 text-base font-semibold text-ink">
                <span className="text-ink-soft">Risico {i + 1}.</span> {item.risk}
              </h3>
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-brand-50/60 p-4">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <p className="text-sm leading-relaxed text-ink">
                <span className="font-semibold">Maatregel: </span>
                {item.measure}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
