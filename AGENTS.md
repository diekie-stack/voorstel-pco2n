# Repo-richtlijnen

Single-page voorstelwebsite (Next.js 15 App Router, Tailwind CSS v4,
statische export).

- Alle voorstelinhoud (teksten, fases, budget, roadmap, statussen, aannames,
  risico's) staat centraal in `src/lib/data.ts`. Pas content daar aan.
- Secties leven in `src/components/` en gebruiken de gedeelde primitives in
  `src/components/ui.tsx`, iconen in `src/components/icons.tsx`.
- Merkkleuren staan als Tailwind-thema in `src/app/globals.css` (`@theme`).
- De site is volledig statisch: geen serverfuncties, geen runtime-data.
  `npm run build` produceert `out/`.
- Houd de toon professioneel, strategisch en concreet; Nederlands.
