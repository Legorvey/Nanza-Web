import { useLayoutEffect } from 'react';
import { gsap, motion } from './motion.js';
import { useNavigationType } from 'react-router';

export function usePageMotion(rootRef, routeKey) {
  const navigationType = useNavigationType();
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || window.location.hash) return undefined;
    if (navigationType !== 'POP' && document.startViewTransition) return undefined;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const heading = root.querySelector('h1');
      if (!heading) return;
      const lead = root.querySelector('[data-page-lead]');
      const timeline = gsap.timeline({ defaults: { ease: motion.ease } });
      timeline.fromTo(heading, { y: 48, clipPath: 'inset(0% 0% 100% 0%)' }, {
        y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 1, clearProps: 'transform,clipPath',
      });
      if (lead) timeline.fromTo(lead, { y: 28 }, {
        y: 0, duration: 0.85, clearProps: 'transform',
      }, 0.1);
      // Route heading focus is automatic; deliberate keyboard input finishes the entrance.
      const finish = () => timeline.progress(1).pause();
      root.addEventListener('keydown', finish);
      return () => root.removeEventListener('keydown', finish);
    }, root);
    return () => media.revert();
  }, [rootRef, routeKey, navigationType]);
}
