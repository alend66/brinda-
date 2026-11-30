import React, { useEffect, useRef, useState } from 'react';
import { CONTACT } from '../content.js';
import { store } from '../store.js';

const Icons = {
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 5 5l1.3-2 4 1.6V17a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  ),
  doc: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" />
    </svg>
  ),
};

function Magnetic({
  as: Tag = 'button',
  className,
  label,
  href,
  target,
  rel,
  children,
  onClick,
}) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (!store.hasPointer || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.35;
    const y = (e.clientY - r.top - r.height / 2) * 0.35;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  const props =
    Tag === 'a'
      ? { href, target, rel }
      : { type: 'button', onClick };
  return (
    <Tag
      ref={ref}
      className={className}
      aria-label={label}
      onMouseMove={onMove}
      onMouseLeave={reset}
      {...props}
    >
      {children}
    </Tag>
  );
}

export default function Contact() {
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (status !== 'busy') return;
    const a = setTimeout(() => setStatus('done'), 900);
    const b = setTimeout(() => setStatus('idle'), 3400);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [status]);

  const handleDownloadResume = () => {
    if (status !== 'idle') return;
    setStatus('busy');
    const a = document.createElement('a');
    a.href = CONTACT.resumePdf;
    a.download = 'Brinda_TB_Resume.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="ct">
      <span className="mono dim">(07) Contact</span>
      <h2 className="ct-title">
        <span className="ln">
          <span>Let’s secure</span>
        </span>
        <span className="ln">
          <span>
            what <em>matters.</em>
          </span>
        </span>
      </h2>
      <div className="ct-row">
        <div className="socials">
          <div className="soc-group">
            <Magnetic
              as="a"
              href={`mailto:${CONTACT.email}`}
              className="soc"
              label={`Email ${CONTACT.email}`}
            >
              {Icons.mail}
            </Magnetic>
            <Magnetic
              as="a"
              href={CONTACT.phoneHref}
              className="soc"
              label={`Call ${CONTACT.phone}`}
            >
              {Icons.phone}
            </Magnetic>
            <Magnetic
              as="a"
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="soc"
              label="LinkedIn Profile"
            >
              {Icons.linkedin}
            </Magnetic>
            <Magnetic
              as="a"
              href={CONTACT.resumeWeb}
              target="_blank"
              rel="noopener noreferrer"
              className="soc"
              label="Open ATS Web Resume"
            >
              {Icons.doc}
            </Magnetic>
          </div>
          <div className="ct-meta">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.phoneHref} className="mono dim">
              {CONTACT.phone} · {CONTACT.location}
            </a>
          </div>
        </div>
        <Magnetic
          className={`resume r-${status}`}
          label="Download Brinda T B Resume PDF"
          onClick={handleDownloadResume}
        >
          <span className="resume-ic">{Icons.arrow}</span>
          <span className="resume-txt">
            {status === 'idle'
              ? 'Download CV'
              : status === 'busy'
              ? 'Downloading...'
              : 'CV Downloaded'}
          </span>
          <span className="resume-fill" />
        </Magnetic>
      </div>
      <footer className="foot">
        <span className="mono dim">© 2026 Brinda T B · Thrissur, Kerala</span>
        <span className="mono dim">Cyber Defence · SIEM · Digital Forensics</span>
      </footer>
    </div>
  );
}
