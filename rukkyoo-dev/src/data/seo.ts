import { projects, site } from './site';

export type PageMeta = { title: string; description: string; path: string; jsonLd: object; status: 200 | 404 };

export const routes = ['/', ...projects.map((p) => `/work/${p.slug}`)];

export function pageMeta(path: string): PageMeta {
  const clean = path.replace(/\/+$/, '') || '/';
  if (clean === '/') {
    return {
      title: `${site.name}, frontend developer and former chemical engineer`,
      description: site.description,
      path: '/',
      status: 200,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: site.name,
        alternateName: site.handle,
        jobTitle: site.role,
        url: site.url,
        email: `mailto:${site.email}`,
        sameAs: site.socials.map((s) => s.href),
        knowsAbout: ['React', 'Next.js', 'TypeScript', 'Frontend development', 'Chemical engineering'],
      },
    };
  }
  const p = projects.find((x) => clean === `/work/${x.slug}`);
  if (p) {
    return {
      title: `${p.title}, a case study by ${site.name}`,
      description: p.description,
      path: clean,
      status: 200,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: p.title,
        description: p.summary,
        url: `${site.url}${clean}`,
        image: `${site.url}${p.shots[0].src}`,
        author: { '@type': 'Person', name: site.name, url: site.url },
      },
    };
  }
  return {
    title: `Dead leg, page not found | ${site.name}`,
    description: 'This page does not exist. The line was capped off here, so head back to the main line to see the work.',
    path: clean,
    status: 404,
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Page not found' },
  };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function headTags(m: PageMeta) {
  const url = `${site.url}${m.path === '/' ? '/' : m.path}`;
  const og = `${site.url}/og.png`;
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    m.status === 200 ? `<link rel="canonical" href="${url}" />` : `<meta name="robots" content="noindex" />`,
    `<meta property="og:type" content="${m.path === '/' ? 'website' : 'article'}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${og}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${og}" />`,
    `<script type="application/ld+json">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>`,
    m.path === '/' ? `<link rel="preload" as="image" href="/obi-wan-poster.webp" fetchpriority="high" />` : '',
  ].filter(Boolean).join('\n    ');
}
