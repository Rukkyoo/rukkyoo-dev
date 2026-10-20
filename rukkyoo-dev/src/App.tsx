import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { pageMeta } from './data/seo';
import { EngineBridge } from './engine/react';
import { setupMotion } from './motion/setup';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Work from './pages/Work';

export default function App() {
  const { pathname } = useLocation();
  const [withLoader] = useState(pathname === '/');

  useEffect(() => {
    const m = pageMeta(pathname);
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      {withLoader && (
      <div id="loader" role="status" aria-label="Loading">
        <div className="loader__ground" />
        <div className="loader__level" data-loader-level />
        <div className="loader__inner">
          <span className="loader__mask"><span className="loader__label" data-loader-out>Priming the line</span></span>
          <span className="loader__mask"><span className="loader__count" data-loader-out data-loader-count>000%</span></span>
        </div>
      </div>
      )}
      <div id="curtain" aria-hidden="true">
        <div className="curtain__panel">
          <span className="curtain__mask"><span className="curtain__label" data-curtain-label /></span>
        </div>
      </div>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<Work />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <EngineBridge setup={setupMotion} />
    </>
  );
}
