import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, motion } from '../../lib/motion.js';

export function useContactMotion(sectionRef) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const media = gsap.matchMedia();
    let alive = true;

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const heading = section.querySelector('.contact-band__heading');
        const body = section.querySelector('.contact-band__grid');

        const tl = gsap.timeline({
          paused: true,
          defaults: { duration: 0.8, ease: motion.ease },
        });

        if (heading) {
          tl.fromTo(
            heading,
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, clearProps: 'transform,opacity' },
            0,
          );
        }

        if (body) {
          tl.fromTo(
            body,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, clearProps: 'transform,opacity' },
            0.1,
          );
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
}
