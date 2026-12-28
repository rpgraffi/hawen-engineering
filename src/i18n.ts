export type Lang = 'de' | 'en';
// Japanese has its own, smaller set of pages, see content/ja.ts.
export type Locale = Lang | 'ja';

export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'de' as Lang } },
  { params: { lang: 'en' }, props: { lang: 'en' as Lang } },
];

export const href = (lang: Locale, path = '/') =>
  lang === 'de' ? path : path === '/' ? `/${lang}` : `/${lang}${path}`;

export const contact = {
  phone: '+49 170 831 2295',
  phoneHref: 'tel:+491708312295',
  email: 'hariet.wennmacher@hawen-engineering.com',
  linkedin: 'https://www.linkedin.com/in/hariet-wennmacher-b5195496/',
  xing: 'https://www.xing.com/profile/Hariet_Wennmacher',
  maps: 'https://goo.gl/maps/efeKxQHhQHEPHiac6',
};
