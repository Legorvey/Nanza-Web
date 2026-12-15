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
        const targets = [header, ...spreads].filter(Boolean);
        const animations = [];

        targets.forEach((target, index) => {
          const isHeader = index === 0 && target === header;
          const yOffset = isHeader ? 18 : 22;
          const duration = isHeader ? 0.56 : 0.62;

          const tl = gsap.timeline({
            paused: true,
            defaults: { duration, ease: motion.ease },
          });
          tl.fromTo(
            target,
            { y: yOffset, opacity: 0 },
            { y: 0, opacity: 1, clearProps: 'transform,opacity' },
            0,
          );

          const trigger = ScrollTrigger.create({
            trigger: target,
            start: () => getRevealStart(target),
            invalidateOnRefresh: true,
            once: true,
            onEnter: () => tl.play(),
            onEnterBack: () => tl.progress(1).pause(),
          });

          if (
            target.getBoundingClientRect().top <
            (window.innerHeight || 900) * 0.25
          ) {
            tl.progress(1).pause();
            trigger.kill();
          }

          animations.push(tl);
        });

        const rareEls = Array.from(section.querySelectorAll('[data-rare-shine]'));
        const rareCleanups = [];
        rareEls.forEach((rareEl) => {
          let shineTween = null;
          const playShine = () => {
            if (shineTween && shineTween.isActive()) return;
            shineTween = gsap.fromTo(
              rareEl,
              { backgroundPosition: '100% 0%' },
              {
                backgroundPosition: '0% 0%',
                duration: 2.8,
                ease: 'power1.inOut',
                overwrite: 'auto',
              },
            );
          };

          ScrollTrigger.create({
            trigger: rareEl,
            start: 'top 78%',
            once: true,
            onEnter: playShine,
          });

          rareEl.addEventListener('pointerenter', playShine);
          rareCleanups.push(() => rareEl.removeEventListener('pointerenter', playShine));
        });

        const finishAll = () => {
          animations.forEach((anim) => anim.progress(1).pause());
        };
        section.addEventListener('focusin', finishAll);
        return () => {
          section.removeEventListener('focusin', finishAll);
          rareCleanups.forEach((fn) => fn());
        };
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
