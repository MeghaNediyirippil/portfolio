import { useEffect, useRef, useState } from 'react';
import { profile } from '../data.js';

const SUBJECT = 'Hello Megha, reaching out from your portfolio';

// Gmail's web "compose" window, pre-addressed to Megha.
export const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  profile.email
)}&su=${encodeURIComponent(SUBJECT)}`;

const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(SUBJECT)}`;

/**
 * Email link that works for everyone:
 * - desktop: opens Gmail compose in a new tab (mailto: does nothing unless a
 *   desktop mail app is configured, which most Windows PCs don't have)
 * - phones/tablets: uses mailto:, which opens the Gmail / Mail app
 * - always copies the address to the clipboard and shows "Email copied",
 *   so visitors who don't use Gmail still get the address.
 */
export default function EmailLink({ className = '', children, ...rest }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = (e) => {
    try {
      navigator.clipboard?.writeText(profile.email).catch(() => {});
    } catch {
      /* clipboard unavailable: the link still opens */
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);

    const isTouch = window.matchMedia?.('(pointer: coarse)').matches;
    if (isTouch) {
      e.preventDefault();
      window.location.href = mailtoUrl;
    }
  };

  return (
    <a
      href={gmailComposeUrl}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
      className={`email-link ${className}`.trim()}
      {...rest}
    >
      {children}
      <span className={`copied-tip ${copied ? 'is-shown' : ''}`} role="status" aria-live="polite">
        {copied ? 'Email copied' : ''}
      </span>
    </a>
  );
}
