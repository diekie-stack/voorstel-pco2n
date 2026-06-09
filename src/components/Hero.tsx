import { chain, heroPoints, TOTAL_BUDGET, TOTAL_HOURS } from "@/lib/data";
import { CTAButton, Container } from "@/components/ui";
import { ArrowRight, Check, Icon } from "@/components/icons";

function euro(n: number) {
  return "€ " + n.toLocaleString("nl-NL");
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* zachte achtergrond-accenten */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-bg to-bg"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-sun/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-40 -z-10 h-72 w-72 rounded-full bg-water/20 blur-3xl"
      />

      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24">
        <div className="flex flex-col items-start gap-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/70 px-3.5 py-1.5 text-xs font-semibold text-brand-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
            Voorstel voor Platform CO₂ Neutraal
          </span>

          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
            Van handmatig proces naar{" "}
            <span className="text-brand">schaalbaar CO₂-platform</span>
          </h1>

          <p className="max-w-xl text-pretty text-lg leading-relaxed text-ink-soft">
            Een praktisch MVP-platform waarmee projectworkflow, certificering,
            verkoop en certificaatopvolging samenkomen in één schaalbaar
            fundament. Niet als groot eindplatform in één keer, maar als sterke
            eerste versie die direct waarde toevoegt.
          </p>

          <ul className="grid w-full max-w-xl gap-2.5 sm:grid-cols-2">
            {heroPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-ink">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <CTAButton href="#scope">
              Bekijk de aanpak
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </CTAButton>
            <CTAButton href="#vervolg" variant="secondary">
              Plan de deep dive
            </CTAButton>
          </div>

          <p className="text-sm text-ink-soft">
            MVP-budget{" "}
            <span className="font-semibold text-ink">{euro(TOTAL_BUDGET)} excl. btw</span>{" "}
            · ca. {TOTAL_HOURS} uur · gefaseerd opgeleverd
          </p>
        </div>

        {/* De keten in één systeem */}
        <div className="relative">
          <div className="rounded-3xl border border-line bg-surface/80 p-6 shadow-[0_12px_40px_-18px_rgba(15,36,29,0.25)] backdrop-blur sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">
                De keten in één systeem
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-ink-soft">
                end-to-end
              </span>
            </div>

            <ol className="relative flex flex-col gap-3">
              {/* verbindingslijn */}
              <span
                aria-hidden
                className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-line"
              />
              {chain.map((step, i) => (
                <li
                  key={step.label}
                  className="relative flex items-center gap-4 rounded-xl border border-line bg-surface px-3.5 py-3 transition-colors hover:border-brand/40"
                >
                  <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand ring-4 ring-surface">
                    <Icon name={step.icon} className="h-5 w-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-ink">
                      {step.label}
                    </span>
                    <span className="text-xs text-ink-soft">{step.sub}</span>
                  </span>
                  <span className="ml-auto text-xs font-semibold text-ink-soft/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
