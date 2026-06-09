import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/ui";
import { Layers, Sparkles } from "@/components/icons";

export function Vision() {
  return (
    <Section id="oplossing" surface>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-5">
          <Eyebrow>Onze visie</Eyebrow>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-[2.5rem] sm:leading-[1.1]">
            Eerst het fundament. Daarna de schaal.
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-ink-soft">
            Wij stellen voor om te starten met een workflow- en verkoopplatform
            dat direct bruikbaar is voor Platform CO₂ Neutraal. De technische
            basis wordt zo ingericht dat later eenvoudig kan worden uitgebreid
            richting SNK/FMF-samenwerking, publieke projectpagina's, embedded
            verkoopmodules, e-commerce en B2B2C-koppelingen.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <div className="rounded-2xl border border-brand/20 bg-brand-50/60 p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-ink">Iteratief, niet eindeloos</h3>
            </div>
            <p className="mt-4 text-pretty leading-relaxed text-ink-soft">
              We bouwen geen eindeloze blauwdruk en ook geen te groot
              eindplatform in één keer. We bouwen iteratief: eerst de kern,
              daarna uitbreiden op basis van gebruik, data en prioriteit.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand">
                <Layers className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-ink">Multi-tenant vanaf de basis</h3>
            </div>
            <p className="mt-4 text-pretty leading-relaxed text-ink-soft">
              We bouwen vanaf het begin alsof meerdere partijen later op het
              systeem aangesloten kunnen worden. Niet alles wordt direct
              gebouwd, maar de architectuur voorkomt een dure herbouw later.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
