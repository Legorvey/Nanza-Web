import { useState } from 'react';
import { Link } from 'react-router';
import { contactCopy, layoutCopy } from '../../content/interface.js';
import { siteConfig } from '../../content/site.config.js';
import { supportsPageTransition } from '../../lib/navigation.js';
import {
  isCandidateMediaActive,
  isDraftPreviewActive,
  toggleCandidateMedia,
  toggleDraftPreview,
} from '../../lib/previewState.js';
import { scrollPageTo } from '../../lib/scroll.js';
import { Container } from './Container.jsx';
import './Footer.css';

export function Footer() {
  const [copyStatus, setCopyStatus] = useState('');
  const draftsActive = import.meta.env.DEV && isDraftPreviewActive();
  const mediaActive = import.meta.env.DEV && isCandidateMediaActive();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyStatus(contactCopy.success);
    } catch {
      setCopyStatus(contactCopy.fallback(siteConfig.email));
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const handleBackToTop = (event) => {
    event.preventDefault();
    scrollPageTo(0);
    document.querySelector('.site-wordmark')?.focus({ preventScroll: true });
  };

  return (
    <footer className="site-footer rule-top">
      <Container>
        <div className="site-footer__colophon">
          <div className="site-footer__identity">
            <p className="site-footer__name">{siteConfig.name}</p>
            <p className="site-footer__role">{siteConfig.role}</p>
          </div>

          <div className="site-footer__links-wrap">
            <nav aria-label={layoutCopy.pages}>
              <ul className="site-footer__inline-list">
                <li>
                  <Link
                    to="/"
                    viewTransition={supportsPageTransition()}
                    className="site-footer__link"
                  >
                    {layoutCopy.home}
                  </Link>
                </li>
                {siteConfig.nav.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      viewTransition={supportsPageTransition()}
                      className="site-footer__link"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={siteConfig.resume.href}
                    target="_blank"
                    rel="noreferrer"
                    className="site-footer__link"
                  >
                    {siteConfig.resume.label}
                    <span className="sr-only">{layoutCopy.newTab}</span>
                  </a>
                </li>
                {siteConfig.socials.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="site-footer__link"
                    >
                      {social.label}
                      <span className="sr-only">{layoutCopy.newTab}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="site-footer__contact-row">
              <a
                href={`mailto:${siteConfig.email}`}
                className="site-footer__link"
              >
                {siteConfig.email}
              </a>
              <button
                type="button"
                className="site-footer__copy"
                onClick={handleCopyEmail}
              >
                {contactCopy.copy}
              </button>
              <span className="site-footer__status" aria-live="polite">
                {copyStatus}
              </span>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom rule-top">
          <p className="site-footer__copyright">
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>

          {import.meta.env.DEV ? (
            <div className="site-footer__dev" aria-label="Development preview controls">
              <button
                type="button"
                className="site-footer__dev-btn"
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
                  className="site-footer__dev-btn"
                  aria-pressed={mediaActive}
                  onClick={toggleCandidateMedia}
                >
                  {mediaActive ? 'Candidate photos: On' : 'Candidate photos: Off'}
                </button>
              ) : null}
            </div>
          ) : null}

          <a href="#top" className="site-footer__top" onClick={handleBackToTop}>
            {layoutCopy.backTop}
          </a>
        </div>
      </Container>
    </footer>
  );
}
