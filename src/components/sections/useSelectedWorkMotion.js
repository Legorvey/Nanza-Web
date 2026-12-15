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
        const spreads = Array.from(section.querySelectorAll('.selected-work__spread'));
        const entrances = [];

        if (header || spreads[0]) {
          const handoff = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top 96%',
              end: 'top 34%',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });

          if (header) {
            handoff.fromTo(
              header,
              { y: 28 },
              { y: 0, ease: 'none' },
              0,
            );
          }

          if (spreads[0]) {
            const firstFrame = spreads[0].querySelector('[data-visual-frame]');
            const firstMedia = spreads[0].querySelector('[data-visual-parallax]');
            const firstCopy = spreads[0].querySelector('[data-spread-copy]');

            if (firstFrame) {
              handoff.fromTo(
                firstFrame,
                { y: 24, clipPath: 'inset(6% 0% 0% 0%)' },
                { y: 0, clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' },
                0.04,
              );
            }
            if (firstMedia && firstFrame?.classList.contains('project-visual--image')) {
              handoff.fromTo(
                firstMedia,
                { scale: 1.04 },
                { scale: 1, ease: 'none' },
                0.04,
              );
            }
            if (firstCopy) {
              handoff.fromTo(
                firstCopy,
                { y: 20 },
                { y: 0, ease: 'none' },
                0.08,
              );
            }
          }
          entrances.push(handoff);
        }

        spreads.slice(1).forEach((spread) => {
          const frame = spread.querySelector('[data-visual-frame]');
          const copy = spread.querySelector('[data-spread-copy]');
          const broadsheet = spread.querySelector('.spread-broadsheet__metrics');

          const tl = gsap.timeline({
            paused: true,
            defaults: { duration: motion.reveal, ease: motion.ease },
          });

          if (frame) {
            tl.fromTo(
              frame,
              { clipPath: 'inset(6% 0% 0% 0%)', y: 20 },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                y: 0,
                clearProps: 'transform,clipPath',
              },
              0,
            );
          }

          if (copy) {
            tl.fromTo(
              copy,
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, clearProps: 'transform,opacity' },
              0.08,
            );
          }

          if (broadsheet) {
            tl.fromTo(
              broadsheet,
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, clearProps: 'transform,opacity' },
              0.14,
            );
          }

          ScrollTrigger.create({
            trigger: spread,
            start: 'top 86%',
            once: true,
            onEnter: () => tl.play(),
          });

          entrances.push(tl);
        });

        const finishAll = () => {
          entrances.forEach((tl) => tl.progress(1).pause());
        };
        section.addEventListener('focusin', finishAll);
        return () => section.removeEventListener('focusin', finishAll);
      },
      section,
    );

    media.add(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      () => {
        const spreads = Array.from(section.querySelectorAll('.selected-work__spread'));
        spreads.slice(1).forEach((spread) => {
          const parallax = spread.querySelector('[data-visual-parallax]');
          if (!parallax) return;
          gsap.fromTo(
            parallax,
            { yPercent: -2.5 },
            {
              yPercent: 2.5,
              ease: 'none',
              scrollTrigger: {
                trigger: spread,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            },
          );
        });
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
