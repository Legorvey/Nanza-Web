import { gsap, ScrollTrigger, motion } from './motion.js';

// Revisit motion settles content into place without closing its image or hiding facts.
export function attachScrollReveal(element, timeline, targets, context) {
  let revisit;
  const replay = context.add(null, () => {
    timeline.progress(1).pause();
    revisit?.kill();
    revisit = gsap.fromTo(targets, { y: -12 }, {
      y: 0,
      duration: 0.65,
      ease: motion.ease,
      overwrite: 'auto',
      clearProps: 'transform',
    });
  });
  const trigger = ScrollTrigger.create({
    trigger: element,
    start: 'top 86%',
    end: 'bottom top',
    onEnter: () => timeline.play(),
    onLeave: () => timeline.progress(1).pause(),
    onEnterBack: () => {
      if (!element.contains(document.activeElement)) replay();
    },
    onLeaveBack: () => {
      revisit?.progress(1).pause();
      timeline.progress(1).pause();
    },
  });
  return () => {
    revisit?.progress(1).pause();
    timeline.progress(1).pause();
    trigger.kill();
  };
}
