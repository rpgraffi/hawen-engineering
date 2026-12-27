type Block = string | string[];
export const pages: Record<string, string> = { risk: '/fmea-moderation', safety: '/funktionale-sicherheit', requirements: '/requirements-engineering', production: '/prozess-fmea' };
type Service = { id: string; title: string; blocks: Block[] };

export const tools: Record<string, string[]> = {
  risk: ['APIS IQ-RM PRO 6.0–8.0', 'PLATO', 'PLATO1', 'SCIO', 'medini analyze', 'IQS'],
  requirements: ['Polarion', 'Codebeamer', 'DOORS', 'Enterprise Architect'],
  moderation: ['Jira', 'SharePoint'],
};

export default {
  de: {
    title: 'FMEA, Sicherheitskonzepte, Training | HAWEN Engineering',
    description: 'Design- und Prozess-FMEA, FMEDA, FTA, DRBFM, Sicherheitskonzepte, Produktionsplanung nach IATF 16949 und Requirements Engineering. Mit Training und Coaching.',
    heading: 'Unsere Leistungen',
    intro: 'Profitieren Sie von unserer langjährigen Erfahrung als Moderator, Trainer und Coach.',
    toolsTitle: 'Unsere Tools',
    toolsText: 'Wir arbeiten in Ihrer Umgebung, mit den Programmen, die Ihr Team schon nutzt.',
    toolGroups: [
      ['risk', 'FMEA und Sicherheit', 'Risiken analysieren und Maßnahmen nachverfolgen.'],
      ['requirements', 'Anforderungen und Modelle', 'Anforderungen verwalten und Systeme beschreiben.'],
      ['moderation', 'Zusammenarbeit', 'Aufgaben und Dokumente im Team teilen.'],
    ],
    items: [
      { id: 'risk', title: 'Technische Risikoanalyse', blocks: [
        ['Maximal effiziente Moderation von Design- und Prozess-FMEAs', 'Empathisches Coaching von FMEA-Moderatoren', 'Auf Ihre Projekte angepasstes FMEA-Methodentraining', 'Individuelles FMEA-Moderatorentraining', 'Auf Ihre Wünsche angepasstes Tooltraining für APIS IQ-RM 6.0 – 8.0', 'Reverse FMEA', 'Erstellung von FMEDA, FTA und DRBFM'],
        'Wir bleiben für Sie kontinuierlich am Ball und unterstützen Sie mit neuesten Methodenkenntnissen nach AIAG und VDA Handbuch 2019, IATF 16949, ISO 21448 (SOTIF), IEC 61508 und ISO 26262:2018',
      ] },
      { id: 'production', title: 'Produktionsplanung', blocks: [
        'Wir helfen Ihnen bei der Planung Ihres Herstellungsprozesses zur Erfüllung der Anforderungen aus der IATF 16949',
        'Dabei sind „Besondere Merkmale“ unser Steckenpferd.',
        'Wir unterstützen Sie effektiv und nachvollziehbar bei der Erstellung von Produktionslenkungsplan, Arbeitsanweisungen und Prüfanweisungen, Instandhaltungsplänen etc.',
        'Industrie 4.0: Wir packen bei der Umsetzung tatkräftig mit an',
      ] },
      { id: 'safety', title: 'Funktionale Sicherheit', blocks: [
        'Auf Basis unserer vorher erstellten Technischen Risikoanalysen erstellen wir Ihnen fundierte und nachvollziehbare',
        ['Funktionale Sicherheitskonzepte', 'Technische Sicherheitskonzepte'],
      ] },
      { id: 'requirements', title: 'Requirements Engineering', blocks: [
        'Unter Berücksichtigung der Methoden für Technische Risikoanalysen und Funktionaler Sicherheitsaspekte unterstützen wir Sie methodenkompetent bei der',
        ['Anforderungsermittlung', 'Anforderungsspezifikation und -dokumentation (natürlichsprachlich/ UML)', 'Anforderungsüberprüfung', 'Anforderungsverwaltung'],
        'über alle Anforderungsebenen vom Kunden bis zum Lieferanten',
        'Wir bleiben für Sie kontinuierlich am Ball und bieten Ihnen neueste Methodenkenntnisse nach dem International Requirements Engineering Board',
      ] },
    ] as Service[],
  },
  en: {
    title: 'FMEA, Safety Concepts, Training | HAWEN Engineering',
    description: 'Design and process FMEA, FMEDA, FTA, DRBFM, safety concepts, production planning for IATF 16949 and requirements engineering. With training and coaching.',
    heading: 'Our services',
    intro: 'Take advantage of our many years of experience as a presenter, trainer and coach.',
    toolsTitle: 'Our tools',
    toolsText: 'We work in your environment, with the software your team already uses.',
    toolGroups: [
      ['risk', 'FMEA and safety', 'Analyze risks and track actions.'],
      ['requirements', 'Requirements and models', 'Manage requirements and describe systems.'],
      ['moderation', 'Collaboration', 'Share tasks and documents within the team.'],
    ],
    items: [
      { id: 'risk', title: 'Technical risk analysis', blocks: [
        ['Maximum efficient moderation of design and process FMEAs', 'Empathic coaching from FMEA moderators', 'FMEA method training tailored to your projects', 'Individual FMEA moderator training', 'Tool training for APIS IQ-RM 6.0 – 8.0 tailored to your needs', 'Reverse FMEA', 'FMEDA creation', 'FTA creation', 'DRBFM creation'],
        'We are always up to date for you and support you with the latest methodological knowledge in accordance with the AIAG and VDA Handbook 2019, IATF 16949, ISO 21448 (SOTIF), IEC 61508 and ISO 26262:2018',
      ] },
      { id: 'production', title: 'Production planning', blocks: [
        'We help you plan your manufacturing process to meet the requirements of IATF 16949',
        '“Special Characteristics” are our special skills.',
        'We provide you with effective and comprehensible support in the preparation of production management plans, work instructions and test instructions, maintenance plans, etc.',
        'Industry 4.0: We are actively involved in the implementation',
      ] },
      { id: 'safety', title: 'Functional safety', blocks: [
        'Based on our previously prepared technical risk analyses, we provide you with well-founded and comprehensible',
        ['Functional Safety Concepts', 'Technical Safety Concepts'],
      ] },
      { id: 'requirements', title: 'Requirements Engineering', blocks: [
        'Taking into account the methods for technical risk analyses and functional safety aspects, we provide you with methodological expertise in',
        ['Determination of requirements', 'Specification and documentation of requirements (textual/ UML)', 'Requirements Verification', 'Requirements Management'],
        'across all levels of requirements from the customer to the supplier',
        'We are always up to date for you and offer you the latest methodological knowledge in accordance with the International Requirements Engineering Board',
      ] },
    ] as Service[],
  },
};
