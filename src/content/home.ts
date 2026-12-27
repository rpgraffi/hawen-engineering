import { years } from '../years';

// Quote, role, field, country. A quote first given in German also has its original quote and role.
export const testimonials = [
  ['Ms. Wennmacher is a very professional and interesting person. Our project goes very well with her assistance. Very looking forward next cooperation.', 'Functional Safety Engineer', 'Industry', 'China'],
  ['It was a pleasure working with Mrs Wennmacher. With her experience and skills, she supported our project with high quality results. Looking forward to our next collaboration.', 'Functional Safety Engineer', 'Automotive', 'France'],
  ['Human, friendly, target oriented and competent. To perform an FMEA with Mrs. Wennmacher is a pleasure and creates maximum benefit for all participants.', 'FMEA Moderator', 'Industry', 'Germany'],
  ['I got to know Mrs. Wennmacher as FMEA Moderator in one of our projects. She supported us very professionally and reliably to analyze a very complex SW in a systematical and diligent way, to identify and minimize potential risks with the correct actions.', 'Software Design Lead', 'Automotive', 'Germany'],
  ['In my role as a functional safety engineer within automotive and ADAS development, I have had the pleasure to work together with Hariet Wennmacher in several FMEA sessions and trainings. Her experience, drive and availability for support and knowledge-sharing have largely motivated me and given highly appreciated contributions and results in different ways.', 'Functional Safety Engineer', 'Automotive', 'Sweden'],
  ['The moderation of the System D-FMEA was performed very structured and in a good atmosphere. Mrs. Wennmacher asks the right questions, to identify all important failure nets and to define the corresponding actions.', 'Project Leader', 'Industry', 'Liechtenstein'],
  ['If you use FMEA not only as a tool, but as an integral part of maturity assurance, then Hawen Engineering is the right partner for you. FMEA moderation with added value. Empathetic, competent and effective.', 'Qualitätsmanager', 'Utility Vehicles', 'Germany'],
  ['Cooperation with Ms. Wennmacher was very successful. She gave us good hints and shared experiences from Software DFMEA area. The results of this work were coherently and professional.', 'SW FMEA Coordinator', 'Automotive', 'Poland'],
  ['You work very meticulously and transparently, and you do it with a kindness that does everyone good!', 'Project team', 'Automotive', 'Germany', 'Du arbeitest sehr akribisch, transparent und das machst du mit einer überaus wohltuenden Freundlichkeit!', 'Projektteam'],
  ['Great time working with you on FMEA topics …, especially your professional expertise!', 'Project team', 'Automotive', 'China'],
  ['Looking forward to your next review. We have invested a lot and worked very hard to improve on this subject.', 'Project team', 'Automotive supplier', 'Netherlands'],
  ['Thanks to your very good training, we have already been able to score very well with our customer […].', 'Quality Management', 'Automotive', 'Germany', 'Wir konnten aufgrund deiner sehr guten Schulung bei unserm Kunden […] schon sehr gut punkten.', 'Qualitätsmanagement'],
  ['A dry subject was conveyed perfectly in everyday terms', 'Process FMEA training participant', 'Automotive', 'Germany', 'Ein trockenes Thema wurde perfekt in den Alltag vermittelt', 'Teilnahme an einer Prozess-FMEA-Schulung'],
  ['Thank you for working together in 2026. I enjoyed it a lot and learned a great deal during the reviews.', 'Project team', 'Automotive', 'Germany', 'Vielen Dank für die Zusammenarbeit in 2026, es hat mir viel Spaß gemacht und habe während der Reviews sehr viel gelernt.', 'Projektteam'],
  ['[…] the quality of the work speaks for itself.', 'Industrialization and Quality', 'Automotive', 'Germany', '[…] da spricht die Qualität der geleisteten Arbeit für sich.', 'Industrialisierung und Qualität'],
  ['We discussed and worked through your results internally. We find that they have given the methodological quality of the FMEA a good boost.', 'Quality Management', 'Automotive', 'Germany', 'Wir haben deine Ergebnisse intern diskutiert und bearbeitet. Wir finden, es hat dadurch einen guten Hub in der methodischen Güte der FMEA gegeben.', 'Qualitätsmanagement'],
  ['I really enjoy working with you, and I greatly value your expert input and your constructive support. Without your expertise and your personality, the [supplier] team would not have grown so quickly, and the FMEA methodology could not have been established so successfully.', 'Project team', 'Automotive', 'Germany', 'Die Zusammenarbeit mit dir macht mir viel Spaß, und ich schätze deinen fachlichen Input sowie deine konstruktive Unterstützung sehr. Ohne deine Fachkompetenz und deine Persönlichkeit wäre das [Lieferanten-]Team nicht so schnell gewachsen, und die FMEA-Methodik hätte sich nicht so erfolgreich etablieren können.', 'Projektteam'],
];

