import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, motion } from '../../lib/motion.js';

export function useSelectedWorkMotion(sectionRef) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const media = gsap.matchMedia();
    let alive = true;

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const header = section.querySelector('.selected-work__header');
        const spreads = Array.from(section.querySelectorAll('.spread'));
        const animations = [];

        if (header || spreads[0]) {
          const handoff = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top 96%',
              end: 'top 36%',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });

          if (header) {
            handoff.fromTo(header, { y: 18 }, { y: 0, ease: 'none' }, 0);
          }

          if (spreads[0]) {
            const firstVisual = spreads[0].querySelector('[data-visual-frame]');
            const firstMedia = spreads[0].querySelector('[data-visual-parallax]');
            const firstCopy = spreads[0].querySelector('[data-spread-copy]');

            if (firstVisual) {
              handoff.fromTo(firstVisual, { y: 16 }, { y: 0, ease: 'none' }, 0.04);
              if (firstMedia && firstVisual.classList.contains('project-visual--image')) {
                handoff.fromTo(firstMedia, { scale: 1.03 }, { scale: 1, ease: 'none' }, 0.04);
              }
              if (firstCopy) {
                handoff.fromTo(firstCopy, { y: 16 }, { y: 0, ease: 'none' }, 0.04);
              }
            } else {
              handoff.fromTo(spreads[0], { y: 16 }, { y: 0, ease: 'none' }, 0.04);
            }
          }
          animations.push(handoff);
        }

        spreads.slice(1).forEach((spread) => {
          const tl = gsap.timeline({
            paused: true,
            defaults: { duration: 0.72, ease: motion.ease },
          });
          tl.fromTo(spread, { y: 20 }, { y: 0, clearProps: 'transform' }, 0);

          ScrollTrigger.create({
            trigger: spread,
            start: 'top 88%',
            once: true,
            onEnter: () => tl.play(),
          });
          animations.push(tl);
        });

        const finishAll = () => {
          animations.forEach((anim) => anim.progress(1).pause());
        };
        section.addEventListener('focusin', finishAll);
        return () => section.removeEventListener('focusin', finishAll);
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
