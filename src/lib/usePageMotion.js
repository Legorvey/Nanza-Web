import { useLayoutEffect } from 'react';
import { gsap, motion } from './motion.js';

export function usePageMotion(rootRef, routeKey) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || window.location.hash) return undefined;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const heading = root.querySelector('h1');
      if (!heading) return;
      const lead = root.querySelector('[data-page-lead]');
      const timeline = gsap.timeline({ defaults: { ease: motion.ease } });
      timeline.fromTo(heading, { x: -18 }, {
        x: 0, duration: 0.7, clearProps: 'transform',
      });
      if (lead) timeline.fromTo(lead, { y: 10 }, {
        y: 0, duration: 0.6, clearProps: 'transform',
      }, 0.1);
      // Route heading focus is automatic; deliberate keyboard input finishes the entrance.
      const finish = () => timeline.progress(1).pause();
      root.addEventListener('keydown', finish);
      return () => root.removeEventListener('keydown', finish);
    }, root);
    return () => media.revert();
  }, [rootRef, routeKey]);
}
