type Block = string | string[];
type Service = { id: string; title: string; caption: string; blocks: Block[] };

export const tools = ['APIS IQ RM PRO 6.0-7.0', 'CODEBEAMER', 'PLATO: SCIO / 1', 'DOORS', 'ENTERPRISE ARCHITECT', 'IQS', 'MEDINI ANALYZE'];

export default {
  de: {
    title: 'Unsere Leistungen | HAWEN Engineering',
    description: 'Technische Risikoanalyse, FMEA, FMEDA, FTA, DRBFM, Produktionsplanung, Funktionale Sicherheit und Requirements Engineering.',
    heading: 'Unsere Leistungen',
    introHtml: 'Profitieren Sie von unserer langjährigen Erfahrung als <span class="text-accent-color">Moderator, Trainer</span> und <span class="text-accent-color">Coach</span>.',
    toolsLabel: 'Programme',
    toolsTitle: 'Unsere Tool Skills',
    items: [
      { id: 'risk', title: 'Technische Risikoanalyse', caption: 'Unsere Leistungen im Bereich Risikoanalyse', blocks: [
        ['Maximal effiziente Moderation von Design und Prozess FMEAs', 'Empathisches Coaching von FMEA Moderatoren', 'Auf Ihre Projekte angepasstes FMEA Methodentraining', 'Individuelles FMEA Moderatorentraining', 'Auf Ihre Wünsche angepasstes Tooltraining für APIS IQ RM 6.0 – 7.0', 'Reverse FMEA', 'FMEDA Erstellung', 'FTA Erstellung', 'DRBFM Erstellung'],
        'Wir bleiben für Sie kontinuierlich am Ball und unterstützen Sie mit neuesten Methodenkenntnissen nach VDA/ AIAG Handbuch 2019, ISO/TS 16949, ISO/PAS 21448:2019 (Sotif), IEC 61508 und ISO 26262, 2018',
      ] },
      { id: 'production', title: 'Produktionsplanung', caption: 'Unsere Leistungen im Bereich Produktionsplanung', blocks: [
        'Wir helfen Ihnen bei der Planung Ihres Herstellungsprozesses zur Erfüllung der Anforderungen aus der IATF 16949',
        'Dabei sind „Besondere Merkmale“ unser Steckenpferd.',
        'Wir unterstützen Sie effektiv und nachvollziehbar bei der Erstellung von Produktionslenkungsplan, Arbeitsanweisungen und Prüfanweisungen, Instandhaltungsplänen etc.',
        'Industrie 4.0: Wir packen bei der Umsetzung tatkräftig mit an',
      ] },
      { id: 'safety', title: 'Funktionale Sicherheit', caption: 'Unsere Leistungen im Bereich Funktionale Sicherheit', blocks: [
        'Auf Basis unserer vorher erstellter Technischer Risikoanalysen erstellen wir Ihnen fundierte und nachvollziehbare',
        ['Funktionale Sicherheitskonzepte', 'Technische Sicherheitskonzepte'],
      ] },
      { id: 'requirements', title: 'Requirements Engineering', caption: 'Unsere Leistungen für Requirements Engineering', blocks: [
        'Unter Berücksichtigung der Methoden für Technische Risikoanalysen und Funktionaler Sicherheitsaspekte unterstützen wir Sie methodenkompetent bei der',
        ['Anforderungsermittlung', 'Anforderungsspezifikation und -dokumentation (natürlichsprachlich/ UML)', 'Anforderungsüberprüfung', 'Anforderungsverwaltung'],
        'über alle Anforderungsebenen vom Kunden bis zum Lieferanten',
        'Wir bleiben für Sie kontinuierlich am Ball und bieten Ihnen neueste Methodenkenntnisse nach dem International Requirements Engineering Board',
      ] },
    ] as Service[],
  },
  en: {
    title: 'Our services | HAWEN Engineering',
    description: 'We provide technical risk analyses, FMEA, FMEDA, FTA, DRBFM, Functional Safety Engineering, Requirements Engineering and much more.',
    heading: 'Our services',
    introHtml: 'Take advantage of our many years of experience as a <span class="text-accent-color">presenter, trainer</span> and <span class="text-accent-color">coach</span>.',
    toolsLabel: 'Programs',
    toolsTitle: 'Our tool skills',
    items: [
      { id: 'risk', title: 'Technical risk analysis', caption: 'Our services in the area of risk analysis', blocks: [
        ['Maximum efficient moderation of design and process FMEAs', 'Empathic coaching from FMEA moderators', 'FMEA method training tailored to your projects', 'Individual FMEA moderator training', 'Tool training for APIS IQ RM 6.0 — 7.0 tailored to your needs', 'Reverse FMEA', 'FMEDA creation', 'FTA creation', 'DRBFM creation'],
        'We are always up to date for you and support you with the latest methodological knowledge in accordance with VDA/ AIAG Handbook 2019, ISO/TS 16949, ISO/PAS 21448:2019 (Sotif), IEC 61508 and ISO 26262, 2018',
      ] },
      { id: 'production', title: 'Production planning', caption: 'Our services in the area of production planning', blocks: [
        'We help you plan your manufacturing process to meet the requirements of IATF 16949',
        '“Special Characteristics” are our special skills.',
        'We provide you with effective and comprehensible support in the preparation of production management plans, work instructions and test instructions, maintenance plans, etc.',
        'Industry 4.0: We are actively involved in the implementation',
      ] },
      { id: 'safety', title: 'Functional safety', caption: 'Our services in the area of functional safety', blocks: [
        'Based on our previously prepared technical risk analyses, we provide you with well-founded and comprehensible',
        ['Functional Safety Concepts', 'Technical Safety Concepts'],
      ] },
      { id: 'requirements', title: 'Requirements Engineering', caption: 'Our services for Requirements Engineering', blocks: [
        'Taking into account the methods for technical risk analyses and functional safety aspects, we provide you with methodological expertise in',
        ['Determination of requirements', 'Specification and documentation of requirements (textual/ UML)', 'Requirements Verification', 'Requirements Management'],
        'across all levels of requirements from the customer to the supplier',
        'We are always up to date for you and offer you the latest methodological knowledge in accordance with the International Requirements Engineering Board',
      ] },
    ] as Service[],
  },
};
