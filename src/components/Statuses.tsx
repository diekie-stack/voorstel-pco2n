import { projectStatuses, salesStatuses } from "@/lib/data";
import { Section } from "@/components/Section";
import { SectionHeading, StatusPill } from "@/components/ui";
import { Badge, Workflow } from "@/components/icons";

export function Statuses() {
  return (
    <Section surface>
      <SectionHeading
        eyebrow="Statuslogica"
        title="Heldere statussen voor project én verkoop"
        intro="De kracht van het platform zit niet alleen in schermen, maar vooral in de juiste proceslogica: wie ziet wat, wie zet welke status en wat gebeurt er na een verkoop. Deze statussen maken op elk moment duidelijk waar een project of deal staat."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-bg p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand">
              <Workflow className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-semibold text-ink">Projectstatussen</h3>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {projectStatuses.map((s) => (
              <StatusPill key={s} tone="brand">
                {s}
              </StatusPill>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-bg p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand">
              <Badge className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-semibold text-ink">Verkoopstatussen</h3>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {salesStatuses.map((s) => (
              <StatusPill key={s} tone="water">
                {s}
              </StatusPill>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
