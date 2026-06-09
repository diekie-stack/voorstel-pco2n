import { phases } from "@/lib/data";
import { Section } from "@/components/Section";
import { Badge, SectionHeading } from "@/components/ui";
import { Calendar, Check, Icon } from "@/components/icons";

function euro(n: number) {
  return "€ " + n.toLocaleString("nl-NL");
}

export function Phases() {
  return (
    <Section id="fasering">
      <SectionHeading
        eyebrow="Fasering en planning"
        title="Van blueprint tot livegang, in zes overzichtelijke stappen"
        intro="We leveren iteratief op: per fase een tastbaar resultaat. De planning is indicatief en afhankelijk van beschikbaarheid van stakeholders, snelheid van feedback, integratiecomplexiteit en de definitieve scope na de deep dive."
      />

      <ol className="relative mt-12 flex flex-col gap-6">
        {/* doorlopende tijdlijn */}
        <span
          aria-hidden
          className="absolute bottom-10 left-[1.45rem] top-10 hidden w-px bg-line sm:block"
        />
        {phases.map((phase) => (
          <li key={phase.n} className="relative flex flex-col gap-4 sm:flex-row sm:gap-6">
            <div className="flex items-center gap-4 sm:flex-col sm:items-center">
              <span className="relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-sm ring-4 ring-bg">
                <Icon name={phase.icon} className="h-5 w-5" />
              </span>
            </div>

            <div className="flex-1 rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                    Fase {phase.n}
                  </span>
                  <h3 className="text-lg font-semibold leading-snug text-ink">
                    {phase.title}
                  </h3>
                </div>
                <Badge tone="water" className="gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {phase.duration}
                </Badge>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                <span className="font-medium text-ink">Resultaat: </span>
                {phase.result}
              </p>

              <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {phase.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-sm text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4 text-sm">
                <Badge tone="neutral">{phase.hours} uur</Badge>
                <Badge tone="brand">{euro(phase.budget)}</Badge>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
