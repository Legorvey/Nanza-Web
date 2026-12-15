import { useRef, useState } from 'react';
import { contactCopy } from '../../content/interface.js';
import { siteConfig } from '../../content/site.config.js';
import { Container } from '../layout/Container.jsx';
import { Button } from '../ui/Button.jsx';
import { TextLink } from '../ui/TextLink.jsx';
import './ContactBlock.css';
import { useContactMotion } from './useContactMotion.js';

function renderHeading(text) {
  const words = (text || '').trim().split(/\s+/);
  if (words.length < 3) return text;
  const lead = words.slice(0, -2).join(' ');
  const emphasis = words.slice(-2).join(' ');
  return (
    <>
      {lead} <em>{emphasis}</em>
    </>
  );
}

export function ContactBlock() {
  const sectionRef = useRef(null);
  const [copyMessage, setCopyMessage] = useState('');

  useContactMotion(sectionRef);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyMessage(contactCopy.success);
    } catch {
      setCopyMessage(contactCopy.fallback(siteConfig.email));
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact-band"
      data-motion-scope="self"
      aria-labelledby="contact-heading"
    >
      <Container>
        <div className="contact-band__surface">
          <div className="contact-band__top">
            <p className="label">{contactCopy.heading}</p>
            <h2 id="contact-heading" className="contact-band__heading">
              {renderHeading(siteConfig.home.contactHeading)}
            </h2>
          </div>

          <div className="contact-band__grid">
            <div className="contact-band__main">
              <p className="contact-band__line">{siteConfig.home.contactLine}</p>

              <a
                href={`mailto:${siteConfig.email}`}
                className="contact-band__email"
              >
                {siteConfig.email}
              </a>

              <div className="contact-band__actions">
                <Button href={`mailto:${siteConfig.email}`}>
                  {contactCopy.email}
                </Button>
                <Button variant="secondary" onClick={handleCopy}>
                  {contactCopy.copy}
                </Button>
              </div>

              <p className="contact-band__status" aria-live="polite">
                {copyMessage}
              </p>
            </div>

            <div className="contact-band__channels">
              <p className="label">{contactCopy.channels}</p>
              <ul className="contact-band__list">
                {siteConfig.socials.map((social) => (
                  <li key={social.href}>
                    <TextLink href={social.href} external>
                      {social.label}
                    </TextLink>
                  </li>
                ))}
                <li>
                  <TextLink href={siteConfig.resume.href} external>
                    {siteConfig.resume.label}
                  </TextLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
