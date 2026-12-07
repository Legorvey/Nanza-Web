import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import { Container } from './components/layout/Container.jsx';
import { PageShell } from './components/layout/PageShell.jsx';
import { layoutCopy } from './content/interface.js';

const Home = lazy(() => import('./pages/Home.jsx'));
const Work = lazy(() => import('./pages/Work.jsx'));
const CaseStudy = lazy(() => import('./pages/CaseStudy.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function RouteFallback() {
  return (
    <Container className="section-sm">
      <p className="label" aria-live="polite">
        {layoutCopy.loading}
      </p>
    </Container>
  );
}

export default function App() {
  return (
    <PageShell>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </PageShell>
  );
}
