import { managementTiers, ownershipModels } from "@/lib/data";
import { Section } from "@/components/Section";
import { Badge, SectionHeading } from "@/components/ui";
import { Check } from "@/components/icons";

export function Ownership() {
  return (
    <Section id="eigenaarschap">
      <SectionHeading
        eyebrow="Eigenaarschap en beheer"
        title="Data en regie bij Platform CO₂ Neutraal, techniek bij ons"
        intro="Wij adviseren om het platform zo in te richten dat Platform CO₂ Neutraal eigenaar blijft van de data en de strategische proceskeuzes, terwijl wij verantwoordelijk zijn voor bouw, technische doorontwikkeling en beheer."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {ownershipModels.map((model) => (
          <div
            key={model.tag}
            className={`flex flex-col gap-4 rounded-2xl border p-6 ${
              model.recommended
                ? "border-brand/30 bg-brand-50/50 ring-1 ring-brand/10"
                : "border-line bg-surface"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                {model.tag}
              </span>
              {model.recommended ? (
                <Badge tone="brand" className="gap-1">
                  <Check className="h-3 w-3" />
                  Advies voor fase 1
                </Badge>
              ) : null}
            </div>
            <h3 className="text-lg font-semibold leading-snug text-ink">
              {model.title}
            </h3>
            <p className="text-sm leading-relaxed text-ink-soft">
              {model.description}
            </p>
          </div>
        ))}
      </div>

      {/* Beheer na livegang */}
      <div className="mt-14">
        <div className="flex flex-col gap-3">
          <h3 className="text-2xl font-semibold tracking-tight text-ink">
            Beheer na livegang
          </h3>
          <p className="max-w-3xl text-pretty leading-relaxed text-ink-soft">
            Het projectbudget is bedoeld voor ontwerp en bouw van het MVP. Na
            livegang is beheer nodig voor hosting, monitoring, updates, kleine
            aanpassingen en support. Een platform dat belangrijk wordt in de
            operatie verdient economisch duurzaam beheer.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {managementTiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col gap-3 rounded-2xl border p-6 ${
                tier.featured
                  ? "border-brand/30 bg-surface shadow-[0_12px_36px_-20px_rgba(15,36,29,0.4)]"
                  : "border-line bg-surface"
              }`}
            >
              {tier.featured ? (
                <Badge tone="brand" className="self-start">
                  Meestgekozen
                </Badge>
              ) : null}
              <h4 className="text-base font-semibold text-ink">{tier.name}</h4>
              <p className="text-2xl font-semibold tracking-tight text-brand">
                {tier.price}
              </p>
              <p className="text-sm leading-relaxed text-ink-soft">
                {tier.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
