import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, motion } from '../../lib/motion.js';

export function useDisciplinesMotion(sectionRef) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const media = gsap.matchMedia();
    let alive = true;

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const header = section.querySelector('.disciplines__header');
        const rows = Array.from(section.querySelectorAll('.disciplines__row'));

        const tl = gsap.timeline({
          paused: true,
          defaults: { duration: 0.75, ease: motion.ease },
        });

        if (header) {
          tl.fromTo(
            header,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, clearProps: 'transform,opacity' },
            0,
          );
        }

        if (rows.length > 0) {
          tl.fromTo(
            rows,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.08,
              clearProps: 'transform,opacity',
            },
            0.08,
          );
        }

        ScrollTrigger.create({
          trigger: section,
          start: 'top 84%',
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
}
