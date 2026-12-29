import type { Lang } from '../i18n';

export interface CaseStudy {
  id: string;
  status: 'draft' | 'approved';
  art: string;
  title: string;
  system: string;
  text: string;
  role: string;
  method: string[];
  outcome?: string;
}

const cases: Record<Lang, CaseStudy[]> = {
  de: [
    {
      id: 'software-aktuator', status: 'approved', art: 'software', title: 'Software-FMEA für einen intelligenten Aktuator', system: 'Aktuator mit eigener Software',
      text: 'Moderation der Software-FMEA, eng verzahnt mit funktionaler Sicherheit und Softwareentwicklung.',
      role: 'Moderation, Unterstützung bei funktionaler Sicherheit, Softwarearchitektur und Detaildesign', method: ['Software-FMEA', 'FMEA-MSR'],
      outcome: 'Softwarefehler, Überwachung und Sicherheitsanforderungen wurden gemeinsam betrachtet. Lücken ließen sich so bereits in der Architektur schließen statt erst im Test.',
    },
    {
      id: 'batterie-elektrofahrzeug', status: 'approved', art: 'design', title: 'System-FMEA für Batterien in Elektrofahrzeugen', system: 'Batteriesystem mit Steuerung für mehrere Batteriepakete',
      text: 'Begleitung über vier Jahre, vom Gesamtsystem über die Überwachung im Betrieb bis zu den Besonderen Merkmalen.',
      role: 'Moderation', method: ['System-FMEA', 'Design-FMEA', 'FMEA-MSR', 'Prozess-FMEA', 'Besondere Merkmale'],
      outcome: 'Eine durchgängige Analyse von der Design- bis zur Prozess-FMEA. Besondere Merkmale waren früh bekannt und ließen sich in der Fertigung gezielt absichern.',
    },
    {
      id: 'sensoren-fahrerassistenz', status: 'approved', art: 'safety', title: 'Radar, LiDAR, Kameras und Steuergeräte', system: 'Sensoren und Steuergeräte für Fahrerassistenz',
      text: 'FMEA-Moderation für Sensoren und Steuergeräte, auf die Assistenzsysteme angewiesen sind.',
      role: 'Moderation', method: ['System-FMEA', 'FMEA-MSR'],
      outcome: 'Lessons Learned flossen beim selben Kunden in Folgeprojekte ein. Neue FMEAs waren dadurch schneller vorbereitet, während die Daten jedes Kunden getrennt blieben.',
    },
    {
      id: 'fmeda-kameras', status: 'approved', art: 'camera', title: 'FMEDA für mehrere Kameravarianten', system: 'Kameras für Fahrerassistenz',
      text: 'Eigenständige FMEDA für jede Variante, mit Blick auf Ausfallraten, Diagnose und Sicherheitsziele.',
      role: 'Erstellung und Moderation', method: ['FMEDA'],
      outcome: 'Für jede Variante ist nachgewiesen, dass die erforderlichen Diagnosedeckungsgrade erreicht und die Vorgaben der Sicherheitsziele an die Hardware erfüllt sind.',
    },
    {
      id: 'dfa-steuergeraet', status: 'approved', art: 'dependency', title: 'DFA für ein Steuergerätesystem', system: 'Steuergerätesystem mit mehreren ECUs und Sicherheitsanforderungen',
      text: 'Von der Methodik bis zum Ergebnis: Entwicklung des Vorgehens und Durchführung der DFA auf Ebene von System, Hardware und Software.',
      role: 'Entwicklung der Methodik und der Vorlagen, fachliche Ausarbeitung und Moderation der Analyse', method: ['DFA'],
      outcome: 'Ein einheitliches Vorgehen für alle drei Ebenen. Kritische Abhängigkeiten sind priorisiert, Maßnahmen zugeordnet und verbleibende Risiken klar benannt.',
    },
    {
      id: 'training-drei-standorte', status: 'approved', art: 'training', title: 'Prozess-FMEA-Training an drei Standorten', system: 'Fertigung an drei Standorten',
      text: 'Methode, Software und Moderation in einem durchgängigen Training, fünf Tage je Standort.',
      role: 'Training', method: ['Methodentraining', 'Tooltraining', 'Training für Moderatoren'],
      outcome: 'Alle drei Standorte arbeiten nach einer einheitlichen Methode und können ihre Prozess-FMEAs eigenständig moderieren.',
    },
    {
      id: 'training-luftfahrt', status: 'approved', art: 'plane', title: 'Design-FMEA-Training für die Luftfahrt', system: 'Komponente für die Luftfahrt',
      text: 'Training für Entwicklung und Qualität bei einem Zulieferer der Luftfahrt, direkt an einem eigenen Produkt.',
      role: 'Training', method: ['Design-FMEA', 'Methodentraining'],
      outcome: 'Das Unternehmen hat eigene Methodenkompetenz aufgebaut, und das Team kennt die Design-FMEA aus der Anwendung am eigenen Produkt.',
    },
    {
      id: 'anzeigesysteme-lieferkette', status: 'approved', art: 'display', title: 'Anzeigesysteme entlang der Lieferkette', system: 'Anzeigesysteme und ihre Steuergeräte',
      text: 'FMEAs für OEM und Lieferanten sowie Prüfung der Lieferantenqualität, für Anzeigen und zugehörige Steuergeräte.',
      role: 'Erstellung der FMEAs für OEM und Lieferanten, Prüfung der Lieferantenqualität', method: ['Schnittstellen-FMEA', 'Besondere Merkmale'],
      outcome: 'Schnittstellenfehler werden frühzeitig sichtbar. OEM und Lieferanten arbeiten auf Basis derselben Anforderungen und Besonderen Merkmale.',
    },
    {
      id: 'lieferantenqualitaet', status: 'approved', art: 'requirements', title: 'Lieferantenqualität verbessern', system: 'Zugelieferte Systeme, Bauteile, Software und Prozesse',
      text: 'Regelmäßige Prüfung von Lieferanten-FMEAs, von Design und Software über Monitoring bis zum Prozess.',
      role: 'Fachliche Prüfung', method: ['Design-FMEA', 'Software-FMEA', 'FMEA-MSR', 'Prozess-FMEA'],
      outcome: 'Lücken in den Analysen werden erkannt, bevor Teile in Serie gehen. Lieferanten wissen genau, wo Nachbesserungsbedarf besteht.',
    },
    {
      id: 'notfallmedikamente-arztpraxis', status: 'approved', art: 'medication', title: 'Notfallmedikamente in der Arztpraxis', system: 'Logistik für Notfallmedikamente',
      text: 'FMEA zur Logistik der Notfallmedikamente, gemeinsam mit Arzt und Praxisteam. Vorab wurde das Team zum Thema geschult.',
      role: 'Schulung und Moderation', method: ['Prozess-FMEA'],
      outcome: 'Die Maßnahmen zur Optimierung des Logistikprozesses wurden umgesetzt, damit das Praxisteam im Notfall schnell handeln kann.',
    },
  ],
  en: [
    {
      id: 'software-aktuator', status: 'approved', art: 'software', title: 'Software FMEA for a smart actuator', system: 'Actuator with its own software',
      text: 'Facilitation of the software FMEA, closely integrated with functional safety and software development.',
      role: 'Facilitation, support with functional safety, software architecture and detailed design', method: ['Software FMEA', 'FMEA-MSR'],
      outcome: 'Software faults, monitoring and safety requirements were considered together. Gaps could be closed at the architecture stage rather than during testing.',
    },
    {
      id: 'batterie-elektrofahrzeug', status: 'approved', art: 'design', title: 'System FMEA for electric vehicle batteries', system: 'Battery system with a controller for several battery packs',
      text: 'Four years of support, from the overall system and its monitoring in operation to special characteristics.',
      role: 'Facilitation', method: ['System FMEA', 'Design FMEA', 'FMEA-MSR', 'Process FMEA', 'Special characteristics'],
      outcome: 'One continuous analysis from design to process FMEA. Special characteristics were known early and could be controlled specifically in manufacturing.',
    },
    {
      id: 'sensoren-fahrerassistenz', status: 'approved', art: 'safety', title: 'Radar, LiDAR, cameras and control units', system: 'Sensors and control units for driver assistance',
      text: 'FMEA facilitation for the sensors and control units that assistance systems rely on.',
      role: 'Facilitation', method: ['System FMEA', 'FMEA-MSR'],
      outcome: 'Lessons learned fed into follow-up projects for the same customer. New FMEAs were prepared faster, while the data of each customer remained separate.',
    },
    {
      id: 'fmeda-kameras', status: 'approved', art: 'camera', title: 'FMEDA for several camera variants', system: 'Cameras for driver assistance',
      text: 'A separate FMEDA for each variant, covering failure rates, diagnostics and safety goals.',
      role: 'Creation and facilitation', method: ['FMEDA'],
      outcome: 'For each variant, there is evidence that the required diagnostic coverage is achieved and that the hardware meets the requirements of the safety goals.',
    },
    {
      id: 'dfa-steuergeraet', status: 'approved', art: 'dependency', title: 'DFA for an ECU system', system: 'System with several ECUs and safety requirements',
      text: 'From method to result: development of the approach and execution of the DFA at system, hardware and software level.',
      role: 'Development of the method and templates, technical preparation and facilitation of the analysis', method: ['DFA'],
      outcome: 'One consistent approach for all three levels. Critical dependencies are prioritized, measures are assigned and remaining risks are clearly identified.',
    },
    {
      id: 'training-drei-standorte', status: 'approved', art: 'training', title: 'Process FMEA training at three sites', system: 'Manufacturing at three sites',
      text: 'Method, software and facilitation in one integrated training, five days at each site.',
      role: 'Training', method: ['Method training', 'Tool training', 'Facilitator training'],
      outcome: 'All three sites work to a uniform method and can facilitate their process FMEAs independently.',
    },
    {
      id: 'training-luftfahrt', status: 'approved', art: 'plane', title: 'Design FMEA training for aviation', system: 'Component for aviation',
      text: 'Training for the development and quality teams of an aviation supplier, working directly on one of their own products.',
      role: 'Training', method: ['Design FMEA', 'Method training'],
      outcome: 'The company built up its own method expertise, and the team knows design FMEA from applying it to its own product.',
    },
    {
      id: 'anzeigesysteme-lieferkette', status: 'approved', art: 'display', title: 'Display systems along the supply chain', system: 'Display systems and their control units',
      text: 'FMEAs for the OEM and suppliers as well as supplier quality reviews, for displays and the associated control units.',
      role: 'Creating FMEAs for the OEM and suppliers, reviewing supplier quality', method: ['Interface FMEA', 'Special characteristics'],
      outcome: 'Interface failures become visible early. OEM and suppliers work on the basis of the same requirements and special characteristics.',
    },
    {
      id: 'lieferantenqualitaet', status: 'approved', art: 'requirements', title: 'Improving supplier quality', system: 'Supplied systems, components, software and processes',
      text: 'Regular reviews of supplier FMEAs, from design and software to monitoring and process.',
      role: 'Technical review', method: ['Design FMEA', 'Software FMEA', 'FMEA-MSR', 'Process FMEA'],
      outcome: 'Gaps in the analyses are identified before parts go into series production. Suppliers know exactly where improvement is needed.',
    },
    {
      id: 'notfallmedikamente-arztpraxis', status: 'approved', art: 'medication', title: 'Emergency medication in a medical practice', system: 'Logistics for emergency medication',
      text: 'FMEA of the logistics for emergency medication, together with the doctor and the practice team. The team received training on the topic beforehand.',
      role: 'Training and facilitation', method: ['Process FMEA'],
      outcome: 'The actions to optimize the logistics process were implemented so that the practice team can act quickly in an emergency.',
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
    casesTitle: 'Beispiele aus der Praxis', casesText: 'Unsere Projektbeispiele sind anonymisiert, denn die Risiken unserer Kunden bleiben vertraulich.',
    labels: { system: 'Produkt', role: 'Aufgabe', method: 'Methode', outcome: 'Nutzen für den Kunden', more: 'Projekt ansehen' },
    voices: 'Stimmen aus Projekten',
    moreVoices: 'Weitere Stimmen anzeigen',
  },
  en: {
    title: 'References and FMEA Projects | HAWEN Engineering',
    description: 'Customers, project examples and feedback on FMEA facilitation, FMEA training and functional safety with Hariet Wennmacher.',
    heading: 'References', lead: 'More than 200 projects for over 80 customers, mainly in automotive and industry.',
    casesTitle: 'Project examples', casesText: 'Our project examples are anonymized, because the risks of our customers remain confidential.',
    labels: { system: 'Product', role: 'Role', method: 'Method', outcome: 'Benefit for the customer', more: 'View project' },
    voices: 'Feedback from projects',
    moreVoices: 'Show more feedback',
  },
};
