import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, motion } from '../../lib/motion.js';

export function useDisciplinesMotion(sectionRef, panelRef, activeId) {
  const mountedRef = useRef(false);
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const media = gsap.matchMedia();
    let alive = true;

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const header = section.querySelector('.focus-section__heading');
        const grid = section.querySelector('.focus-section__grid');

        const tl = gsap.timeline({
          paused: true,
          defaults: { duration: 0.65, ease: motion.ease },
        });

        if (header) {
          tl.fromTo(header, { y: 14 }, { y: 0, clearProps: 'transform' }, 0);
        }
        if (grid) {
          tl.fromTo(grid, { y: 18 }, { y: 0, clearProps: 'transform' }, 0.06);
        }

        ScrollTrigger.create({
          trigger: section,
          start: 'top 86%',
          once: true,
          onEnter: () => tl.play(),
        });

        const finish = () => tl.progress(1).pause();
        section.addEventListener('focusin', finish);
        return () => section.removeEventListener('focusin', finish);
      },
      section,
    );

    document.fonts.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });

    return () => {
      alive = false;
      media.revert();
    };
  }, [sectionRef]);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return undefined;
    }
    const panel = panelRef.current;
    if (!panel) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const illustration = panel.querySelector('.focus-panel__illustration-wrap');
    const body = panel.querySelector('.focus-panel__body');
    const tl = gsap.timeline({ defaults: { ease: motion.ease } });

    if (illustration) {
      tl.fromTo(
        illustration,
        { y: 10, scale: 0.96, opacity: 0.35 },
        { y: 0, scale: 1, opacity: 1, duration: 0.36, clearProps: 'transform,opacity' },
        0,
      );
    }
    if (body) {
      tl.fromTo(
        body,
        { y: 6, opacity: 0.72 },
        { y: 0, opacity: 1, duration: 0.26, clearProps: 'transform,opacity' },
        0.04,
      );
    }

    return () => tl.kill();
  }, [panelRef, activeId]);
}
