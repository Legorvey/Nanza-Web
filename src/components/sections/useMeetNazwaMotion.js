import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger } from '../../lib/motion.js';

export function useMeetNazwaMotion(sectionRef) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const media = gsap.matchMedia();
    let alive = true;

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const plane = section.querySelector('.meet-nazwa__plane');
        const mask = section.querySelector('.meet-nazwa__mask');
        const image = section.querySelector('.meet-nazwa__img');
        const header = section.querySelector('.meet-nazwa__heading');
        const copy = section.querySelector('.meet-nazwa__copy');

        const entrance = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 96%',
            end: 'top 28%',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        if (plane) {
          entrance.fromTo(
            plane,
            { y: 44, opacity: 0.65 },
            { y: 0, opacity: 1, ease: 'none' },
            0,
          );
        }

        if (mask) {
          entrance.fromTo(
            mask,
            { y: 34, clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.45 },
            { y: 0, clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, ease: 'none' },
            0,
          );
        }

        if (image) {
          entrance.fromTo(
            image,
            { scale: 1.03, transformOrigin: 'center top' },
            { scale: 1, ease: 'none' },
            0,
          );
        }

        if (header) {
          entrance.fromTo(
            header,
            { y: 30, opacity: 0.35 },
            { y: 0, opacity: 1, ease: 'none' },
            0.08,
          );
        }

        if (copy) {
          entrance.fromTo(
            copy,
            { y: 22, opacity: 0.4 },
            { y: 0, opacity: 1, ease: 'none' },
            0.16,
          );
        }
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
