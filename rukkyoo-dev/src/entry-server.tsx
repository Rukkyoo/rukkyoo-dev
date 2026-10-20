import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import { headTags, pageMeta, routes } from './data/seo';
import { site } from './data/site';

export { routes, site };

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  const meta = pageMeta(url);
  return { html, head: headTags(meta), status: meta.status };
}
