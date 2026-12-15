import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, motion } from '../../lib/motion.js';

function getRevealStart(el) {
  const vh = window.innerHeight || 900;
  const h = el.offsetHeight || 0;
  if (h <= 0) return 'top 80%';
  const neededVisible = Math.min(h * 0.8, vh * 0.62);
  const topPct = Math.round(((vh - neededVisible) / vh) * 100);
  return `top ${Math.max(25, Math.min(82, topPct))}%`;
}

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
          defaults: { duration: 0.6, ease: motion.ease },
        });

        if (header) {
          tl.fromTo(
            header,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, clearProps: 'transform,opacity' },
            0,
          );
        }
        if (grid) {
          tl.fromTo(
            grid,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, clearProps: 'transform,opacity' },
            0.06,
          );
        }

        const trigger = ScrollTrigger.create({
          trigger: section,
          start: () => getRevealStart(section),
          invalidateOnRefresh: true,
          once: true,
          onEnter: () => tl.play(),
          onEnterBack: () => tl.progress(1).pause(),
        });

        if (
          section.getBoundingClientRect().top <
          (window.innerHeight || 900) * 0.25
        ) {
          tl.progress(1).pause();
          trigger.kill();
        }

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
