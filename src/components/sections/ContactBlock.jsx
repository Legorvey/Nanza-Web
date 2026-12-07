import { useState } from 'react';
import { siteConfig } from '../../content/site.config.js';
import { Container } from '../layout/Container.jsx';
import { Button } from '../ui/Button.jsx';
import { SectionLabel } from '../ui/SectionLabel.jsx';
import { TextLink } from '../ui/TextLink.jsx';
import './ContactBlock.css';

export function ContactBlock() {
  const [copyMessage, setCopyMessage] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyMessage('Email address copied to clipboard.');
    } catch {
      setCopyMessage(`Copy unavailable. Email: ${siteConfig.email}`);
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <section id="contact" className="contact-band section rule-top">
      <Container>
        <div className="contact-band__surface">
          <div className="contact-band__main">
            <SectionLabel index="04">Contact</SectionLabel>
            <h2 className="contact-band__heading">{siteConfig.home.contactHeading}</h2>
            <p className="contact-band__line">{siteConfig.home.contactLine}</p>

            <div className="contact-band__actions">
              <Button href={`mailto:${siteConfig.email}`}>Email Nazwa</Button>
              <Button variant="secondary" onClick={handleCopy}>
                Copy email
              </Button>
            </div>

            <p className="contact-band__status" aria-live="polite">
              {copyMessage}
            </p>
          </div>

          <div className="contact-band__channels">
            <p className="label">Direct channels</p>
            <ul className="contact-band__list">
              <li>
                <TextLink href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </TextLink>
              </li>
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
      </Container>
    </section>
  );
}
