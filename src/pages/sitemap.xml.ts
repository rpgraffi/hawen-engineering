import type { APIRoute } from 'astro';
import { href, type Lang } from '../i18n';

const pages = ['/', '/services', '/about', '/datenschutz', '/impressum'];

export const GET: APIRoute = ({ site }) => {
  const urls = (['de', 'en'] as Lang[]).flatMap((lang) => pages.map((page) => new URL(href(lang, page), site).href));
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `<url><loc>${url}</loc></url>`).join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
