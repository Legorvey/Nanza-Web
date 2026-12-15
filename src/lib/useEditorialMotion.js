import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, motion } from './motion.js';
import { createProjectReveal } from './projectReveal.js';
import { attachScrollReveal } from './scrollReveal.js';
import { useNavigationType } from 'react-router';

export function useEditorialMotion(rootRef) {
  const navigationType = useNavigationType();
  useLayoutEffect(() => {
    const root = rootRef.current;
    const media = gsap.matchMedia();
    let alive = true;
    let frame;

    media.add(
      '(prefers-reduced-motion: no-preference)',
      (context) => {
        const reveals = [];
        const createReveal = (element, build) => {
          const timeline = gsap.timeline({
            paused: true,
            defaults: { duration: motion.reveal, ease: motion.ease },
          });
          build(timeline);
          timeline.finishReveal = attachScrollReveal(element, timeline,
            element.querySelectorAll('.capabilities__name, .capabilities__item, .figure__frame'), context);
          reveals.push({ element, timeline });
        };

        root.querySelectorAll('[data-motion="project"]').forEach((element) => {
          reveals.push({ element, timeline: createProjectReveal(element, context) });
        });

        root.querySelectorAll('.capabilities__row').forEach((element) => {
          createReveal(element, (timeline) => {
            timeline.fromTo(
              element.querySelector('.capabilities__name'),
              { x: 18 },
              { x: 0, duration: 0.65, clearProps: 'transform' },
              0,
            );
            timeline.fromTo(
              element.querySelectorAll('.capabilities__item'),
              { y: 14 },
              { y: 0, duration: 0.6, stagger: 0.07, clearProps: 'transform' },
              0.1,
            );
          });
        });

        root.querySelectorAll('[data-motion="portrait"]').forEach((element) => {
          const frame = element.querySelector('.figure__frame');
          const image = element.querySelector('.figure__img');
          createReveal(element, (timeline) => {
            timeline.fromTo(
              frame,
              { clipPath: 'inset(0% 0% 24% 0%)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 1.05,
                clearProps: 'clipPath',
              },
              0,
            );
            if (image)
              timeline.fromTo(
                image,
                { scale: 1.05 },
                { scale: 1, duration: 1.05, clearProps: 'transform' },
                0,
              );
          });
        });

        if (navigationType !== 'POP' && document.startViewTransition)
          reveals.forEach(({ timeline }) => timeline.progress(1).pause());

        const finishFocusedReveal = (event) => {
          reveals.forEach(({ element, timeline }) => {
            if (element.contains(event.target)) timeline.finishReveal();
          });
        };
        root.addEventListener('focusin', finishFocusedReveal);
        frame = requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => {
          cancelAnimationFrame(frame);
          root.removeEventListener('focusin', finishFocusedReveal);
        };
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
  }, [rootRef, navigationType]);
}
