import type { APIRoute } from 'astro';
import { guias, SITIO } from '../data/predial';

export const prerender = true;
export const GET: APIRoute = () => {
  const rutas = ['/', '/predial/', ...guias.map((g) => `/predial/${g.slug}/`), '/luz/', '/faq'];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rutas.map((r) => `<url><loc>${SITIO}${r}</loc></url>`).join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
