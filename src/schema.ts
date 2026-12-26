import home from './content/home';
import { contact, type Lang } from './i18n';

interface Page { lang: Lang; path: string; name?: string; title: string; description?: string; url: string; home: string; image: string }

const root = 'https://www.hawen-engineering.com/';
const business = { '@id': `${root}#business` };
const person = { '@id': `${root}#hariet-wennmacher` };
const website = { '@id': `${root}#website` };

export const schema = ({ lang, path, name, title, description, url, home: start, image }: Page) => {
  const offers = home[lang].services.items.map(([id, service, text]) => ({
    '@type': 'Service', '@id': `${root}#${id}`, name: service, description: text, provider: business,
    url: `${start.replace(/\/$/, '')}/services#${id}`,
  }));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService', ...business, name: 'HAWEN Engineering', url: root, image, description: home[lang].description,
        logo: `${root}apple-touch-icon.png`, telephone: contact.phoneHref.slice(4), email: contact.email, foundingDate: '2010', founder: person,
        address: { '@type': 'PostalAddress', streetAddress: 'Kreuzkellerweg 36', postalCode: '88239', addressLocality: 'Wangen im Allgäu', addressCountry: 'DE' },
        hasMap: contact.maps, sameAs: [contact.linkedin, contact.xing],
        knowsAbout: ['FMEA', 'FMEDA', 'FTA', 'DRBFM', 'ISO 26262', 'IEC 61508', 'IATF 16949', 'Requirements Engineering'],
        makesOffer: offers.map((offer) => ({ '@type': 'Offer', itemOffered: path === '/services' ? { '@id': offer['@id'] } : offer })),
      },
      { '@type': 'Person', ...person, name: 'Hariet Wennmacher', jobTitle: 'CEO', worksFor: business, url: `${root}about`, sameAs: [contact.linkedin, contact.xing] },
      { '@type': 'WebSite', ...website, name: 'HAWEN Engineering', url: root, inLanguage: ['de', 'en'], publisher: business },
      { '@type': path === '/about' ? 'ProfilePage' : 'WebPage', '@id': `${url}#page`, url, name: title, description, inLanguage: lang, isPartOf: website, ...(path === '/about' ? { mainEntity: person } : { about: business }) },
      ...(path === '/services' ? offers : []),
      ...(name ? [{ '@type': 'BreadcrumbList', itemListElement: [['HAWEN Engineering', start], [name, url]].map(([label, item], i) => ({ '@type': 'ListItem', position: i + 1, name: label, item })) }] : []),
    ],
  };
};
