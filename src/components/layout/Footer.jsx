import { useState } from 'react';
import { Link } from 'react-router';
import { siteConfig } from '../../content/site.config.js';
import { scrollPageTo } from '../../lib/scroll.js';
import { Container } from './Container.jsx';
import './Footer.css';
import { contactCopy, layoutCopy } from '../../content/interface.js';
import { supportsPageTransition } from '../../lib/navigation.js';

export function Footer() {
  const [copyStatus, setCopyStatus] = useState('');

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
        <div className="site-footer__grid">
          <div className="site-footer__identity">
            <p className="site-footer__name">{siteConfig.name}</p>
            <p className="site-footer__role">{siteConfig.role}</p>
            <div className="site-footer__email-row">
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
            </div>
            <p className="site-footer__status" aria-live="polite">
              {copyStatus}
            </p>
          </div>

          <div className="site-footer__column">
            <p className="label site-footer__heading">{layoutCopy.pages}</p>
            <ul className="site-footer__list">
              <li>
                <Link to="/" viewTransition={supportsPageTransition()} className="site-footer__link">
                  {layoutCopy.home}
                </Link>
              </li>
              {siteConfig.nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} viewTransition={supportsPageTransition()} className="site-footer__link">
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
            </ul>
          </div>

          <div className="site-footer__column">
            <p className="label site-footer__heading">{layoutCopy.elsewhere}</p>
            <ul className="site-footer__list">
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
          </div>
        </div>

        <div className="site-footer__bottom rule-top">
          <p className="site-footer__copyright">
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>
          <a href="#top" className="site-footer__top" onClick={handleBackToTop}>
            {layoutCopy.backTop}
          </a>
        </div>
      </Container>
    </footer>
  );
}
