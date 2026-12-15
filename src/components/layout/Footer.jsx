/* Adapted from LivingFurFooter by Systra Tools (@systra-tools, MIT License). */

import { useMemo, useRef } from 'react';
import { Link } from 'react-router';
import { layoutCopy } from '../../content/interface.js';
import { siteConfig } from '../../content/site.config.js';
import { supportsPageTransition } from '../../lib/navigation.js';
import {
  isCandidateMediaActive,
  isDraftPreviewActive,
  toggleCandidateMedia,
  toggleDraftPreview,
} from '../../lib/previewState.js';
import { scrollPageTo } from '../../lib/scroll.js';
import { useLivingFurEngine } from './living-fur/useLivingFurEngine.js';
import './Footer.css';

export function Footer() {
  const footerRef = useRef(null);
  const stageRef = useRef(null);
  const imgRef = useRef(null);
  const furCanvasRef = useRef(null);
  const burstCanvasRef = useRef(null);
  const babyCanvasRef = useRef(null);
  const miniControlsRef = useRef(null);
  const miniClearRef = useRef(null);
  const eyesRef = useRef(null);
  const petButtonRef = useRef(null);
  const brandRef = useRef(null);
  const brandCanvasRef = useRef(null);
  const soundToggleRef = useRef(null);
  const soundLabelRef = useRef(null);

  const refs = useMemo(
    () => ({
      footerRef,
      stageRef,
      imgRef,
      furCanvasRef,
      burstCanvasRef,
      babyCanvasRef,
      miniControlsRef,
      miniClearRef,
      eyesRef,
      petButtonRef,
      brandRef,
      brandCanvasRef,
      soundToggleRef,
      soundLabelRef,
    }),
    [],
  );

  useLivingFurEngine(refs);

  const draftsActive = import.meta.env.DEV && isDraftPreviewActive();
  const mediaActive = import.meta.env.DEV && isCandidateMediaActive();

  const handleBackToTop = (event) => {
    event.preventDefault();
    scrollPageTo(0);
    document.querySelector('.site-wordmark')?.focus({ preventScroll: true });
  };

  return (
    <footer id="contact" ref={footerRef} className="living-footer">
      <div className="living-footer__shell">
        <div className="living-footer__top">
          <Link
            ref={brandRef}
            to="/"
            viewTransition={supportsPageTransition()}
            className="living-footer__brand"
            aria-label={`${siteConfig.name}, return home`}
          >
            <img
              src="/images/favicon.png"
              alt=""
              width={42}
              height={42}
              decoding="async"
              className="living-footer__brand-logo"
            />
            <span className="living-footer__wordmark-text">
              {siteConfig.name}
            </span>
            <canvas
              ref={brandCanvasRef}
              className="living-footer__brand-fur"
              aria-hidden="true"
            />
          </Link>

          <div className="living-footer__nav-groups">
            <nav
              className="living-footer__group"
              aria-label={layoutCopy.pages}
            >
              <h2 className="living-footer__group-title">Pages</h2>
              <Link
                to="/"
                viewTransition={supportsPageTransition()}
                className="living-footer__link"
              >
                {layoutCopy.home}
              </Link>
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  viewTransition={supportsPageTransition()}
                  className="living-footer__link"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <nav
              className="living-footer__group"
              aria-label={layoutCopy.elsewhere}
            >
              <h2 className="living-footer__group-title">Connect</h2>
              {siteConfig.socials.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="living-footer__link"
                >
                  {social.label}
                  <span className="sr-only">{layoutCopy.newTab}</span>
                </a>
              ))}
              <a
                href={siteConfig.resume.href}
                target="_blank"
                rel="noopener noreferrer"
                className="living-footer__link"
              >
                {siteConfig.resume.label}
                <span className="sr-only">{layoutCopy.newTab}</span>
              </a>
            </nav>

            <div className="living-footer__group">
              <a
                href="#top"
                className="living-footer__link"
                onClick={handleBackToTop}
              >
                {layoutCopy.backTop}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div ref={stageRef} className="living-footer__stage">
        <img
          ref={imgRef}
          className="living-footer__fur-image"
          src="/images/footer/fur-blush.webp"
          alt=""
          width="1448"
          height="946"
          decoding="async"
        />
        <canvas
          ref={furCanvasRef}
          className="living-footer__fur-canvas"
          aria-hidden="true"
        />
        <div ref={eyesRef} className="living-footer__eyes" aria-hidden="true">
          <div className="living-footer__eye">
            <div className="living-footer__pupil" />
            <div className="living-footer__lid" />
          </div>
          <div className="living-footer__eye">
            <div className="living-footer__pupil" />
            <div className="living-footer__lid" />
          </div>
        </div>
      </div>

      <button
        ref={petButtonRef}
        type="button"
        className="living-footer__hit"
        aria-label="Interactive plush character. Click to pet or release fur, double-click to reset grooming, hold to spawn draggable mini characters."
      >
        <span className="sr-only">Interact with plush character</span>
      </button>

      <canvas
        ref={babyCanvasRef}
        className="living-footer__baby-layer"
        aria-hidden="true"
      />
      <div
        ref={miniControlsRef}
        className="living-footer__mini-controls"
        aria-label="Movable mini characters"
      />
      <button
        ref={miniClearRef}
        type="button"
        className="living-footer__mini-clear"
        hidden
      >
        Reset minis
      </button>

      <div className="living-footer__play-hint" aria-hidden="true">
        <span>Made to be touched.</span>
        Brush, click or hold.
        <br />
        Grab and toss the minis.
      </div>

      <canvas
        ref={burstCanvasRef}
        className="living-footer__burst"
        aria-hidden="true"
      />

      <div className="living-footer__meta">
        <div className="living-footer__meta-shell">
          <div className="living-footer__legal-left">
            <span className="living-footer__copyright tabular-nums">
              &copy; {new Date().getFullYear()} {siteConfig.name}
            </span>
            <button
              ref={soundToggleRef}
              type="button"
              className="living-footer__sound-toggle"
              aria-pressed="false"
              aria-label="Enable sound"
              title="Sound off (click to enable)"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M11 5 6 9H3v6h3l5 4z" />
                <g className="living-footer__sound-waves">
                  <path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" />
                </g>
                <path
                  className="living-footer__sound-off"
                  d="m16 9 5 6m0-6-5 6"
                />
              </svg>
              <span ref={soundLabelRef}>Sound off</span>
            </button>
          </div>

          {import.meta.env.DEV ? (
            <div
              className="living-footer__dev"
              aria-label="Development preview controls"
            >
              <button
                type="button"
                className="living-footer__dev-btn"
                aria-pressed={draftsActive}
                onClick={toggleDraftPreview}
              >
                {draftsActive
                  ? 'Review: 9 drafts (view production)'
                  : 'Production: 6 published (view 9 drafts)'}
              </button>
              {draftsActive ? (
                <button
                  type="button"
                  className="living-footer__dev-btn"
                  aria-pressed={mediaActive}
                  onClick={toggleCandidateMedia}
                >
                  {mediaActive ? 'Candidate photos: On' : 'Candidate photos: Off'}
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
