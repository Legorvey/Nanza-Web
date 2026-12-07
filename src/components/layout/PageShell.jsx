import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { scrollPageTo, startSmoothScrolling } from '../../lib/scroll.js';
import { Footer } from './Footer.jsx';
import { Header } from './Header.jsx';

export function PageShell({ children }) {
  const mainRef = useRef(null);
  const previousPathRef = useRef(null);
  const { pathname, hash } = useLocation();

  useEffect(() => startSmoothScrolling(), []);

  useEffect(() => {
    const isInitialRoute = previousPathRef.current === null;
    const routeChanged = previousPathRef.current !== pathname;
    previousPathRef.current = pathname;

    if (routeChanged || !hash) {
      scrollPageTo(0, { immediate: true });
      if (routeChanged && !isInitialRoute) {
        mainRef.current?.focus({ preventScroll: true });
      }
    }

    if (hash) {
      const scrollToAnchor = () => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (!target) return false;
        scrollPageTo(target, { immediate: routeChanged });
        return true;
      };

      if (scrollToAnchor()) return undefined;

      // A lazy route can still be loading when its hash is first available.
      const observer = new MutationObserver(() => {
        if (scrollToAnchor()) observer.disconnect();
      });
      observer.observe(mainRef.current, { childList: true, subtree: true });
      return () => observer.disconnect();
    }

    return undefined;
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
