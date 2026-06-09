/* ---------------------------------------------------------------------------
   Inhoud van het voorstel voor Platform CO₂ Neutraal.
   Alle teksten staan hier centraal zodat ze eenvoudig aan te passen zijn.
--------------------------------------------------------------------------- */

export const HOURLY_RATE = 100;
export const TOTAL_HOURS = 600;
export const TOTAL_BUDGET = 60000;

export type NavLink = { href: string; label: string };

export const navLinks: NavLink[] = [
  { href: "#aanleiding", label: "Aanleiding" },
  { href: "#oplossing", label: "Oplossing" },
  { href: "#scope", label: "Scope" },
  { href: "#fasering", label: "Fasering" },
  { href: "#budget", label: "Budget" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#vervolg", label: "Vervolg" },
];

/* De keten in één systeem — getoond in de hero. */
export type ChainStep = { label: string; sub: string; icon: string };

export const chain: ChainStep[] = [
  { label: "Project", sub: "aanmelding & dossier", icon: "workflow" },
  { label: "Certificering", sub: "workflow & status", icon: "shield" },
  { label: "Verkoop", sub: "pipeline & koper", icon: "cart" },
  { label: "Certificaat", sub: "uitgifte & beleving", icon: "badge" },
  { label: "Opvolging", sub: "verlenging & herhaling", icon: "refresh" },
];

export const heroPoints: string[] = [
  "End-to-end inzicht van project tot certificaat",
  "Rollen en rechten voor Platform CO₂ Neutraal, SNK en partners",
  "Betere verkoopopvolging en professionele certificaatbeleving",
  "Technisch voorbereid op e-commerce en B2B2C",
];

/* Sectie: Wat wij hebben begrepen. */
export type UnderstandCard = {
  icon: string;
  title: string;
  body: string;
};

export const understandCards: UnderstandCard[] = [
  {
    icon: "layers",
    title: "Versnipperde processen",
    body: "Projectinformatie, documenten, statussen en klantopvolging staan niet altijd op één plek.",
  },
  {
    icon: "users",
    title: "Verkoop is nog te handmatig",
    body: "Persoonlijke verkoop blijft belangrijk, maar opvolging, certificaten en verlengingen kunnen slimmer.",
  },
  {
    icon: "cart",
    title: "Kopen moet laagdrempeliger",
    body: "De markt heeft behoefte aan minder contactformulieren en meer duidelijke aankoopflows.",
  },
  {
    icon: "chart",
    title: "Schaal vraagt systemen",
    body: "Meer mensen aannemen helpt deels, maar structurele schaalbaarheid vraagt een betere digitale basis.",
  },
];

/* Sectie: Wat we bouwen / Fasering / Budget. */
export type Phase = {
  n: number;
  icon: string;
  title: string;
  short: string;
  scopeDescription: string;
  result: string;
  duration: string;
  hours: number;
  budget: number;
  deliverables: string[];
};

export const phases: Phase[] = [
  {
    n: 1,
    icon: "compass",
    title: "Deep dive, scope en platformblueprint",
    short: "Platformblueprint",
    scopeDescription:
      "We brengen de customer journey, rollen, statussen, datavelden en MVP-scope scherp in kaart.",
    result: "Requirements, customer journey, rollenmatrix, wireframes en MVP-scope.",
    duration: "± 2 weken",
    hours: 60,
    budget: 6000,
    deliverables: [
      "Requirementsdocument",
      "Customer journey map",
      "Rollen- en rechtenmatrix",
      "Statusmodel voor projecten en verkoop",
      "Datamodel op hoofdlijnen",
      "MVP-backlog met prioriteiten",
      "Wireframes op hoofdlijnen",
      "Definitieve scope voor de bouwfase",
      "Beslispuntenlijst voor SNK, FMF en stakeholders",
    ],
  },
  {
    n: 2,
    icon: "layers",
    title: "Platformfundament, architectuur, rollen en rechten",
    short: "Platformfundament",
    scopeDescription:
      "We bouwen login, rollen, rechten, organisatie- en projectstructuur, audit trail en hostingbasis.",
    result: "Login, rollen, rechten, organisatie- en projectstructuur.",
    duration: "2 – 3 weken",
    hours: 115,
    budget: 11500,
    deliverables: [
      "Werkende webapplicatie",
      "Loginomgeving",
      "Gebruikersbeheer",
      "Rollenstructuur",
      "Organisatie- en projectstructuur",
      "Eerste admin dashboard",
      "Basis audit trail",
      "Technische basis voor volgende fases",
    ],
  },
  {
    n: 3,
    icon: "workflow",
    title: "Project- en certificeringsworkflow",
    short: "Projectworkflow",
    scopeDescription:
      "We maken projectbeheer, dossieropbouw, statussen, documenten, taken en partnerafstemming inzichtelijk.",
    result: "Projectbeheer, statussen, documenten, taken en partnerafstemming.",
    duration: "3 – 4 weken",
    hours: 145,
    budget: 14500,
    deliverables: [
      "Projectdashboard",
      "Projectdetailpagina",
      "Workflowstatussen",
      "Documentbeheer",
      "Taken en opmerkingen",
      "Basis notificaties",
      "Projectfilters en rapportage-export",
    ],
  },
  {
    n: 4,
    icon: "badge",
    title: "Verkoop, koperbeheer en certificaatflow",
    short: "Verkoop & certificaten",
    scopeDescription:
      "We voegen klanten, verkoopkansen, volumes, contractperiodes, certificaatgeneratie en opvolging toe.",
    result: "Klantbeheer, pipeline, certificaten, verkochte volumes en opvolging.",
    duration: "± 3 weken",
    hours: 135,
    budget: 13500,
    deliverables: [
      "Klantdashboard",
      "Verkoopkansen of dealmodule",
      "Koppeling tussen klanten, projecten en certificaten",
      "Certificaatgenerator of certificaattemplate",
      "Overzicht van verkochte volumes",
      "Pipeline-overzicht",
      "Basis opvolglogica",
    ],
  },
  {
    n: 5,
    icon: "globe",
    title: "Publieke projectlaag en lichte aankoopervaring",
    short: "Publieke projectlaag",
    scopeDescription:
      "We maken projecten professioneel zichtbaar en voegen een lichte aanvraag- of aankoopflow toe.",
    result: "Projectpagina's, CTA's, aanvraagflow, certificaatbeleving en tracking.",
    duration: "± 2 weken",
    hours: 80,
    budget: 8000,
    deliverables: [
      "Publieke projectpagina's",
      "Projectoverzicht met filters",
      "Conversiegerichte CTA's",
      "Aanvraag- of reserveringsflow",
      "Deelbare certificaatpagina of downloadflow",
      "Basis analytics",
    ],
  },
  {
    n: 6,
    icon: "rocket",
    title: "QA, livegang, training en projectmanagement",
    short: "Livegang & overdracht",
    scopeDescription:
      "We testen, trainen, documenteren en zetten het platform klaar voor gebruik en doorontwikkeling.",
    result: "Testen, livegang, training, documentatie en roadmap.",
    duration: "1 – 2 weken",
    hours: 65,
    budget: 6500,
    deliverables: [
      "Livegang checklist",
      "Testverslag op hoofdlijnen",
      "Training of demo",
      "Beheerinstructies",
      "Roadmap voor doorontwikkeling",
      "Productieomgeving",
    ],
  },
];

/* Statuslabels die het platform ondersteunt. */
export const projectStatuses: string[] = [
  "Idee of lead",
  "Intake gestart",
  "Projectinformatie aangevuld",
  "In voorbereiding richting SNK",
  "In beoordeling",
  "Aanvullende informatie nodig",
  "Gecertificeerd",
  "Credits beschikbaar",
  "Deels verkocht",
  "Uitverkocht",
  "Her-certificering of volgende ronde",
  "Gearchiveerd",
];

export const salesStatuses: string[] = [
  "Lead",
  "Gesprek gepland",
  "Interesse bevestigd",
  "Voorstel verstuurd",
  "Gereserveerd",
  "Verkocht",
  "Certificaat gegenereerd",
  "Certificaat verzonden",
  "Opvolging gepland",
  "Verlenging nodig",
  "Verloren",
];

/* Sectie: Bewuste afbakening. */
export const outOfScope: string[] = [
  "Volledig nationaal marktoverzichtsplatform",
  "Volledige Shopify-webshop",
  "Embedded checkout-widget voor externe websites",
  "B2B2C API voor grote consumentgerichte partners",
  "Automatische CO₂-berekening per extern product",
  "Blockchain / tokenization",
  "Volledige registerfunctionaliteit",
  "Zware boekhoud- of facturatiekoppelingen",
  "Complexe SNK-integraties zonder stabiele API of datastroom",
  "Maatwerk voor standaarden buiten de afgesproken MVP-scope",
];

/* Sectie: Roadmap na fase 1. */
export type RoadmapItem = {
  icon: string;
  title: string;
  range: string;
  description: string;
};

export const roadmap: RoadmapItem[] = [
  {
    icon: "cart",
    title: "Volledige e-commerce",
    range: "€ 20.000 – € 35.000",
    description:
      "Self-service aankoop, checkout, betaling, facturatie, voorraadlogica en automatische certificaatlevering.",
  },
  {
    icon: "puzzle",
    title: "Embedded verkoopmodule",
    range: "€ 7.500 – € 15.000",
    description:
      "Webcomponent of iframe waarmee partners certificaten via eigen kanalen kunnen aanbieden.",
  },
  {
    icon: "link",
    title: "SNK / FMF-integraties",
    range: "€ 10.000 – € 30.000",
    description:
      "Data-uitwisseling, statusupdates, exports, imports of API-koppelingen.",
  },
  {
    icon: "network",
    title: "B2B2C-koppelingen",
    range: "€ 15.000 – € 40.000",
    description:
      "API of module waarmee grote bedrijven compensatie in hun aankoopflow kunnen aanbieden.",
  },
  {
    icon: "store",
    title: "Publiek markt- en transparantieplatform",
    range: "€ 15.000 – € 35.000",
    description:
      "Marktoverzicht met projecten, volumes, methodes, prijzen, activiteit en impact.",
  },
];

/* Sectie: Eigenaarschap en beheer. */
export type OwnershipModel = {
  tag: string;
  title: string;
  description: string;
  recommended?: boolean;
};

export const ownershipModels: OwnershipModel[] = [
  {
    tag: "Model A",
    title: "In opdracht bouwen en beheren",
    description:
      "Platform CO₂ Neutraal financiert de bouw. Wij bouwen en beheren het platform. De data blijft van Platform CO₂ Neutraal. Doorontwikkeling op basis van roadmap en periodieke afspraken.",
    recommended: true,
  },
  {
    tag: "Model B",
    title: "Steward-owned structuur op termijn",
    description:
      "Wanneer meerdere marktpartijen het platform gebruiken, past een steward-owned of stichting/BV-structuur. Governance wordt eerlijker ingericht, terwijl beheer professioneel betaald blijft.",
  },
  {
    tag: "Model C",
    title: "SaaS-model",
    description:
      "Wij nemen meer producteigenaarschap; Platform CO₂ Neutraal betaalt voor inrichting en gebruik. Interessant als het platform later ook aan andere partijen wordt aangeboden.",
  },
];

export type ManagementTier = {
  name: string;
  price: string;
  content: string;
  featured?: boolean;
};

export const managementTiers: ManagementTier[] = [
  {
    name: "Basisbeheer",
    price: "€ 750 / maand",
    content: "Hostingcontrole, updates, monitoring en beperkte support.",
  },
  {
    name: "Doorontwikkeling light",
    price: "€ 1.500 / maand",
    content: "Basisbeheer plus maandelijkse verbeteringen.",
    featured: true,
  },
  {
    name: "Productpartner",
    price: "€ 2.500 – € 4.000 / maand",
    content: "Actieve roadmap, optimalisatie, nieuwe features en kwartaalplanning.",
  },
];

/* Sectie: Aannames. */
export const assumptions: string[] = [
  "We bouwen een MVP en geen volledig nationaal marktplatform.",
  "Er is één primaire opdrachtgever voor feedback en besluitvorming.",
  "Platform CO₂ Neutraal levert tijdig input op proces, projectdata en certificaatvoorbeelden.",
  "SNK en FMF worden betrokken voor validatie, maar blokkeren de start van de eerste conceptfase niet.",
  "Integraties met externe systemen blijven in fase 1 beperkt tot import/export of eenvoudige koppelingen, tenzij API's stabiel beschikbaar zijn.",
  "De publieke projectlaag is compact: bedoeld voor presentatie, aanvraag en conversie, niet als volledige webshop.",
  "Complexe checkout, betaling, allocatie, refunds en retirement vallen buiten de eerste scope, tenzij anders besloten in de deep dive.",
  "Juridische teksten, voorwaarden en formele certificeringsvoorwaarden worden aangeleverd of extern gevalideerd.",
  "Branding en visuele identiteit worden praktisch doorvertaald, niet volledig opnieuw ontwikkeld.",
];

/* Sectie: Acceptatiecriteria. */
export const acceptanceCriteria: string[] = [
  "Gebruikers kunnen inloggen en rollen en rechten werken.",
  "Projecten kunnen worden aangemaakt, beheerd en statussen doorlopen.",
  "Documenten en notities kunnen worden opgeslagen per project.",
  "Verkoopkansen zijn te koppelen aan klanten en projecten.",
  "Verkochte volumes en certificaatinformatie zijn vast te leggen.",
  "Certificaten of aankoopbewijzen worden professioneel gegenereerd.",
  "Publieke projectpagina's presenteren projecten duidelijk.",
  "CTA's of aanvraagflows zijn meetbaar.",
  "Platform CO₂ Neutraal heeft helder overzicht van projecten, pipeline en opvolging.",
  "Het platform staat technisch klaar voor vervolgfases.",
];

/* Sectie: Risico's en beheersmaatregelen. */
export type Risk = { risk: string; measure: string };

export const risks: Risk[] = [
  {
    risk: "Scope wordt te groot",
    measure: "We werken met een harde MVP-definitie en parkeren vervolgideeën op de roadmap.",
  },
  {
    risk: "Stakeholders hebben verschillende wensen",
    measure: "We starten met Platform CO₂ Neutraal als primaire gebruiker en betrekken SNK/FMF gericht op validatie.",
  },
  {
    risk: "Integraties zijn complexer dan verwacht",
    measure: "We ontwerpen API-ready, maar starten waar nodig met import/export of handmatige validatiestappen.",
  },
  {
    risk: "Certificaatproces vraagt juridische keuzes",
    measure: "We scheiden de technische flow van de formele verantwoordelijkheid en leggen keuzes over merchant of record, retirement en geldigheid expliciet vast.",
  },
  {
    risk: "Te veel focus op techniek, te weinig op gebruik",
    measure: "We bouwen rondom concrete gebruikersflows: projectmanager, verkoper, beheerder, koper en partner.",
  },
];

/* Sectie: Vervolgstappen. */
export type NextStep = { n: number; title: string; body: string };

export const nextSteps: NextStep[] = [
  {
    n: 1,
    title: "Gezamenlijke deep dive",
    body: "We maken de customer journey, rollen, datavelden, statussen en MVP-scope definitief.",
  },
  {
    n: 2,
    title: "Gericht bouwen in iteraties",
    body: "We bouwen in korte iteraties en leveren tussentijds klikbare of werkende onderdelen op.",
  },
  {
    n: 3,
    title: "Valideren met SNK en FMF",
    body: "We betrekken partners op het moment dat er iets concreets ligt om op te reageren.",
  },
  {
    n: 4,
    title: "Livegang en doorontwikkeling",
    body: "We zetten het platform live, trainen gebruikers en bepalen samen de volgende fase.",
  },
];
