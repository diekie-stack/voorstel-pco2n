import {
  HOURLY_RATE,
  phases,
  TOTAL_BUDGET,
  TOTAL_HOURS,
} from "@/lib/data";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/ui";

function euro(n: number) {
  return "€ " + n.toLocaleString("nl-NL");
}

export function Budget() {
  const maxBudget = Math.max(...phases.map((p) => p.budget));

  return (
    <Section id="budget" surface>
      <SectionHeading
        eyebrow="Budget"
        title="Een duidelijk MVP-budget van € 60.000 excl. btw"
        intro="Daarmee bouwen we een werkend platformfundament dat direct waarde toevoegt in de operatie en commercie. Grotere uitbreidingen zoals volledige e-commerce, embedded checkout, B2B2C-API's en een publiek marktplatform plaatsen we bewust op de roadmap."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Totaalpaneel */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-brand-deep p-8 text-white">
          <div>
            <span className="text-sm font-medium uppercase tracking-wider text-white/60">
              Totaal eerste opdracht
            </span>
            <p className="mt-3 text-5xl font-semibold tracking-tight">
              {euro(TOTAL_BUDGET)}
            </p>
            <p className="mt-1 text-sm text-white/70">excl. btw</p>
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-6">
            <div>
              <p className="text-2xl font-semibold">± {TOTAL_HOURS}</p>
              <p className="text-sm text-white/70">uur</p>
            </div>
            <div>
              <p className="text-2xl font-semibold">{euro(HOURLY_RATE)}</p>
              <p className="text-sm text-white/70">per uur, excl. btw</p>
            </div>
          </div>
        </div>

        {/* Uitsplitsing per fase */}
        <div className="rounded-3xl border border-line bg-bg p-6 sm:p-8">
          <div className="flex flex-col gap-5">
            {phases.map((phase) => (
              <div key={phase.n} className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-medium text-ink">
                    <span className="text-ink-soft">{phase.n}.</span>{" "}
                    {phase.short}
                  </span>
                  <span className="shrink-0 text-sm tabular-nums text-ink-soft">
                    <span className="font-semibold text-ink">
                      {euro(phase.budget)}
                    </span>
                    <span className="ml-2 hidden sm:inline">{phase.hours} uur</span>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-brand-50">
                  <div
                    className="h-full rounded-full bg-brand"
                    style={{ width: `${(phase.budget / maxBudget) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-baseline justify-between border-t border-line pt-5">
            <span className="text-base font-semibold text-ink">Totaal</span>
            <span className="text-base font-semibold tabular-nums text-ink">
              {euro(TOTAL_BUDGET)}
              <span className="ml-2 text-sm font-normal text-ink-soft">
                {TOTAL_HOURS} uur
              </span>
            </span>
          </div>
        </div>
      </div>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-soft">
        Zo krijgt Platform CO₂ Neutraal op korte termijn een systeem dat direct
        waarde toevoegt, terwijl de technische keuzes vanaf het begin rekening
        houden met toekomstige uitbreiding richting SNK, FMF, e-commerce,
        embedded verkoopmodules en B2B2C-koppelingen.
      </p>
    </Section>
  );
}
