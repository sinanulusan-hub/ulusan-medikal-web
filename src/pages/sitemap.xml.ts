import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const tr = new URL('/', site).href;
  const en = new URL('/en/', site).href;
  const url = (loc: string) => `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="tr" href="${tr}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>
  </url>`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${url(tr)}
${url(en)}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
