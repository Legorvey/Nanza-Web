import { useLayoutEffect } from 'react';
import { gsap } from '../../../lib/motion.js';

export function useArtworkMotion(heroRef) {
  useLayoutEffect(() => {
    const hero = heroRef.current;
    const media = gsap.matchMedia();
    const motionAllowed = '(prefers-reduced-motion: no-preference)';

    media.add(motionAllowed, () => {
      const exit = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: hero, start: 'bottom bottom', end: 'bottom 35%', scrub: true },
      });
      hero.querySelectorAll('.hero-art').forEach((art) => {
        const direction = art.classList.contains('hero-art--left') ? -1 : 1;
        if (!window.location.hash && window.scrollY < 1) {
          gsap.from(art.querySelectorAll('[data-art-object]'), {
            opacity: 0, x: direction * 19, y: 21, rotation: direction * 4,
            transformOrigin: '50% 80%', delay: 0.32, duration: 0.69,
            stagger: 0.075, ease: 'power2.out',
          });
        }
        exit.to(art, { opacity: 0, xPercent: direction * 6, yPercent: 7 }, 0);
      });
    }, hero);

    media.add(`${motionAllowed} and (min-width: 768px) and (hover: hover) and (pointer: fine)`, () => {
      const layers = Array.from(hero.querySelectorAll('[data-art-depth]'), (layer) => ({
        distance: Number(layer.dataset.artDepth),
        x: gsap.quickTo(layer, 'x', { duration: 0.45, ease: 'power2.out' }),
        y: gsap.quickTo(layer, 'y', { duration: 0.45, ease: 'power2.out' }),
      }));
      const move = (x, y) => layers.forEach((layer) => {
        layer.x(x * layer.distance);
        layer.y(y * layer.distance);
      });
      const track = (event) => {
        if (event.pointerType === 'mouse') {
          move(2 * event.clientX / window.innerWidth - 1, 2 * event.clientY / window.innerHeight - 1);
        }
      };
      const rest = () => move(0, 0);
      hero.addEventListener('pointermove', track);
      hero.addEventListener('pointerleave', rest);
      return () => {
        hero.removeEventListener('pointermove', track);
        hero.removeEventListener('pointerleave', rest);
      };
    }, hero);
    return () => media.revert();
  }, [heroRef]);
}
