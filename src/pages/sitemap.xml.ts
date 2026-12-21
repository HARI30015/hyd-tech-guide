import { companies } from '../data/companies';

const siteOrigin = 'https://hyd-tech-guide.pages.dev';
const escapeXml = (value: string) => value.replace(/[<>&'\"]/g, (character) => ({
  '<': '&lt;',
  '>': '&gt;',
  '&': '&amp;',
  "'": '&apos;',
  '"': '&quot;',
}[character] ?? character));

export function GET() {
  const paths = [
    '/',
    '/standards/',
    ...companies.map((company) => `/company/${company.slug}/`),
  ];
  const urls = paths.map((path) => `  <url><loc>${escapeXml(`${siteOrigin}${path}`)}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
