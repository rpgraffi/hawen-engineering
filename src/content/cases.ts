import type { Lang } from '../i18n';

export interface CaseStudy {
  id: string;
  status: 'draft' | 'approved';
  art: string;
  title: string;
  industry: string;
  system: string;
  problem: string;
  scope: string;
  role: string;
  method: string[];
  standards: string[];
  software: string[];
  challenge: string;
  approach: string;
  deliverables: string[];
  outcome: string;
  quote?: number;
}

const cases: Record<Lang, CaseStudy[]> = {
  de: [
    {
      id: 'hochvoltbatterie', status: 'draft', art: 'design', title: 'System-FMEA für eine Hochvoltbatterie', industry: 'Automotive', system: 'Hochvoltbatterie für Pkw',
      problem: 'Mechanik, Elektronik und Zellchemie wurden in getrennten Teams betrachtet. An den Schnittstellen fehlte ein gemeinsames Bild der Risiken.',
      scope: 'System-FMEA mit Schnittstellen zu Kühlung, Fahrzeug und Ladesystem', role: 'Moderation, Aufbau der Struktur und Dokumentation',
      method: ['Design-FMEA', 'FMEA-MSR'], standards: ['AIAG und VDA Handbuch', 'ISO 26262'], software: ['APIS IQ'],
      challenge: 'Fünf Fachbereiche an drei Standorten mit eigenen Begriffen', approach: 'Start vor Ort mit einem gemeinsamen Blockdiagramm, danach kurze Termine online mit wechselnden Fachleuten',
      deliverables: ['System-FMEA', 'Liste der Schnittstellenrisiken', 'Maßnahmenplan'], outcome: 'Offene Schnittstellen wurden vor dem Bau der Prototypen geklärt.',
    },
    {
      id: 'steuergeraet', status: 'draft', art: 'safety', title: 'Software-FMEA für Fahrerassistenz', industry: 'Automotive', system: 'Steuergerät für ein Assistenzsystem',
      problem: 'Eine komplexe Software sollte systematisch auf mögliche Fehler geprüft werden, passend zum Sicherheitskonzept.',
      scope: 'Software-FMEA auf Architekturebene', role: 'Moderation und Abgleich mit den Sicherheitsanforderungen',
      method: ['Software-FMEA', 'FTA'], standards: ['ISO 26262', 'ISO 21448'], software: ['medini analyze'],
      challenge: 'Viele Funktionen, wenig Zeit und hohe Tiefe im Detail', approach: 'Auswahl der sicherheitsrelevanten Funktionen, danach Fehlernetze entlang der Datenwege',
      deliverables: ['Software-FMEA', 'Abgleich mit dem Fehlerbaum'], outcome: 'Das Team ergänzte fehlende Überwachungen und konnte ihre Wirkung begründen.',
    },
    {
      id: 'moderatoren', status: 'draft', art: 'training', title: 'Eigene Moderatoren für ein internationales Team', industry: 'Industrie', system: 'FMEA-Organisation mit mehreren Standorten',
      problem: 'Jeder Standort arbeitete anders. Ergebnisse ließen sich kaum vergleichen.',
      scope: 'Training für Moderatoren und Coaching in echten Projekten', role: 'Trainerin und Coach',
      method: ['Methodentraining', 'Moderationstraining', 'Coaching'], standards: ['AIAG und VDA Handbuch'], software: ['APIS IQ'],
      challenge: 'Verschiedene Sprachen, Zeitzonen und Vorkenntnisse', approach: 'Training auf Englisch, danach Begleitung der ersten eigenen Workshops',
      deliverables: ['Trainingsunterlagen', 'Gemeinsame Vorlagen', 'Rückmeldung je Moderator'], outcome: 'Die Standorte nutzen eine Struktur und moderieren ihre FMEAs selbst.',
    },
  ],
  en: [
    {
      id: 'hochvoltbatterie', status: 'draft', art: 'design', title: 'System FMEA for a high-voltage battery', industry: 'Automotive', system: 'High-voltage battery for passenger cars',
      problem: 'Mechanics, electronics and cell chemistry were looked at by separate teams. A shared view of the risks at the interfaces was missing.',
      scope: 'System FMEA with interfaces to cooling, vehicle and charging system', role: 'Moderation, structure and documentation',
      method: ['Design FMEA', 'FMEA-MSR'], standards: ['AIAG and VDA Handbook', 'ISO 26262'], software: ['APIS IQ'],
      challenge: 'Five departments at three locations, each with its own terms', approach: 'Start on site with a shared block diagram, then short online sessions with changing experts',
      deliverables: ['System FMEA', 'List of interface risks', 'Action plan'], outcome: 'Open interfaces were clarified before the prototypes were built.',
    },
    {
      id: 'steuergeraet', status: 'draft', art: 'safety', title: 'Software FMEA for driver assistance', industry: 'Automotive', system: 'Control unit for an assistance system',
      problem: 'Complex software had to be checked systematically for possible failures, in line with the safety concept.',
      scope: 'Software FMEA at architecture level', role: 'Moderation and alignment with the safety requirements',
      method: ['Software FMEA', 'FTA'], standards: ['ISO 26262', 'ISO 21448'], software: ['medini analyze'],
      challenge: 'Many functions, little time and a high level of detail', approach: 'Selection of the safety-related functions, then failure nets along the data paths',
      deliverables: ['Software FMEA', 'Alignment with the fault tree'], outcome: 'The team added missing monitoring functions and could explain their effect.',
    },
    {
      id: 'moderatoren', status: 'draft', art: 'training', title: 'In-house moderators for an international team', industry: 'Industry', system: 'FMEA organization with several locations',
      problem: 'Every location worked differently. Results were hard to compare.',
      scope: 'Moderator training and coaching in real projects', role: 'Trainer and coach',
      method: ['Method training', 'Moderation training', 'Coaching'], standards: ['AIAG and VDA Handbook'], software: ['APIS IQ'],
      challenge: 'Different languages, time zones and levels of experience', approach: 'Training in English, followed by support in the first workshops of their own',
      deliverables: ['Training material', 'Shared templates', 'Feedback for every moderator'], outcome: 'All locations use one structure and moderate their own FMEAs.',
    },
  ],
};

