import { phases } from "@/lib/data";
import { Section } from "@/components/Section";
import { IconTile, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/icons";

export function Scope() {
  return (
    <Section id="scope">
      <SectionHeading
        eyebrow="Wat we bouwen"
        title="Zes werkpakketten naar een werkend fundament"
        intro="Samen vormen ze de laag die eerst nodig is: het interne proces wordt strakker, de commerciële opvolging beter, certificaten en klantcommunicatie professioneler en de data gestructureerd — geschikt voor latere automatisering."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {phases.map((phase) => (
          <div
            key={phase.n}
            className="group flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(15,36,29,0.04)] transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[0_14px_36px_-18px_rgba(15,36,29,0.35)]"
          >
            <div className="flex items-center justify-between">
              <IconTile>
                <Icon name={phase.icon} className="h-6 w-6" />
              </IconTile>
              <span className="text-3xl font-semibold tracking-tight text-brand/15 transition-colors group-hover:text-brand/30">
                {String(phase.n).padStart(2, "0")}
              </span>
            </div>
            <h3 className="text-lg font-semibold leading-snug text-ink">
              {phase.short}
            </h3>
            <p className="text-sm leading-relaxed text-ink-soft">
              {phase.scopeDescription}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
