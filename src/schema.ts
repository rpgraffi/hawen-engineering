import home from './content/home';
import publications, { book, videos, watch } from './content/publications';
import topics from './content/topics';
import { contact, href, type Lang, type Locale } from './i18n';

export interface Page { lang: Locale; path: string; name?: string; trail?: [string, string][]; title: string; description?: string; article?: boolean; url: string; image: string }

const root = 'https://www.hawen-engineering.com/';
const ref = (id: string) => ({ '@id': `${root}#${id}` });
const [business, person, website, chapter] = ['business', 'hariet-wennmacher', 'website', 'book-section'].map(ref);
const at = (lang: Locale, path: string) => new URL(href(lang, path), root).href;
const service = (lang: Lang, slug: string) => {
  const topic = topics[lang][slug];
  return { '@type': 'Service', ...ref(slug), name: topic.nav, description: topic.description, provider: business, areaServed: ['DE', 'Europe'], url: at(lang, `/${slug}`) };
};

export const schema = ({ lang, path, name, trail = [], title, description, article, url, image }: Page) => {
  if (lang === 'ja') return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': path === '/about' ? 'ProfilePage' : path === '/contact' ? 'ContactPage' : 'WebPage', '@id': `${url}#page`, url, name: title, description, inLanguage: lang, isPartOf: website, about: business, ...(path === '/about' ? { mainEntity: person } : {}) },
      { '@type': 'ProfessionalService', ...business, name: 'HAWEN Engineering', url: root, image, telephone: contact.phoneHref.slice(4), email: contact.email, founder: person },
      { '@type': 'Person', ...person, name: 'Hariet Wennmacher', alternateName: 'ハリエット・ヴェンマッハー', jobTitle: 'FMEAファシリテーター', worksFor: business, url: at('de', '/about'), sameAs: [contact.linkedin, contact.xing] },
    ],
  };
  const slug = path.slice(1);
  const slugs = Object.keys(topics[lang]);
  const isService = slugs.includes(slug);
  const type = path === '/about' ? 'ProfilePage' : ['/wissen', '/referenzen', '/publikationen'].includes(path) ? 'CollectionPage' : 'WebPage';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService', ...business, name: 'HAWEN Engineering', url: root, image, description: home[lang].description,
        logo: `${root}apple-touch-icon.png`, telephone: contact.phoneHref.slice(4), email: contact.email, foundingDate: '2010', founder: person,
        address: { '@type': 'PostalAddress', streetAddress: 'Kreuzkellerweg 36', postalCode: '88239', addressLocality: 'Wangen im Allgäu', addressRegion: 'Baden-Württemberg', addressCountry: 'DE' },
        areaServed: ['DE', 'Europe'], hasMap: contact.maps, sameAs: [contact.linkedin, contact.xing],
        makesOffer: slugs.map((id) => ({ '@type': 'Offer', itemOffered: id === slug ? ref(id) : service(lang, id) })),
      },
      {
        '@type': 'Person', ...person, name: 'Hariet Wennmacher', jobTitle: lang === 'de' ? 'FMEA-Moderatorin' : 'FMEA facilitator and consultant', worksFor: business, url: at('de', '/about'),
        knowsAbout: ['FMEA', 'Design FMEA', 'Process FMEA', 'Software FMEA', 'FMEA-MSR', 'AI-assisted FMEA', 'FMEA software tools', 'Reverse FMEA', 'FMEDA', 'Fault tree analysis', 'Dependent failure analysis', 'DRBFM', 'ISO 26262', 'Requirements Engineering'], knowsLanguage: ['de', 'en'],
        sameAs: [contact.linkedin, contact.xing],
      },
      { '@type': 'WebSite', ...website, name: 'HAWEN Engineering', url: root, inLanguage: ['de', 'en'], publisher: business },
      { '@type': type, '@id': `${url}#page`, url, name: title, description, inLanguage: lang, isPartOf: website, ...(path === '/about' ? { mainEntity: person } : isService ? { mainEntity: ref(slug) } : { about: business }) },
      ...(isService ? [service(lang, slug)] : []),
      ...(article ? [{ '@type': 'Article', '@id': `${url}#article`, headline: name, description, inLanguage: lang, image, author: business, publisher: business, mainEntityOfPage: { '@id': `${url}#page` } }] : []),
      ...(path === '/publikationen' ? [
        {
          '@type': 'Chapter', ...chapter, name: book.chapter, pagination: book.pages, inLanguage: 'de',
          author: book.authors.map((author) => (author === 'Hariet Wennmacher' ? person : { '@type': 'Person', name: author })),
          isPartOf: { '@type': 'Book', name: book.title, editor: { '@type': 'Person', name: book.editor }, isbn: book.isbn, datePublished: book.year, publisher: { '@type': 'Organization', name: book.publisher }, sameAs: book.doi },
        },
        ...videos.map((video, i) => ({
          '@type': 'VideoObject', name: video.name, description: publications[lang].videos[i], uploadDate: video.date, duration: video.duration, inLanguage: 'de',
          thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`, url: watch(video.id), embedUrl: `https://www.youtube.com/embed/${video.id}`, contributor: person,
        })),
      ] : []),
      ...(name ? [{ '@type': 'BreadcrumbList', itemListElement: [['HAWEN Engineering', '/'], ...trail, [name, path]].map(([label, to], i) => ({ '@type': 'ListItem', position: i + 1, name: label, item: at(lang, to) })) }] : []),
    ],
  };
};
