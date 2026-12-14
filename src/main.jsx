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
const router = createBrowserRouter([...studyRoutes, { path: '*', element: <App /> }]);

async function boot() {
  if (import.meta.env.DEV) {
    const { initDraftPreview } = await import('./lib/draftPreview.js');
    await initDraftPreview();
  }

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}

boot();
