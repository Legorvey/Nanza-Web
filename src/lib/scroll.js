import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './motion.js';

let lenis;

export function startSmoothScrolling() {
  const motionPreference = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  );
  let stopClock = () => {};
  const updateMotionPreference = () => {
    stopClock();
    lenis?.destroy();
    lenis = undefined;
    if (!motionPreference.matches) {
      lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        lerp: 0.1,
        // Preserve native touch momentum and keyboard scrolling.
        syncTouch: false,
      });
      const instance = lenis;
      const tick = (time) => instance.raf(time * 1000);
      instance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      stopClock = () => {
        gsap.ticker.remove(tick);
        instance.off('scroll', ScrollTrigger.update);
      };
    }
  };

  updateMotionPreference();
  motionPreference.addEventListener('change', updateMotionPreference);
  const contentObserver = new ResizeObserver(() => lenis?.resize());
  contentObserver.observe(document.body);

  return () => {
    contentObserver.disconnect();
    stopClock();
    motionPreference.removeEventListener('change', updateMotionPreference);
    lenis?.destroy();
    lenis = undefined;
  };
}

export function scrollPageTo(target, { immediate = false } = {}) {
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(target, { immediate });
  } else if (target instanceof Element) {
    target.scrollIntoView({ behavior: 'instant' });
  } else {
    window.scrollTo({ top: target, behavior: 'instant' });
  }
}
