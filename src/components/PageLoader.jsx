import React, { useEffect, useState } from 'react';

const LOADER_KEY = 'umt_intro_seen_v1';

export default function PageLoader() {
  const [phase, setPhase] = useState(() => {
    try {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'gone';
      return sessionStorage.getItem(LOADER_KEY) ? 'gone' : 'loading';
    } catch {
      return 'gone';
    }
  });

  useEffect(() => {
    if (phase !== 'loading') return;

    const exitTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(LOADER_KEY, '1');
      } catch {
        // ignore storage errors
      }
      setPhase('exit');
    }, 1150);

    const goneTimer = window.setTimeout(() => setPhase('gone'), 1700);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(goneTimer);
    };
  }, [phase]);

  if (phase === 'gone') return null;

  return (
    <div
      className={`site-loader${phase === 'exit' ? ' is-exit' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Usha Machine Tools"
    >
      <div className="site-loader-grid" aria-hidden="true" />

      <div className="site-loader-inner">
        <div className="site-loader-mark">
          <div className="site-loader-ring" aria-hidden="true" />
          <div className="site-loader-logo-box">
            <img src="/assets/brand/umt-logo.png" alt="Usha Machine Tools" />
          </div>
        </div>

        <div className="site-loader-brand">USHA MACHINE TOOLS</div>
        <div className="site-loader-tagline">Trusted Engineering Since 1984</div>
      </div>
    </div>
  );
}
