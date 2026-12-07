import { gsap, motion } from './motion.js';
import { attachScrollReveal } from './scrollReveal.js';

export function createProjectReveal(element, context) {
  const frame = element.querySelector('.figure__frame');
  const image = element.querySelector('.figure__img');
  const body = element.querySelector('[data-project-copy]');
  const timeline = gsap.timeline({
    paused: true,
    defaults: { duration: motion.reveal, ease: motion.ease },
  });
  timeline.fromTo(
    element,
    { '--rule-progress': 0 },
    { '--rule-progress': 1, duration: 0.65 },
    0,
  );
  timeline.fromTo(
    frame,
    { clipPath: 'inset(0% 100% 0% 0%)' },
    { clipPath: 'inset(0% 0% 0% 0%)', clearProps: 'clipPath' },
    0.08,
  );
  if (image)
    timeline.fromTo(
      image,
      { scale: 1.08 },
      { scale: 1, clearProps: 'transform' },
      0.08,
    );
  timeline.fromTo(body, { x: -16 }, { x: 0, clearProps: 'transform' }, 0.16);
  // Build before attaching: a direct hash scroll can happen before GSAP's next tick.
  const finish = attachScrollReveal(element, timeline, [frame, body], context);
  timeline.finishReveal = finish;
  return timeline;
}
