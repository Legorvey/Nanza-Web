import Lenis from 'lenis';

let lenis;

export function startSmoothScrolling() {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

  const updateMotionPreference = () => {
    lenis?.destroy();
    lenis = undefined;

    if (!motionPreference.matches) {
      lenis = new Lenis({
        autoRaf: true,
        smoothWheel: true,
        lerp: 0.1,
        // Keep the browser's native touch momentum and keyboard scrolling.
        syncTouch: false,
      });
    }
  };

  updateMotionPreference();
  motionPreference.addEventListener('change', updateMotionPreference);
  // Update immediately when lazy content arrives, before the next wheel event.
  const contentObserver = new ResizeObserver(() => lenis?.resize());
  contentObserver.observe(document.body);

  return () => {
    contentObserver.disconnect();
    motionPreference.removeEventListener('change', updateMotionPreference);
    lenis?.destroy();
    lenis = undefined;
  };
}

export function scrollPageTo(target, { immediate = false } = {}) {
  if (lenis) {
    // Refresh dimensions after lazy routes or images change the page height.
    lenis.resize();
    lenis.scrollTo(target, { immediate });
  } else if (target instanceof Element) {
    target.scrollIntoView({ behavior: 'instant' });
  } else {
    window.scrollTo({ top: target, behavior: 'instant' });
  }
}
