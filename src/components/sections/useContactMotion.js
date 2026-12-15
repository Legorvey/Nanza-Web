import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, motion } from '../../lib/motion.js';

function getRevealStart(el) {
  const vh = window.innerHeight || 900;
  const h = el.offsetHeight || 0;
  if (h <= 0) return 'top 80%';
  const neededVisible = Math.min(h * 0.8, vh * 0.62);
  const topPct = Math.round(((vh - neededVisible) / vh) * 100);
  return `top ${Math.max(25, Math.min(82, topPct))}%`;
}

export function useContactMotion(sectionRef) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const media = gsap.matchMedia();
    let alive = true;

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const content = section.querySelector('.contact-band__content');

        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: motion.ease },
        });

        if (content) {
          tl.fromTo(
            content,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.58, clearProps: 'transform,opacity' },
            0,
          );
        }

        const trigger = ScrollTrigger.create({
          trigger: section,
          start: () => getRevealStart(section),
          invalidateOnRefresh: true,
          once: true,
          onEnter: () => tl.play(),
          onEnterBack: () => tl.progress(1).pause(),
        });

        if (
          section.getBoundingClientRect().top <
          (window.innerHeight || 900) * 0.25
        ) {
          tl.progress(1).pause();
          trigger.kill();
        }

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