export const live = process.env.VERCEL_ENV === 'production';
export const casesFor = (lang: Lang) => cases[lang].filter((item) => !live || item.status === 'approved');

export const references = {
  de: {
    title: 'Referenzen und FMEA-Projekte | HAWEN Engineering',
    description: 'Kunden, Projektbeispiele und Stimmen zu FMEA-Moderation, FMEA-Training und funktionaler Sicherheit mit Hariet Wennmacher.',
    heading: 'Referenzen', lead: 'Mehr als 200 Projekte für über 80 Kunden, vor allem in Automotive und Industrie.',
    casesTitle: 'Beispiele aus der Praxis', casesText: 'Projekte zeigen wir ohne Namen, denn Risiken unserer Kunden bleiben vertraulich.',
    labels: { industry: 'Branche', scope: 'Umfang', role: 'Rolle', challenge: 'Herausforderung', approach: 'Vorgehen', method: 'Methode', standards: 'Normen', software: 'Software', deliverables: 'Ergebnis', outcome: 'Wirkung', more: 'Projekt ansehen' },
    voices: 'Stimmen aus Projekten',
  },
  en: {
    title: 'References and FMEA Projects | HAWEN Engineering',
    description: 'Customers, project examples and feedback on FMEA moderation, FMEA training and functional safety with Hariet Wennmacher.',
    heading: 'References', lead: 'More than 200 projects for over 80 customers, mainly in automotive and industry.',
    casesTitle: 'Examples from practice', casesText: 'We show projects without names, because the risks of our customers stay confidential.',
    labels: { industry: 'Industry', scope: 'Scope', role: 'Role', challenge: 'Challenge', approach: 'Approach', method: 'Method', standards: 'Standards', software: 'Software', deliverables: 'Deliverables', outcome: 'Outcome', more: 'View project' },
    voices: 'Feedback from projects',
  },
};
