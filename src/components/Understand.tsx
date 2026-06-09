import { understandCards } from "@/lib/data";
import { Section } from "@/components/Section";
import { IconTile, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/icons";

export function Understand() {
  return (
    <Section id="aanleiding">
      <SectionHeading
        eyebrow="Wat wij hebben begrepen"
        title="De markt is klaar voor schaal, maar de infrastructuur moet mee"
        intro="De verkoop van CO₂-certificaten draait nu nog sterk op relaties, losse processen en handmatige opvolging. Dat werkt zolang volumes beperkt zijn, maar maakt opschaling lastig. Projecten, certificering, verkoop, certificaatuitgifte en klantopvolging moeten meer als één keten gaan werken."
      />

      <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft">
        Tegelijkertijd is het belangrijk om niet meteen een te groot platform te
        bouwen. De eerste stap moet praktisch zijn: een systeem dat direct helpt
        in de dagelijkse operatie en tegelijk de basis legt voor toekomstige
        uitbreiding.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {understandCards.map((card) => (
          <div
            key={card.title}
            className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(15,36,29,0.04)] transition-shadow hover:shadow-[0_10px_30px_-16px_rgba(15,36,29,0.3)]"
          >
            <IconTile>
              <Icon name={card.icon} className="h-6 w-6" />
            </IconTile>
            <h3 className="text-base font-semibold text-ink">{card.title}</h3>
            <p className="text-sm leading-relaxed text-ink-soft">{card.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
