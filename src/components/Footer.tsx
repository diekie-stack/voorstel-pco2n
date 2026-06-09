import { Container } from "@/components/ui";
import { Emblem } from "@/components/Logo";
import { Mail } from "@/components/icons";

const CONTACT_EMAIL = "jeroen@cycle-up.nl";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-bg">
      <Container className="flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Emblem className="h-10 w-10" />
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-ink">
              Voorstel · Platform CO₂ Neutraal
            </span>
            <span className="text-sm text-ink-soft">
              Van handmatig proces naar schaalbaar CO₂-platform
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1 sm:items-end">
          <span className="text-sm text-ink-soft">Opgesteld door Cycle-Up</span>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-brand underline-offset-4 hover:underline"
          >
            <Mail className="h-4 w-4" />
            {CONTACT_EMAIL}
          </a>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="py-4">
          <p className="text-xs text-ink-soft">
            © {year} · Dit voorstel is indicatief. Definitieve scope, planning en
            budget worden vastgelegd na de gezamenlijke deep dive.
          </p>
        </Container>
      </div>
    </footer>
  );
}
