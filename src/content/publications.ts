export const videos = [
  { id: 'sJ9uRQr9Aj8', date: '2019-08-21', duration: 'PT4M9S', length: '4:09', name: 'FMEA Slam - Akzeptanz' },
  { id: 'ttSAemDaZE0', date: '2019-08-21', duration: 'PT4M6S', length: '4:06', name: 'FMEA Slam - Maßnahmenverfolgung' },
  { id: 'dueq6b4aEd8', date: '2019-08-16', duration: 'PT3M46S', length: '3:46', name: 'FMEA Slam - Harmonisierung' },
];
export const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const book = {
  chapter: 'Methoden und Begriffe im Umfeld (und deren Schnittstellen zur FMEA): Funktionale Sicherheit',
  authors: ['Adam Schnellbach', 'Alexander Schloske', 'Matthias Rauschenbach', 'Daniel Goldbach', 'Hariet Wennmacher'],
  title: 'FMEA – Einführung und Moderation', editor: 'Martin Werdich', publisher: 'Vieweg+Teubner', year: '2011', pages: '134–135', isbn: '978-3-8348-1433-3',
  doi: 'https://doi.org/10.1007/978-3-8348-9951-4',
  source: 'https://oper.fraunhofer.jp/content/dam/oper/ja/documents/Jahresbericht_2011.pdf',
};
export const press = { title: 'Vorbeugen und Kosten sparen', author: 'Meike Winter', year: '2024' };

export default {
  de: {
    title: 'Publikationen und Videos zur FMEA | HAWEN Engineering',
    description: 'Fachbuchbeitrag zur funktionalen Sicherheit und Videos vom FMEA-Forum 2019: Veröffentlichungen und Auftritte von Hariet Wennmacher.',
    heading: 'Publikationen und Auftritte', lead: 'Beiträge von Hariet Wennmacher zu FMEA und funktionaler Sicherheit, jeweils mit Quellenangabe.',
    bookTitle: 'Fachbuch', bookText: 'Hariet Wennmacher ist Mitautorin des Abschnitts zur funktionalen Sicherheit im Fachbuch von Martin Werdich.',
    second: 'In der 2. Auflage von 2012 ist Hariet Wennmacher auch Mitautorin des Abschnitts zur Fehlerbaumanalyse (FTA).',
    labels: { chapter: 'Abschnitt', authors: 'Autoren', editor: 'Herausgeber', publisher: 'Verlag', pages: 'Seiten' },
    toBook: 'Zum Buch', toSource: 'Nachweis im Jahresbericht',
    videoTitle: 'FMEA-Forum in Osnabrück', videoText: 'Beim 14. FMEA-Forum im März 2019 diskutierte Hariet Wennmacher im FMEA Slam mit vier weiteren Fachleuten aus Industrie, Beratung und Forschung.',
    panel: 'Podiumsrunde mit Hariet Wennmacher und vier weiteren Fachleuten beim FMEA-Forum in Osnabrück',
    videos: ['Wie gewinnt die FMEA Akzeptanz im Unternehmen?', 'Wie verfolgt man Maßnahmen nachhaltig?', 'Was bedeutet die Harmonisierung von AIAG und VDA?'],
    pressTitle: 'Presse', pressText: 'Ein Porträt von HAWEN Engineering über vorbeugende Risikoanalyse und die Prüfung von Lieferanten.',
    pressLabels: { author: 'Text', magazine: 'Magazin' }, pressMagazine: 'AWM Allgäuer Wirtschaftsmagazin, Spezialheft 2/2024',
    channel: 'Dietz Consultants',
    homeTitle: 'Fachbeiträge und Auftritte', homeText: 'Buchbeitrag und Videos vom FMEA-Forum', all: 'Alle Publikationen',
    homeItems: [['Fachbuch, 2011', 'Funktionale Sicherheit', 'Mitautorin eines Abschnitts in „FMEA – Einführung und Moderation“'], ['FMEA-Forum, 2019', 'Akzeptanz der FMEA', 'Diskussion im FMEA Slam in Osnabrück']],
  },
  en: {
    title: 'FMEA Publications and Videos | HAWEN Engineering',
    description: 'Book section on functional safety and videos from the 2019 FMEA Forum: publications and appearances by Hariet Wennmacher.',
    heading: 'Publications and appearances', lead: 'Contributions by Hariet Wennmacher on FMEA and functional safety, each with its source. The originals are in German.',
    bookTitle: 'Specialist book', bookText: 'Hariet Wennmacher is co-author of the section on functional safety in the specialist book edited by Martin Werdich.',
    second: 'In the second edition from 2012, Hariet Wennmacher is also co-author of the section on fault tree analysis (FTA).',
    labels: { chapter: 'Section', authors: 'Authors', editor: 'Editor', publisher: 'Publisher', pages: 'Pages' },
    toBook: 'Go to the book', toSource: 'Source in the annual report',
    videoTitle: 'FMEA Forum in Osnabrück', videoText: 'At the 14th FMEA Forum in March 2019, Hariet Wennmacher joined four other experts from industry, consulting and research in the FMEA Slam.',
    panel: 'Panel with Hariet Wennmacher and four other experts at the FMEA Forum in Osnabrück',
    videos: ['How does FMEA gain acceptance in a company?', 'How do you follow up actions in the long run?', 'What does the harmonization of AIAG and VDA mean?'],
    pressTitle: 'Press', pressText: 'A profile of HAWEN Engineering, preventive risk analysis and supplier reviews.',
    pressLabels: { author: 'Author', magazine: 'Magazine' }, pressMagazine: 'AWM Allgäuer Wirtschaftsmagazin, special issue 2/2024',
    channel: 'Dietz Consultants',
    homeTitle: 'Publications and appearances in brief', homeText: 'Book section and videos from the FMEA Forum', all: 'All publications',
    homeItems: [['Specialist book, 2011', 'Functional safety', 'Co-author of a section in “FMEA – Einführung und Moderation”'], ['FMEA Forum, 2019', 'Acceptance of FMEA', 'Discussion in the FMEA Slam in Osnabrück']],
  },
};
