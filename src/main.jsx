import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import 'lenis/dist/lenis.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/motion.css';
import App from './App.jsx';

const studyRoutes = import.meta.env.DEV
  ? ['editorial', 'journal', 'studio'].map(variant => ({
      path: '/prototype/' + variant,
      hydrateFallbackElement: <></>,
      lazy: async () => {
        const { default: HeroStudy } = await import('./prototypes/HeroStudy.jsx');
        return { element: <HeroStudy key={variant} variant={variant} /> };
      },
    }))
  : [];

async function boot() {
  if (import.meta.env.DEV) {
    if (window.location.pathname === '/preview') {
      try {
        window.localStorage.setItem('nanza_dev_content_mode', 'drafts');
        const nextSearch = new URLSearchParams(window.location.search);
        if (nextSearch.get('media') === '1') {
          window.localStorage.setItem('nanza_dev_candidate_media', '1');
        }
      } catch {
        // Ignore storage failures
      }
      window.history.replaceState(null, '', '/');
    } else if (window.location.pathname === '/production') {
      try {
        window.localStorage.setItem('nanza_dev_content_mode', 'production');
        window.localStorage.setItem('nanza_dev_candidate_media', '0');
      } catch {
        // Ignore storage failures
      }
      window.history.replaceState(null, '', '/');
    }
    const { initDraftPreview } = await import('./lib/draftPreview.js');
    await initDraftPreview();
  }

  const router = createBrowserRouter([...studyRoutes, { path: '*', element: <App /> }]);

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}

boot();
