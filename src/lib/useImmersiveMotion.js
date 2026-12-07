import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, motion } from './motion.js';

export function useImmersiveMotion(rootRef, route) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    const media = gsap.matchMedia();
    let alive = true;

    media.add('(prefers-reduced-motion: no-preference)', (context) => {
      const entrances = [];
      root.querySelectorAll('h2, .about-timeline__role, .about-lists__heading').forEach((heading) => {
        let initiallyVisible = heading.getBoundingClientRect().top < window.innerHeight;
        const timeline = gsap.timeline({ paused: true });
        timeline.fromTo(heading, { y: 36, clipPath: 'inset(0% 0% 100% 0%)' }, {
          y: 0, clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.95, ease: motion.ease, clearProps: 'transform,clipPath',
        });
        ScrollTrigger.create({
          trigger: heading,
          start: 'top 92%',
          end: 'bottom -8%',
          onEnter: () => {
            if (initiallyVisible) timeline.progress(1).pause();
            else timeline.restart();
            initiallyVisible = false;
          },
          onEnterBack: () => timeline.restart(),
          onLeave: () => timeline.progress(1).pause(),
          onLeaveBack: () => timeline.progress(1).pause(),
        });
        entrances.push(timeline);
      });

      const finish = () => entrances.forEach((timeline) => timeline.progress(1).pause());
      root.addEventListener('keydown', finish);
      context.add(() => () => root.removeEventListener('keydown', finish));
    }, root);

    media.add('(min-width: 640px) and (prefers-reduced-motion: no-preference)', () => {
      root.querySelectorAll('.figure__img').forEach((image) => {
        const frame = image.closest('.figure__frame');
        const distance = () => Math.min(36, frame.clientHeight * 0.06);
        gsap.fromTo(image, { '--image-drift': () => `${distance()}px` }, {
          '--image-drift': () => `${-distance()}px`,
          ease: 'none',
          scrollTrigger: {
            trigger: frame, start: 'top bottom', end: 'bottom top',
            scrub: 0.8, invalidateOnRefresh: true,
          },
        });
      });
      const aside = root.querySelector('.hero__aside');
      if (aside) gsap.to(aside, {
        y: -55, ease: 'none',
        scrollTrigger: { trigger: aside.closest('.hero'), start: 'top top', end: 'bottom top', scrub: 0.8 },
      });
    }, root);

    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', (context) => {
      const cleanups = [];
      root.querySelectorAll('.editorial-project, [data-motion="portrait"]').forEach((row) => {
        const figure = row.querySelector('.figure');
        if (!figure) return;
        const image = figure.querySelector('.figure__img');
        const enter = context.add(null, () => {
          gsap.to(figure, { y: -10, rotation: -1.25, duration: 0.65, ease: motion.ease, overwrite: 'auto' });
          if (image) gsap.to(image, { '--image-scale': 1.2, duration: 0.8, ease: motion.ease, overwrite: 'auto' });
        });
        const leave = context.add(null, () => {
          gsap.to(figure, { y: 0, rotation: 0, duration: 0.65, ease: motion.ease, overwrite: 'auto', clearProps: 'transform' });
          if (image) gsap.to(image, { '--image-scale': 1.14, duration: 0.8, ease: motion.ease, overwrite: 'auto' });
        });
        row.addEventListener('pointerenter', enter);
        row.addEventListener('pointerleave', leave);
        row.addEventListener('focusin', leave);
        cleanups.push(() => {
          row.removeEventListener('pointerenter', enter);
          row.removeEventListener('pointerleave', leave);
          row.removeEventListener('focusin', leave);
        });
      });
      return () => cleanups.forEach((cleanup) => cleanup());
    }, root);

    document.fonts.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
    return () => { alive = false; media.revert(); };
  }, [rootRef, route]);
}
