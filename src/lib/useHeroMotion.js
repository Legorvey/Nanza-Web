import { useLayoutEffect } from 'react';
import { gsap, motion } from './motion.js';
import { attachScrollReveal } from './scrollReveal.js';

export function useHeroMotion(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    // A direct anchor visit should reach its content without an offscreen entrance.
    if (window.location.hash) return undefined;
    const media = gsap.matchMedia();
    media.add(
      '(prefers-reduced-motion: no-preference)',
      (context) => {
        const phrases = root.querySelectorAll('.hero__phrase');
        const strokes = [...root.querySelectorAll('[data-index-stroke]')];
        const lengths = strokes.map((path) => path.getTotalLength());
        const timeline = gsap.timeline({ defaults: { ease: motion.ease } });

        timeline.fromTo(
          phrases,
          { yPercent: 115, rotation: 2 },
          {
            yPercent: 0,
            rotation: 0,
            duration: motion.hero,
            stagger: 0.12,
            clearProps: 'transform',
          },
          0,
        );
        timeline.fromTo(
          root.querySelector('.hero__subheadline'),
          { y: 12 },
          { y: 0, duration: 0.65, clearProps: 'transform' },
          0.3,
        );
        timeline.fromTo(
          strokes,
          {
            strokeDasharray: (i) => lengths[i],
            strokeDashoffset: (i) => lengths[i],
          },
          {
            strokeDashoffset: 0,
            duration: 0.8,
            stagger: 0.08,
            clearProps: 'strokeDasharray,strokeDashoffset',
          },
          0.22,
        );
        timeline.fromTo(
          root.querySelectorAll('.discipline-index__name'),
          { x: 12 },
          { x: 0, duration: 0.75, stagger: 0.08, clearProps: 'transform' },
          0.3,
        );

        const complete = attachScrollReveal(root, timeline, phrases, context);
        root.addEventListener('focusin', complete);
        return () => root.removeEventListener('focusin', complete);
      },
      root,
    );
    return () => media.revert();
  }, [rootRef]);
}
