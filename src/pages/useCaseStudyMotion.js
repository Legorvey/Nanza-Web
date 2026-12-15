import { useLayoutEffect } from 'react';
import { useNavigationType } from 'react-router';
import { gsap, ScrollTrigger, motion } from '../lib/motion.js';

export function useCaseStudyMotion(articleRef, slug) {
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    const article = articleRef.current;
    if (!article) return undefined;

    const media = gsap.matchMedia();
    let alive = true;

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const entrances = [];
        const skipOpening = navigationType !== 'POP' && document.startViewTransition;

        if (!skipOpening) {
          const title = article.querySelector('.case-study__title');
          const summary = article.querySelector('.case-study__summary');
          const cover = article.querySelector('.case-study__hero-visual');
          const tl = gsap.timeline({ defaults: { ease: motion.ease } });

          if (title) {
            tl.fromTo(
              title,
              { y: 28, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.75, clearProps: 'transform,opacity' },
              0,
            );
          }
          if (summary) {
            tl.fromTo(
              summary,
              { y: 18, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.65, clearProps: 'transform,opacity' },
              0.08,
            );
          }
          if (cover) {
            tl.fromTo(
              cover,
              { clipPath: 'inset(6% 0% 0% 0%)', y: 18 },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                y: 0,
                duration: 0.85,
                clearProps: 'transform,clipPath',
              },
              0.12,
            );
          }
          entrances.push(tl);
        }

        article.querySelectorAll('.case-study__stage').forEach((stage) => {
          const tl = gsap.timeline({
            paused: true,
            defaults: { duration: 0.75, ease: motion.ease },
          });
          tl.fromTo(
            stage,
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, clearProps: 'transform,opacity' },
            0,
          );
          ScrollTrigger.create({
            trigger: stage,
            start: 'top 88%',
            once: true,
            onEnter: () => tl.play(),
          });
          entrances.push(tl);
        });

        const finish = () => entrances.forEach((tl) => tl.progress(1).pause());
        article.addEventListener('keydown', finish);
        article.addEventListener('focusin', finish);
        return () => {
          article.removeEventListener('keydown', finish);
          article.removeEventListener('focusin', finish);
        };
      },
      article,
    );

    document.fonts.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });

    return () => {
      alive = false;
      media.revert();
    };
  }, [articleRef, slug, navigationType]);
}
