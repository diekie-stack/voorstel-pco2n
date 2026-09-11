# Voorstel · Platform CO₂ Neutraal

Een single-page voorstelwebsite voor Platform CO₂ Neutraal:
**Van handmatig proces naar schaalbaar CO₂-platform.**

De site presenteert het voorstel om een praktisch MVP-platform te bouwen voor
projectworkflow, certificering, verkoopopvolging en certificaatuitgifte —
gebouwd als schaalbaar fundament, met een MVP-budget van € 60.000 excl. btw.

**Live:** https://diekie-stack.github.io/voorstel-pco2n/

## Stack

- [Next.js 15](https://nextjs.org) (App Router) — statische export (`output: "export"`)
- [Tailwind CSS v4](https://tailwindcss.com)
- TypeScript
- Geen externe runtime-afhankelijkheden; iconen zijn inline SVG

## Lokaal draaien

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Bouwen (statische export)

```bash
npm run build
```

De volledige statische site verschijnt in `out/` en is te hosten op Vercel,
GitHub Pages of elke statische webserver.

## Publiceren (GitHub Pages)

De site wordt automatisch gepubliceerd via GitHub Actions
(`.github/workflows/deploy.yml`): elke push naar de default branch bouwt de
statische export en deployt die naar GitHub Pages.

- **Live URL:** https://diekie-stack.github.io/voorstel-pco2n/
- In CI zet de workflow `BASE_PATH` op `/<repo>`, zodat de assets onder het
  projectsubpad werken. Lokaal en op Vercel blijft dit leeg (root).
- Eenmalig vereist: **Settings → Actions → General → Workflow permissions →
  "Read and write permissions"** (zodat de workflow Pages mag inschakelen).

## Structuur

- `src/app/` — layout, globale stijlen en de pagina-compositie
- `src/components/` — secties (Hero, Scope, Phases, Budget, Roadmap, …) en
  herbruikbare UI (`ui.tsx`, `icons.tsx`, `Logo.tsx`, `Nav.tsx`)
- `src/lib/data.ts` — alle voorstelinhoud (fases, budget, roadmap, statussen,
  aannames, risico's). Tekstaanpassingen gebeuren hier centraal.

## Inhoud aanpassen

Bijna alle teksten en cijfers staan in `src/lib/data.ts`. Pas daar de fases,
het budget, de roadmap of de statussen aan; de componenten renderen automatisch
mee.
