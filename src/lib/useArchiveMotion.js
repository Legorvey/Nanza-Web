import { useLayoutEffect, useRef } from 'react';
import { Flip } from 'gsap/Flip';
import { useNavigationType } from 'react-router';
import { gsap, ScrollTrigger, motion } from './motion.js';

gsap.registerPlugin(Flip);

export function useArchiveMotion(rootRef, filter) {
  const navigationType = useNavigationType();
  const stateRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const previousState = stateRef.current;
    stateRef.current = null;
    const media = gsap.matchMedia();
    let alive = true;

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const entries = [...root.querySelectorAll('.work-entry')];
        const animations = [];

        if (previousState && entries.length > 0) {
          animations.push(
            Flip.from(previousState, {
              targets: entries,
              duration: 0.62,
              ease: 'power3.inOut',
              scale: false,
              stagger: 0.03,
              onEnter: (elements) =>
                gsap.fromTo(
                  elements,
                  { y: 18, opacity: 0 },
                  {
                    y: 0,
                    opacity: 1,
                    duration: 0.55,
                    ease: motion.ease,
                    clearProps: 'transform,opacity',
                  },
                ),
              onComplete: () => ScrollTrigger.refresh(),
            }),
          );
        } else if (entries.length > 0) {
          entries.forEach((entry) => {
            const tl = gsap.timeline({
              paused: true,
              defaults: { duration: 0.75, ease: motion.ease },
            });
            tl.fromTo(
              entry,
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, clearProps: 'transform,opacity' },
              0,
            );
            ScrollTrigger.create({
              trigger: entry,
              start: 'top 90%',
              once: true,
              onEnter: () => tl.play(),
            });
            animations.push(tl);
          });
        }

        if (!previousState && navigationType !== 'POP' && document.startViewTransition) {
          animations.forEach((animation) => animation.progress(1).pause());
        }

        const finish = () =>
          animations.forEach((animation) => animation.progress(1).pause());
        root.addEventListener('focusin', finish);
        return () => root.removeEventListener('focusin', finish);
      },
      root,
    );

    document.fonts.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });

    return () => {
      alive = false;
      media.revert();
    };
  }, [rootRef, filter, navigationType]);

  return () => {
    stateRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? null
      : Flip.getState(rootRef.current?.querySelectorAll('.work-entry') || []);
  };
}
