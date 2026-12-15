import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const motion = {
  reveal: 0.85,
  hero: 1.1,
  ease: 'power3.out',
};
