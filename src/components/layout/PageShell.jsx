import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { scrollPageTo, startSmoothScrolling } from '../../lib/scroll.js';
import { Footer } from './Footer.jsx';
import { Header } from './Header.jsx';
import { layoutCopy } from '../../content/interface.js';
import { useImmersiveMotion } from '../../lib/useImmersiveMotion.js';
import './PageShell.css';

export function PageShell({ children }) {
  const mainRef = useRef(null);
  const previousPathRef = useRef(null);
  const { pathname, hash, search } = useLocation();

  useEffect(() => startSmoothScrolling(), []);

  useLayoutEffect(() => {
    const routeChanged = previousPathRef.current !== pathname;
    const shouldFocus = previousPathRef.current !== null && routeChanged;
    if (routeChanged) scrollPageTo(0, { immediate: true });

    const settleRoute = () => {
      const heading = mainRef.current?.querySelector('h1');
      if (!heading) return false;
      previousPathRef.current = pathname;
      if (shouldFocus) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
      if (hash) {
        let anchor;
        try {
          anchor = decodeURIComponent(hash.slice(1));
        } catch {
          return true;
        }
        const target = document.getElementById(anchor);
        if (target) scrollPageTo(target, { immediate: routeChanged });
      }
      return true;
    };

    if (settleRoute()) return undefined;
    // Wait for the lazy page before assigning its heading focus or resolving a hash.
    const observer = new MutationObserver(() => {
      if (settleRoute()) observer.disconnect();
    });
    observer.observe(mainRef.current, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname, hash]);

  useImmersiveMotion(mainRef, pathname + search);

  return (
    <div className="page-shell">
      <a href="#main" className="skip-link">
        {layoutCopy.skip}
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="page-shell__main">
        {children}
      </main>
      <Footer />
    </div>
  );
}
