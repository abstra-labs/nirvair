import type { APIRoute } from 'astro';
import { guides } from '../data/guides';

const site = 'https://nirvair.abstra.in';
const today = '2026-12-05';

export const GET: APIRoute = () => {
  const staticPages = ['', '/routes', '/experiences', '/stories', '/guides', '/contact'];

  const urls = [
    ...staticPages.map(
      (path) => `  <url>
    <loc>${site}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
  </url>`
    ),
    ...guides.map(
      (g) => `  <url>
    <loc>${site}/guides/${g.slug}</loc>
    <lastmod>${g.updatedAt}</lastmod>
    <changefreq>monthly</changefreq>
  </url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
