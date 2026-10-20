import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, routes, site } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

function write(url, file) {
  const { html, head } = render(url);
  const out = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  console.log(`prerendered ${url} -> ${path.relative(process.cwd(), file)}`);
}

for (const route of routes) write(route, route === '/' ? path.join(dist, 'index.html') : path.join(dist, route, 'index.html'));
write('/404', path.join(dist, '404.html'));

const today = new Date().toISOString().slice(0, 10);
const urls = routes.map((r) => `  <url><loc>${site.url}${r}</loc><lastmod>${today}</lastmod></url>`).join('\n');
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log('wrote sitemap.xml and robots.txt');
