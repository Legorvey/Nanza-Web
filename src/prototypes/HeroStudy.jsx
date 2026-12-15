import { useEffect, useLayoutEffect, useRef } from 'react';
import { studyCopy as copy } from '../content/heroStudies.js';
import { aboutContent } from '../content/about.js';
import { siteConfig } from '../content/site.config.js';
import { layoutCopy } from '../content/interface.js';
import mimu from '../content/projects/mimu.js';
import { gsap, ScrollTrigger } from '../lib/motion.js';
import { scrollPageTo, startSmoothScrolling } from '../lib/scroll.js';
import './studies.css';

function useStudyMotion(root, variant) {
  useEffect(() => startSmoothScrolling(), []);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const opening = gsap.timeline({ defaults: { duration: 0.75, ease: 'power3.out' } });
      if (!location.hash) {
        opening.from('.study-name span', variant === 'studio'
          ? { xPercent: i => i ? 9 : -9, stagger: 0.09 }
          : { yPercent: variant === 'journal' ? 22 : 60, stagger: 0.09 });
        opening.fromTo('.study-mask', { scaleY: 1 }, { scaleY: 0 }, 0);
      }
      const transition = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
        trigger: '.study-chapter', start: 'top bottom', end: 'center center', scrub: true,
      } });
      if (variant === 'editorial') {
        transition.from('.study-art', { scale: 0.94 }).from('.study-credit', { y: 35 }, 0);
      } else if (variant === 'journal') {
        gsap.to('.study-portrait img', { yPercent: 3, ease: 'none', scrollTrigger: {
          trigger: '.study-opening', start: 'top top', end: 'bottom top', scrub: true,
        } });
        transition.from('.study-art', { y: 42, rotation: -2 }).from('.study-credit', { y: -12 }, 0);
      } else {
        transition.from('.study-credit h2', { xPercent: -7 }).from('.study-rule', { scaleX: 0.18 }, 0);
      }
    }, root);
    let active = true;
    document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh(); });
    return () => { active = false; media.revert(); };
  }, [root, variant]);
}

function followSection(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const { hash } = event.currentTarget;
  const target = document.getElementById(hash.slice(1));
  event.preventDefault();
  if (location.hash !== hash) history.pushState(history.state, '', hash);
  target.focus({ preventScroll: true });
  scrollPageTo(target, { immediate: true });
}

export default function HeroStudy({ variant }) {
  const root = useRef(null);
  useStudyMotion(root, variant);
  const { src, alt, width, height } = aboutContent.portrait;
  return (
    <div className={`study study-${variant}`} ref={root}>
      <title>{copy.labels[variant]} | {siteConfig.name}</title>
      <meta name="robots" content="noindex" />
      <a className="skip-link" href="#study-main" onClick={followSection}>{layoutCopy.skip}</a>
      <header className="study-header">
        <a href="/" className="study-brand">{siteConfig.name}</a>
        <nav aria-label="Portfolio">{siteConfig.nav.map(link => <a key={link.to} href={link.to}>{link.label}</a>)}</nav>
      </header>
      <main id="study-main" tabIndex={-1}>
        <section className="study-opening">
          <h1 className="study-name">{copy[variant].map((line, i) => <span key={line}>{i > 0 && ' '}{line}</span>)}</h1>
          <figure className="study-portrait">
            <img src={src} alt={alt} width={width} height={height} fetchPriority="high" />
            <i className="study-mask" aria-hidden="true" />
          </figure>
          <div className="study-intro"><p>{copy.introduction}</p><p>{copy.practice}</p>
            <a className="study-action" href="#selected" onClick={followSection}>{copy.selected} <span aria-hidden="true">↓</span></a>
          </div>
        </section>
        <section className="study-chapter" id="selected" tabIndex={-1} aria-labelledby="project-name">
          <div className="study-rule" />
          <div className="study-credit"><p>{copy.selected}</p><h2 id="project-name">{mimu.organization}</h2>
            <p>{mimu.role}</p><a className="study-action" href="/work">{copy.allWork} <span aria-hidden="true">→</span></a>
          </div>
          <img className="study-art" src={mimu.cover.src} alt={mimu.cover.alt}
            width={mimu.cover.width} height={mimu.cover.height} loading="lazy" />
        </section>
      </main>
      <footer className="study-footer"><span>{siteConfig.name}</span><a href={`mailto:${siteConfig.email}`}>{copy.contact}</a></footer>
    </div>
  );
}
