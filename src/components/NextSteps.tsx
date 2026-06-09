import { nextSteps } from "@/lib/data";
import { Container, CTAButton } from "@/components/ui";
import { ArrowRight, Mail } from "@/components/icons";

const CONTACT_EMAIL = "jeroen@cycle-up.nl";

export function NextSteps() {
  return (
    <section id="vervolg" className="relative overflow-hidden bg-brand-deep text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-brand/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-water/10 blur-3xl"
      />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col gap-5">
          <span className="inline-flex items-center gap-2.5 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-white/70">
            <span className="h-px w-7 bg-white/40" aria-hidden />
            Vervolgstappen
          </span>
          <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-[2.5rem] sm:leading-[1.1]">
            De logische volgende stap is een gezamenlijke deep dive
          </h2>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-white/80">
            Daarin maken we de scope definitief, leggen we de belangrijkste
            proceskeuzes vast en werken we toe naar een MVP dat snel gebruikt,
            getest en doorontwikkeld kan worden. De markt voor CO₂-certificaten
            heeft niet alleen meer projecten nodig, maar ook betere
            infrastructuur.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nextSteps.map((step) => (
            <li
              key={step.n}
              className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
                {step.n}
              </span>
              <h3 className="text-base font-semibold text-white">{step.title}</h3>
              <p className="text-sm leading-relaxed text-white/70">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-start gap-4 border-t border-white/15 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-medium text-white">
            Klaar om de deep dive in te plannen?
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CTAButton
              href={`mailto:${CONTACT_EMAIL}?subject=Deep%20dive%20Platform%20CO2%20Neutraal`}
              variant="light"
            >
              <Mail className="h-4 w-4" />
              Plan de deep dive
            </CTAButton>
            <CTAButton
              href="#top"
              variant="ghost"
              className="text-white hover:text-white/80"
            >
              Terug naar boven
              <ArrowRight className="h-4 w-4 -rotate-90" />
            </CTAButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
