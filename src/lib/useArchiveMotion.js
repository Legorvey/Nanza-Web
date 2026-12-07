import { useLayoutEffect, useRef } from 'react';
import { Flip } from 'gsap/Flip';
import { gsap, ScrollTrigger, motion } from './motion.js';
import { createProjectReveal } from './projectReveal.js';
import { attachScrollReveal } from './scrollReveal.js';

gsap.registerPlugin(Flip);

export function useArchiveMotion(rootRef, filter) {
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
      (context) => {
        const rows = [...root.querySelectorAll('.work-row')];
        const animations = previousState
          ? [
              Flip.from(previousState, {
                targets: rows,
                duration: 0.65,
                ease: 'power3.inOut',
                scale: false,
                stagger: 0.035,
                onEnter: (elements) =>
                  gsap.fromTo(
                    elements,
                    { y: 18 },
                    {
                      y: 0,
                      duration: 0.65,
                      ease: motion.ease,
                      clearProps: 'transform',
                    },
                  ),
                onComplete: () => ScrollTrigger.refresh(),
              }),
            ]
          : rows.map((row) => createProjectReveal(row, context));

        if (previousState) rows.forEach((row) => {
          const timeline = gsap.timeline({ paused: true });
          timeline.finishReveal = attachScrollReveal(row, timeline,
            row.querySelectorAll('.figure__frame, [data-project-copy]'), context);
          animations.push(timeline);
        });

        const finish = () =>
          animations.forEach((animation) => animation.finishReveal ? animation.finishReveal() : animation.progress(1));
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
  }, [rootRef, filter]);

  return () => {
    stateRef.current = window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches
      ? null
      : Flip.getState(rootRef.current?.querySelectorAll('.work-row') || []);
  };
}
