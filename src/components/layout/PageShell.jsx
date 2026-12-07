import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { Footer } from './Footer.jsx';
import { Header } from './Header.jsx';

export function PageShell({ children }) {
  const mainRef = useRef(null);
  const isFirstRenderRef = useRef(true);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        target?.scrollIntoView();
      }
      return;
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }

    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
