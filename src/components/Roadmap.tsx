import { roadmap } from "@/lib/data";
import { Section } from "@/components/Section";
import { Badge, IconTile, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/icons";

export function Roadmap() {
  return (
    <Section id="roadmap" surface>
      <SectionHeading
        eyebrow="Roadmap na fase 1"
        title="Doorgroeien zodra het fundament staat"
        intro="De volledige droom is groter dan € 60.000: een nationaal marktplatform, volledige e-commerce, partnerwidgets en B2B2C-API's. Die richting nemen we mee in de architectuur, maar bouwen we gefaseerd — pas wanneer de basis staat."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {roadmap.map((item) => (
          <div
            key={item.title}
            className="flex flex-col gap-4 rounded-2xl border border-line bg-bg p-6 transition-colors hover:border-brand/30"
          >
            <div className="flex items-center justify-between gap-3">
              <IconTile>
                <Icon name={item.icon} className="h-6 w-6" />
              </IconTile>
              <Badge tone="sun">{item.range}</Badge>
            </div>
            <h3 className="text-base font-semibold text-ink">{item.title}</h3>
            <p className="text-sm leading-relaxed text-ink-soft">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-soft">
        Indicaties zijn richtbedragen excl. btw en afhankelijk van keuzes rond
        checkout, registry-koppeling en technische beschikbaarheid. De volledige
        ambitie kan richting € 100.000 – € 150.000 gaan; de kracht van dit
        voorstel is dat niet alles tegelijk gefinancierd hoeft te worden.
      </p>
    </Section>
  );
}
