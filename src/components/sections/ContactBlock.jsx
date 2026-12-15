import { useEffect, useRef, useState } from 'react';
import { contactCopy } from '../../content/interface.js';
import { siteConfig } from '../../content/site.config.js';
import './ContactBlock.css';
import { useContactMotion } from './useContactMotion.js';

function CopyIcon({ copied }) {
  if (copied) {
    return (
      <svg
        className="contact-band__copy-icon"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M3.25 8.5 6.5 11.75 12.75 4.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className="contact-band__copy-icon"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="5.5"
        y="5.5"
        width="8"
        height="8"
        rx="1.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M3.5 10.5H3A1.5 1.5 0 0 1 1.5 9V3A1.5 1.5 0 0 1 3 1.5h6A1.5 1.5 0 0 1 10.5 3v.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ContactBlock() {
  const sectionRef = useRef(null);
  const resetTimerRef = useRef(null);
  const [copyMessage, setCopyMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useContactMotion(sectionRef);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setCopyMessage(contactCopy.success);
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        resetTimerRef.current = null;
      }, 2400);
    } catch {
      setCopied(false);
      setCopyMessage(contactCopy.fallback(siteConfig.email));
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const phrases = siteConfig.home.contactHeadingPhrases;
  const leadPhrase = phrases?.[0] || "Let's get";
  const closingPhrase = phrases?.[1] || 'in touch.';

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact-band"
      data-motion-scope="self"
      aria-labelledby="contact-heading"
    >
      <div className="contact-band__shell">
        <div className="contact-band__content">
          <h2 id="contact-heading" className="contact-band__heading">
            <span className="contact-band__heading-line">{leadPhrase}</span>
            <em className="contact-band__heading-line">{closingPhrase}</em>
          </h2>

          <div className="contact-band__email-group">
            <div className="contact-band__email-row">
              <a
                href={`mailto:${siteConfig.email}`}
                className="contact-band__email"
              >
                {siteConfig.email}
              </a>
              <button
                type="button"
                className={
                  copied
                    ? 'contact-band__copy is-copied'
                    : 'contact-band__copy'
                }
                aria-label={contactCopy.copyAria}
                onClick={handleCopy}
              >
                <CopyIcon copied={copied} />
                <span>
                  {copied ? contactCopy.copiedShort : contactCopy.copyShort}
                </span>
              </button>
            </div>
            <p className="contact-band__status" aria-live="polite">
              {copyMessage}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
