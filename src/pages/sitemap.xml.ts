import type { APIRoute } from 'astro';
import { articles } from '../content/knowledge';
import topics from '../content/topics';
import { japanese, pages as ja } from '../content/ja';
import { href, type Lang } from '../i18n';

const pages = ['/', ...Object.keys(topics.de).map((slug) => `/${slug}`), '/services', '/about', '/referenzen', '/publikationen', '/wissen', ...articles('de').map(({ slug }) => `/wissen/${slug}`), '/datenschutz', '/impressum'];

export const GET: APIRoute = ({ site }) => {
  const urls = (['de', 'en'] as Lang[]).flatMap((lang) => pages.map((page) => new URL(href(lang, page), site).href))
    .concat(Object.keys(ja).filter(japanese).map((page) => new URL(href('ja', page), site).href));
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `<url><loc>${url}</loc></url>`).join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