export default {
  de: {
    title: 'FMEA Moderation & Funktionale Sicherheit | HAWEN Engineering',
    description: 'Hariet Wennmacher moderiert Design-, Prozess- und Software-FMEAs sowie FMEA-MSR. Dazu funktionale Sicherheit und KI in der FMEA. Online oder vor Ort.',
    hero: 'FMEA-Moderation und funktionale Sicherheit',
    heroText: 'Die richtigen Fragen, bevor Fehler teuer werden: Hariet Wennmacher führt Ihr Team sicher durch Design-, Prozess- und Software-FMEA sowie FMEA-MSR. Für Automotive und Industrie, aus Wangen im Allgäu, in ganz Deutschland und international.',
    toContact: 'FMEA-Moderation anfragen',
    howItWorks: 'So läuft es ab',
    focus: {
      title: 'Unsere Schwerpunkte', text: 'Software, Überwachung im Betrieb und KI: Hier wächst der Bedarf in vielen Projekten.', advantage: 'Der Vorteil für Sie',
      items: [
        ['software', '/software-fmea', 'Software-FMEA', 'Fehler in Architektur und Design Ihrer Software systematisch finden', 'Lücken schließen, bevor der Test sie findet'],
        ['monitoring', '/fmea-msr', 'FMEA-MSR', 'Prüfen, ob Ihr System Fehler im Betrieb erkennt und richtig reagiert', 'Klarheit über Überwachung und Systemreaktion'],
        ['ai', '/ki-fmea', 'KI in der FMEA', 'Die KI bereitet vor, Ihr Team prüft und bewertet', 'Deutlich weniger Teamsitzungen'],
      ],
    },
    moderation: {
      title: 'FMEA-Moderation, die Ihr Team weiterbringt', text: 'Neutral, gut vorbereitet und mit Blick für das Wesentliche. Online oder vor Ort.', more: 'Mehr zur Moderation',
      items: [
        ['/design-fmea', 'Design-FMEA', 'Risiken finden, solange Änderungen noch leicht sind.'],
        ['/prozess-fmea', 'Prozess-FMEA', 'Fehler in Fertigung und Montage vermeiden.'],
        ['/reverse-fmea', 'Reverse FMEA', 'An der Linie prüfen, ob die FMEA stimmt.'],
        ['/fmea-training', 'Training und Coaching', 'Teams und Moderatoren sicher in der Methode machen.'],
      ],
    },
    facts: 'Fakten, die für sich sprechen',
    results: [[String(years()), 'Jahre Erfahrung'], ['200', 'Projekte'], ['80', 'zufriedene Kunden']],
    team: {
      text: 'Dank unserer langjährigen Zusammenarbeit mit OEMs und Zulieferern sowie einem ständigen Austausch innerhalb unseres breiten Netzwerks erhöhen wir kontinuierlich unseren Erfahrungsschatz.',
      more: 'Mehr erfahren',
    },
    voices: { title: 'Projekte auf der ganzen Welt', sub: 'Stimmen von Kunden und Lieferanten', prev: 'Vorherige Stimme', next: 'Nächste Stimme', countries: { China: 'China', France: 'Frankreich', Germany: 'Deutschland', Sweden: 'Schweden', Liechtenstein: 'Liechtenstein', Poland: 'Polen', Netherlands: 'Niederlande' } },
    services: {
      title: 'Weitere Leistungen',
      sub: 'Passend zur FMEA, aus einer Hand',
      advantage: 'Der Vorteil für Sie',
      all: 'Alle Leistungen',
      items: [
        ['production', 'Produktionsplanung', 'Vom Prozessablauf bis zum Produktionslenkungsplan', 'Weniger Fehler und Kosten in der Herstellung'],
        ['safety', 'Funktionale Sicherheit', 'Analysen und Konzepte für sicherheitsrelevante Systeme', 'Nachvollziehbare Nachweise für Ihre Sicherheitsnormen'],
        ['requirements', 'Requirements Engineering', 'Klare Anforderungen vom Kunden bis zum Lieferanten', 'Weniger Rückfragen und teure Missverständnisse'],
      ],
      gears: ['Verzahnung aller Kompetenzbereiche', 'Ergebnisse einer Analyse direkt in der nächsten nutzen'],
    },
    why: {
      title: 'Warum HAWEN Engineering?',
      items: [
        ['Unsere Erfolgsfaktoren', 'sind seit 2010 Methodensicherheit, technische Kompetenz, Schnittstellendenken, Effizienz und Teamgeist'],
        ['Unsere Leidenschaft', 'gilt der Verbindung von Technischen Risikoanalysen in der Produkt- und Prozessentwicklung, Funktionaler Sicherheit und dem Requirements Engineering'],
        ['Unser Ziel', 'ist es, Ihr Unternehmen optimal bei der Produkt- und Prozessoptimierung und damit bei der Kostenreduzierung im gesamten Produktentstehungsprozess zu unterstützen'],
        ['Unser Wunsch', 'ist es, uns ganz Ihren Bedürfnissen anzupassen: ob Training, Coaching, Moderation oder Management. Mit HAWEN Engineering haben Sie immer den richtigen Partner an Ihrer Seite'],
      ],
      photos: ['Hariet Wennmacher im Gespräch mit einem Kunden', 'Hariet Wennmacher bei einer Konferenz', 'Hariet Wennmacher vor einem Auto'],
    },
    clients: {
      title: 'Unternehmen, die HAWEN Engineering vertrauen',
      text: 'Ihnen verdanken wir den Erfolg von HAWEN Engineering. Wir freuen uns auf weitere gemeinsame Projekte.',
      groups: [
        ['safety', 'OEMs', 'FMEAs für Fahrzeugsysteme und geprüfte Analysen für bessere Lieferantenqualität.'],
        ['design', 'Tier 1', 'Steuergeräte, Sensoren, Lenkungen, Anzeige- und Batteriesysteme.'],
        ['production', 'Tier 2', 'Chips, Software und Bauteile, sauber mit der FMEA des Kunden verbunden.'],
        ['plane', 'Luftfahrt', 'FMEA-Schulung und eigene Erfahrung aus dem Versuch für Flugsteuerungen.'],
        ['monitoring', 'Medizin', 'Risiken in medizinischen Abläufen früh erkennen, damit Patienten sicher sind.'],
        ['gears', 'Maschinenbau', 'Maschinen-FMEA für Montage- und Fertigungsanlagen.'],
      ],
      futureTitle: 'Zukunftsthemen',
      future: [
        ['hydrogen', 'Wasserstoffantrieb', 'FMEAs für Steuergeräte und Systeme in Fahrzeugen mit Brennstoffzelle.'],
        ['battery', 'Elektromobilität', 'Von der Zellfertigung bis zum Batteriesystem im Fahrzeug.'],
        ['radar', 'Automatisiertes Fahren', 'Radar, LiDAR, Kameras und Steuergeräte für Fahrerassistenz.'],
        ['chip', 'Chipdesign', 'FMEAs für Hochfrequenzchips (RF) und Systems-on-Chip (SoC).'],
      ],
    },
  },
  en: {
    title: 'FMEA Moderation & Functional Safety | HAWEN Engineering',
    description: 'Hariet Wennmacher moderates design, process and software FMEAs and FMEA-MSR. Plus functional safety and AI in FMEA. Online or on site.',
    hero: 'FMEA moderation and functional safety',
    heroText: 'The right questions, before failures get expensive: Hariet Wennmacher guides your team confidently through design, process and software FMEA as well as FMEA-MSR. For automotive and industry, based in Wangen im Allgäu, working across Germany and internationally.',
    toContact: 'Request FMEA moderation',
    howItWorks: 'How it works',
    focus: {
      title: 'Our focus topics', text: 'Software, monitoring in operation and AI: the need is growing in many projects.', advantage: 'The advantage for you',
      items: [
        ['software', '/software-fmea', 'Software FMEA', 'Find faults in the architecture and design of your software systematically', 'Close gaps before testing finds them'],
        ['monitoring', '/fmea-msr', 'FMEA-MSR', 'Check whether your system detects faults in operation and responds correctly', 'Clarity about monitoring and system response'],
        ['ai', '/ki-fmea', 'AI in FMEA', 'AI prepares, your team reviews and rates', 'Far fewer team meetings'],
      ],
    },
    moderation: {
      title: 'FMEA moderation that moves your team forward', text: 'Neutral, well prepared and with an eye for what matters. Online or on site.', more: 'More about moderation',
      items: [
        ['/design-fmea', 'Design FMEA', 'Find risks while changes are still easy.'],
        ['/prozess-fmea', 'Process FMEA', 'Prevent failures in manufacturing and assembly.'],
        ['/reverse-fmea', 'Reverse FMEA', 'Check at the line whether the FMEA is right.'],
        ['/fmea-training', 'Training and coaching', 'Make teams and moderators confident in the method.'],
      ],
    },
    facts: 'Facts that speak for themselves',
    results: [[String(years()), 'years of experience'], ['200', 'projects'], ['80', 'satisfied customers']],
    team: {
      text: 'Thanks to our long-standing cooperation with OEMs and suppliers as well as continuous exchange within our broad network, we are continuously increasing our wealth of experience.',
      more: 'More about us',
    },
    voices: { title: 'Projects all over the world', sub: 'Feedback from customers and suppliers', prev: 'Previous quote', next: 'Next quote', countries: { China: 'China', France: 'France', Germany: 'Germany', Sweden: 'Sweden', Liechtenstein: 'Liechtenstein', Poland: 'Poland', Netherlands: 'Netherlands' } },
    services: {
      title: 'More services',
      sub: 'A good fit with your FMEA, from one source',
      advantage: 'The advantage for you',
      all: 'All services',
      items: [
        ['production', 'Production planning', 'From process flow to control plan', 'Fewer failures and lower costs in manufacturing'],
        ['safety', 'Functional safety', 'Analyses and concepts for safety-related systems', 'Traceable evidence for your safety standards'],
        ['requirements', 'Requirements Engineering', 'Clear requirements from customer to supplier', 'Fewer questions and costly misunderstandings'],
      ],
      gears: ['Integration of all areas of expertise', 'Use the results of one analysis directly in the next'],
    },
    why: {
      title: 'Why HAWEN Engineering?',
      items: [
        ['Our success factors', 'have been methodological reliability, technical expertise, interface thinking, efficiency and team spirit since 2010'],
        ['Our passion', 'involves combining technical risk analyses in product and process development, functional safety and requirements engineering'],
        ['Our goal', 'is to optimally support your company in product and process optimization and thus in reducing costs throughout the product development process'],
        ['Our wish', 'is to adapt ourselves completely to your needs: whether training, coaching, moderation or management. With HAWEN Engineering, you always have the right partner by your side'],
      ],
      photos: ['Hariet Wennmacher talking to a customer', 'Hariet Wennmacher at a conference', 'Hariet Wennmacher in front of a car'],
    },
    clients: {
      title: 'Companies that trust HAWEN Engineering',
      text: "We owe HAWEN Engineering's success to them. We are looking forward to further joint projects.",
      groups: [
        ['safety', 'OEMs', 'FMEAs for vehicle systems and reviewed analyses for better supplier quality.'],
        ['design', 'Tier 1', 'Control units, sensors, steering, display and battery systems.'],
        ['production', 'Tier 2', 'Chips, software and components, properly linked to the customer FMEA.'],
        ['plane', 'Aviation', 'FMEA training and first-hand experience in flight control testing.'],
        ['monitoring', 'Healthcare', 'Find risks in medical workflows early to keep patients safe.'],
        ['gears', 'Machinery', 'Machinery FMEA for assembly and production equipment.'],
      ],
      futureTitle: 'Technologies of the future',
      future: [
        ['hydrogen', 'Hydrogen drive', 'FMEAs for control units and systems in fuel cell vehicles.'],
        ['battery', 'Electric mobility', 'From cell production to the battery system in the vehicle.'],
        ['radar', 'Automated driving', 'Radar, LiDAR, cameras and control units for driver assistance.'],
        ['chip', 'Chip design', 'FMEAs for radio frequency (RF) chips and systems on chip (SoC).'],
      ],
    },
  },
};
