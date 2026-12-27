import type { Lang } from '../i18n';

export interface CaseStudy {
  id: string;
  status: 'draft' | 'approved';
  art: string;
  title: string;
  period: string;
  system: string;
  text: string;
  role: string;
  method: string[];
  outcome?: string;
}

const cases: Record<Lang, CaseStudy[]> = {
  de: [
    {
      id: 'software-aktuator', status: 'approved', art: 'software', title: 'Software-FMEA für einen intelligenten Aktuator', period: '2025, drei Monate', system: 'Aktuator mit eigener Software',
      text: 'Moderation der Software-FMEA, verbunden mit der funktionalen Sicherheit und der Entwicklung der Software.',
      role: 'Moderation, Unterstützung bei funktionaler Sicherheit, Softwarearchitektur und Detaildesign', method: ['Software-FMEA', 'FMEA-MSR'],
      outcome: 'Softwarefehler, Überwachung und Sicherheitsanforderungen wurden gemeinsam betrachtet. So ließen sich Lücken schon in der Architektur schließen statt erst im Test.',
    },
    {
      id: 'batterie-elektrofahrzeug', status: 'approved', art: 'design', title: 'System-FMEA für Batterien in Elektrofahrzeugen', period: '2021 bis 2025', system: 'Batteriesystem mit Steuerung für mehrere Batteriepakete',
      text: 'Begleitung über vier Jahre, vom System über die Überwachung im Betrieb bis zu den Besonderen Merkmalen.',
      role: 'Moderation', method: ['System-FMEA', 'Design-FMEA', 'FMEA-MSR', 'Prozess-FMEA', 'Besondere Merkmale'],
      outcome: 'Eine durchgängige Analyse, von der Design-FMEA bis zur Prozess-FMEA. Besondere Merkmale waren früh bekannt und konnten in der Fertigung gezielt abgesichert werden.',
    },
    {
      id: 'sensoren-fahrerassistenz', status: 'approved', art: 'safety', title: 'Radar, LiDAR, Kameras und Steuergeräte', period: 'Seit 2014', system: 'Sensoren und Steuergeräte für Fahrerassistenz',
      text: 'FMEA-Moderation für Sensoren und Steuergeräte, auf die sich Assistenzsysteme verlassen.',
      role: 'Moderation', method: ['System-FMEA', 'FMEA-MSR'],
      outcome: 'Lessons Learned flossen beim selben Kunden in die nächsten Projekte ein. Neue FMEAs waren dadurch schneller vorbereitet, und die Daten jedes Kunden blieben getrennt.',
    },
    {
      id: 'training-drei-standorte', status: 'approved', art: 'training', title: 'Prozess-FMEA-Training an drei Standorten', period: '2019, je fünf Tage', system: 'Fertigung an drei Standorten',
      text: 'Methode, Software und Moderation in einem Training, an jedem Standort fünf Tage.',
      role: 'Training', method: ['Methodentraining', 'Tooltraining', 'Training für Moderatoren'],
      outcome: 'Alle drei Standorte arbeiten nach derselben Methode und können ihre Prozess-FMEAs selbst moderieren.',
    },
    {
      id: 'anzeigesysteme-lieferkette', status: 'approved', art: 'display', title: 'Anzeigesysteme entlang der Lieferkette', period: 'Seit 2021', system: 'Anzeigesysteme und ihre Steuergeräte',
      text: 'FMEAs für OEM und Lieferanten erstellt und die Lieferantenqualität geprüft, für die Anzeigen selbst und ihre Steuergeräte.',
      role: 'Erstellung der FMEAs für OEM und Lieferanten, Prüfung der Lieferantenqualität', method: ['Schnittstellen-FMEA', 'Besondere Merkmale'],
      outcome: 'Fehler an den Schnittstellen werden früh sichtbar. OEM und Lieferanten arbeiten mit denselben Anforderungen und Besonderen Merkmalen.',
    },
    {
      id: 'lieferantenqualitaet', status: 'approved', art: 'requirements', title: 'Lieferantenqualität verbessern', period: 'Laufend', system: 'Zugelieferte Systeme, Bauteile, Software und Prozesse',
      text: 'Regelmäßige Prüfung von Lieferanten-FMEAs, von Design und Software über Monitoring bis zum Prozess.',
      role: 'Fachliche Prüfung', method: ['Design-FMEA', 'Software-FMEA', 'FMEA-MSR', 'Prozess-FMEA'],
      outcome: 'Lücken in den Analysen werden sichtbar, bevor Teile in Serie gehen. Lieferanten wissen genau, was sie nachbessern müssen.',
    },
  ],
  en: [
    {
      id: 'software-aktuator', status: 'approved', art: 'software', title: 'Software FMEA for a smart actuator', period: '2025, three months', system: 'Actuator with its own software',
      text: 'Moderation of the software FMEA, connected with functional safety and software development.',
      role: 'Moderation, support with functional safety, software architecture and detailed design', method: ['Software FMEA', 'FMEA-MSR'],
      outcome: 'Software faults, monitoring and safety requirements were looked at together. Gaps could be closed in the architecture instead of during testing.',
    },
    {
      id: 'batterie-elektrofahrzeug', status: 'approved', art: 'design', title: 'System FMEA for electric vehicle batteries', period: '2021 to 2025', system: 'Battery system with a controller for several battery packs',
      text: 'Four years of support, from the system and its monitoring in operation to special characteristics.',
      role: 'Moderation', method: ['System FMEA', 'Design FMEA', 'FMEA-MSR', 'Process FMEA', 'Special characteristics'],
      outcome: 'One continuous analysis, from the design FMEA to the process FMEA. Special characteristics were known early and could be controlled in manufacturing.',
    },
    {
      id: 'sensoren-fahrerassistenz', status: 'approved', art: 'safety', title: 'Radar, LiDAR, cameras and control units', period: 'Since 2014', system: 'Sensors and control units for driver assistance',
      text: 'FMEA moderation for the sensors and control units that assistance systems rely on.',
      role: 'Moderation', method: ['System FMEA', 'FMEA-MSR'],
      outcome: 'Lessons learned went into the next projects for the same customer. New FMEAs were prepared faster, and the data of each customer stayed separate.',
    },
    {
      id: 'training-drei-standorte', status: 'approved', art: 'training', title: 'Process FMEA training at three sites', period: '2019, five days each', system: 'Manufacturing at three sites',
      text: 'Method, software and moderation in one training, five days at each site.',
      role: 'Training', method: ['Method training', 'Tool training', 'Moderator training'],
      outcome: 'All three sites follow the same method and can moderate their process FMEAs themselves.',
    },
    {
      id: 'anzeigesysteme-lieferkette', status: 'approved', art: 'display', title: 'Display systems along the supply chain', period: 'Since 2021', system: 'Display systems and their control units',
      text: 'FMEAs created for the OEM and for suppliers, plus supplier quality reviews, for the displays themselves and their control units.',
      role: 'Creating FMEAs for the OEM and suppliers, reviewing supplier quality', method: ['Interface FMEA', 'Special characteristics'],
      outcome: 'Failures at the interfaces become visible early. OEM and suppliers work with the same requirements and special characteristics.',
    },
    {
      id: 'lieferantenqualitaet', status: 'approved', art: 'requirements', title: 'Improving supplier quality', period: 'Ongoing', system: 'Supplied systems, components, software and processes',
      text: 'Regular reviews of supplier FMEAs, from design and software to monitoring and process.',
      role: 'Technical review', method: ['Design FMEA', 'Software FMEA', 'FMEA-MSR', 'Process FMEA'],
      outcome: 'Gaps in the analyses become visible before parts go into series production. Suppliers know exactly what they need to improve.',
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
    labels: { system: 'Produkt', role: 'Aufgabe', method: 'Methode', outcome: 'Nutzen für den Kunden', more: 'Projekt ansehen' },
    voices: 'Stimmen aus Projekten',
  },
  en: {
    title: 'References and FMEA Projects | HAWEN Engineering',
    description: 'Customers, project examples and feedback on FMEA moderation, FMEA training and functional safety with Hariet Wennmacher.',
    heading: 'References', lead: 'More than 200 projects for over 80 customers, mainly in automotive and industry.',
    casesTitle: 'Examples from practice', casesText: 'We show projects without names, because the risks of our customers stay confidential.',
    labels: { system: 'Product', role: 'Role', method: 'Method', outcome: 'Benefit for the customer', more: 'View project' },
    voices: 'Feedback from projects',
  },
};
