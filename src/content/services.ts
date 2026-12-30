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
    intro: 'Profitieren Sie von langjähriger Erfahrung in Moderation, Training und Coaching.',
    toolsTitle: 'Unsere Tools',
    toolsText: 'Wir arbeiten in Ihrer Systemumgebung, mit den Programmen, die Ihr Team bereits nutzt.',
    toolGroups: [
      ['risk', 'FMEA und Sicherheit', 'Risiken analysieren und Maßnahmen nachverfolgen.'],
      ['requirements', 'Anforderungen und Modelle', 'Anforderungen verwalten und Systeme beschreiben.'],
      ['moderation', 'Zusammenarbeit', 'Aufgaben und Dokumente im Team gemeinsam bearbeiten.'],
    ],
    items: [
      { id: 'risk', title: 'Technische Risikoanalyse', blocks: [
        ['Effiziente Moderation von Design- und Prozess-FMEAs', 'Unabhängige Reviews vorhandener FMEAs, auch von Lieferanten', 'Methodische Begleitung und Prüfung eigener FMEA-Tools, auch mit KI', 'Individuelles Coaching von FMEA-Moderatoren', 'FMEA-Methodentraining anhand Ihrer eigenen Projekte', 'FMEA-Moderatorentraining nach Ihrem Bedarf', 'Tooltraining für APIS IQ-RM 6.0 – 8.0, abgestimmt auf Ihre Anwendung', 'Reverse FMEA', 'Erstellung von FMEDA, FTA und DRBFM'],
        'Unsere Methodenkenntnisse halten wir kontinuierlich auf aktuellem Stand: AIAG & VDA FMEA-Handbuch (2019), IATF 16949, ISO 21448 (SOTIF), IEC 61508 und ISO 26262:2018.',
      ] },
      { id: 'production', title: 'Produktionsplanung', blocks: [
        'Wir unterstützen Sie dabei, Ihren Herstellungsprozess nach den Anforderungen der IATF 16949 zu planen.',
        'Besondere Merkmale gehören dabei zu unseren Kernkompetenzen.',
        'Produktionslenkungsplan, Arbeitsanweisungen, Prüfanweisungen und Instandhaltungspläne erarbeiten wir mit Ihnen effizient und nachvollziehbar.',
      ] },
      { id: 'safety', title: 'Funktionale Sicherheit', blocks: [
        'Auf Grundlage der technischen Risikoanalyse erstellen wir fundierte und nachvollziehbare Konzepte für Ihre Produkte:',
        ['Funktionale Sicherheitskonzepte', 'Technische Sicherheitskonzepte'],
      ] },
      { id: 'requirements', title: 'Requirements Engineering', blocks: [
        'Wir verbinden Requirements Engineering mit technischer Risikoanalyse und funktionaler Sicherheit. Dabei unterstützen wir Sie über alle Ebenen, vom Kunden bis zum Lieferanten:',
        ['Anforderungsermittlung', 'Spezifikation und Dokumentation von Anforderungen (natürlichsprachlich/UML)', 'Anforderungsüberprüfung', 'Anforderungsverwaltung'],
        'Grundlage sind die aktuellen Methoden des International Requirements Engineering Board (IREB).',
      ] },
    ] as Service[],
  },
  en: {
    title: 'FMEA, Safety Concepts, Training | HAWEN Engineering',
    description: 'Design and process FMEA, FMEDA, FTA, DRBFM, safety concepts, production planning for IATF 16949 and requirements engineering. With training and coaching.',
    heading: 'Our services',
    intro: 'Benefit from many years of experience in facilitation, training and coaching.',
    toolsTitle: 'Our tools',
    toolsText: 'We work in your system environment, with the software your team already uses.',
    toolGroups: [
      ['risk', 'FMEA and safety', 'Analyse risks and track actions.'],
      ['requirements', 'Requirements and models', 'Manage requirements and describe systems.'],
      ['moderation', 'Collaboration', 'Share tasks and documents within the team.'],
    ],
    items: [
      { id: 'risk', title: 'Technical risk analysis', blocks: [
        ['Efficient facilitation of design and process FMEAs', 'Independent reviews of existing FMEAs, including those from suppliers', 'Methodological support and review of your own FMEA tools, including AI-based tools', 'Individual coaching for FMEA facilitators', 'FMEA method training based on your own projects', 'FMEA facilitator training tailored to your needs', 'Tool training for APIS IQ-RM 6.0 – 8.0, matched to your application', 'Reverse FMEA', 'FMEDA creation', 'FTA creation', 'DRBFM creation'],
        'We keep our methodological knowledge continuously up to date: AIAG & VDA FMEA Handbook (2019), IATF 16949, ISO 21448 (SOTIF), IEC 61508 and ISO 26262:2018.',
      ] },
      { id: 'production', title: 'Production planning', blocks: [
        'We help you plan your manufacturing process in line with the requirements of IATF 16949.',
        'Special characteristics are among our core competencies.',
        'We develop control plans, work instructions, test instructions and maintenance plans with you, efficiently and traceably.',
      ] },
      { id: 'safety', title: 'Functional safety', blocks: [
        'On the basis of the technical risk analysis, we create well-founded and traceable concepts for your products:',
        ['Functional safety concepts', 'Technical safety concepts'],
      ] },
      { id: 'requirements', title: 'Requirements Engineering', blocks: [
        'We combine requirements engineering with technical risk analysis and functional safety. We support you across all levels, from customer to supplier:',
        ['Requirements elicitation', 'Requirements specification and documentation (natural language/UML)', 'Requirements verification', 'Requirements management'],
        'Our work is based on the current methods of the International Requirements Engineering Board (IREB).',
      ] },
    ] as Service[],
  },
};
