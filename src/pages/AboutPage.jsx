import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileDown,
  Phone,
  Mail,
  ShieldCheck,
  SlidersHorizontal,
  Layers,
  Sparkles,
  TrendingDown,
  Headphones
} from 'lucide-react';
import { COMPANY, CORE_VALUES, CLIENTS } from '../data/companyData';
import ScrollReveal from '../components/ScrollReveal';
import SeoHead from '../components/SeoHead';

const pillarIcon = (id) => {
  const props = { size: 22 };
  switch (id) {
    case 'tailored': return <SlidersHorizontal {...props} />;
    case 'onestop': return <Layers {...props} />;
    case 'quality': return <Sparkles {...props} />;
    case 'cost': return <TrendingDown {...props} />;
    case 'service': return <Headphones {...props} />;
    default: return <ShieldCheck {...props} />;
  }
};

const FACTORY_GALLERY = [
  { src: '/assets/factory/plc-panel.jpg', title: 'PLC & VFD Control Panels', sub: 'In-house electrical assembly' },
  { src: '/assets/factory/wiring-cabinet.jpg', title: 'Precision Panel Wiring', sub: 'Schneider, Delta & Siemens builds' },
  { src: '/assets/factory/rotary-bottles-real.jpg', title: 'Rotary Sorter Testing', sub: 'Bottle feeding verification' },
  { src: '/assets/factory/golden-bottles-feed.jpg', title: 'Bulk Line Trials', sub: 'High-speed lubricant cans' },
  { src: '/assets/factory/soap-billeting-real.jpg', title: 'Soap Billeting Lines', sub: 'Multi-lane cutting assembly' },
  { src: '/assets/factory/fz-330-live.png', title: 'Factory Acceptance Test', sub: 'Live sachet folding runs' }
];

export default function AboutPage() {
  const pillarsRef = useRef(null);
  const [pillarsVisible, setPillarsVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setPillarsVisible(true);
      return;
    }
    const el = pillarsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPillarsVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <SeoHead
        title="About Usha Machine Tools | Packaging Automation Since 1984"
        description="Learn about Usha Machine Tools and FAGU Packaging India Pvt. Ltd., based in Vasai East, Maharashtra, manufacturing bottle unscramblers, soap billeting, string folding and conveyor systems."
        path="/about"
        image="/assets/factory/team-packmach.jpg"
      />
      {/* 1. PACKMACH TEAM PHOTO + COMPANY STORY AT TOP */}
      <section className="section" style={{ paddingBlock: 'clamp(1.75rem, 3.5vw, 2.75rem) clamp(3rem, 5vw, 4.5rem)' }}>
        <div className="container">
          <div className="split" style={{ gap: 'clamp(2rem, 4vw, 3.5rem)', alignItems: 'center' }}>
            <div className="frame-img">
              <img
                src="/assets/factory/team-packmach.jpg"
                alt="Usha Machine Tools leadership and engineering team at PackMach Asia Expo"
              />
            </div>

            <div>
              <div className="eyebrow" style={{ marginBottom: '0.5rem' }}>About Usha Machine Tools</div>
              <h1
                style={{
                  margin: '0 0 0.9rem',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.95rem, 3.4vw, 2.75rem)',
                  lineHeight: 1.12,
                  letterSpacing: '-0.025em',
                  color: 'var(--color-text)'
                }}
              >
                Three Generations of Precision Engineering
              </h1>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '0.9rem', lineHeight: 1.68 }}>
                Founded in <strong>1984</strong> by <strong>{COMPANY.founder}</strong>, Usha Machine Tools is led today by <strong>Mr. Gurudas Nayak</strong> and <strong>Mr. Tanmay Nayak</strong>. In <strong>2013</strong>, they established <strong>{COMPANY.flagshipBrand}</strong> as our flagship packaging machinery brand.
              </p>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.25rem', lineHeight: 1.68 }}>
                From custom bottle unscrambling and vision orientation to servo string folding and soap billeting, every machine is designed, wired, and tested in-house at our Mumbai works.
              </p>

              <div className="about-fagu-pill" style={{ marginBottom: '1.35rem' }}>
                <img src="/assets/brand/fagu-logo.png" alt="FAGU Packaging India Pvt. Ltd." />
                <span>Flagship brand of Usha Machine Tools</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  href={COMPANY.docs.companyProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <FileDown size={15} /> Company Profile PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 6 CORE PILLARS (Icon Cards with Staggered Step Animation) */}
      <section ref={pillarsRef} className={`section section-surface pillars-section${pillarsVisible ? ' is-visible' : ''}`}>
        <div className="container">
          <div className="pillars-header">
            <div className="pillars-eyebrow">
              <span className="about-est-dot" aria-hidden="true" />
              Why Choose UMT
            </div>
            <h2 className="pillars-heading">
              6 Core <span>Pillars</span>
            </h2>
            <span className="pillars-header-bar" aria-hidden="true" />
            <p className="pillars-sub">
              The principles behind every machine we design, build, and support.
            </p>
          </div>

          <div className="pillars-grid">
            {CORE_VALUES.map((val, i) => (
              <article
                key={val.id}
                className="pillar-card"
                style={{ '--p-delay': `${i * 95}ms` }}
              >
                <span className="pillar-top-bar" aria-hidden="true" />
                <div className="pillar-head">
                  <div className="pillar-icon">{pillarIcon(val.id)}</div>
                  <span className="pillar-num mono" aria-hidden="true">0{i + 1}</span>
                </div>
                <h3 className="pillar-title">{val.title}</h3>
                <p className="pillar-desc">{val.description}</p>
                <span className="pillar-rule" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LEADERSHIP */}
      <section className="section">
        <div className="container">
          <ScrollReveal>
            <div className="about-sec-head">
              <div className="eyebrow">Leadership</div>
              <h2 className="about-sec-title">The People Behind UMT</h2>
            </div>

            <div className="grid-2">
              {COMPANY.leadership.map((p) => (
                <div key={p.email} className="about-clean-card">
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-text)' }}>
                    {p.name}
                  </div>
                  <div style={{ color: 'var(--color-red)', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.7rem' }}>
                    {p.role}
                  </div>
                  <p className="about-card-copy" style={{ marginBottom: '1rem' }}>{p.bio}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.88rem' }}>
                    <a href={p.phoneHref} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
                      <Phone size={14} color="#dc2626" /> {p.phone}
                    </a>
                    <a href={`mailto:${p.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
                      <Mail size={14} color="#dc2626" /> {p.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. INSIDE OUR VASAI EAST WORKS — REAL FACTORY GALLERY */}
      <section className="section section-surface">
        <div className="container">
          <ScrollReveal>
            <div className="about-sec-head" style={{ marginBottom: '1.6rem' }}>
              <div className="eyebrow">Vasai East Facility</div>
              <h2 className="about-sec-title">Inside Our Works</h2>
            </div>

            <div className="about-gallery-grid">
              {FACTORY_GALLERY.map((item) => (
                <figure key={item.src} className="about-gallery-card">
                  <img src={item.src} alt={item.title} loading="lazy" />
                  <figcaption>
                    <strong>{item.title}</strong>
                    <span>{item.sub}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. TRUSTED BY INDUSTRY LEADERS — ANIMATED LOGO MARQUEE */}
      <section className="section brands-section">
        <div className="container">
          <div className="pillars-header" style={{ marginBottom: '2.25rem' }}>
            <h2 className="pillars-heading" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}>
              Brands That <span>Trust</span> UMT
            </h2>
            <span className="pillars-header-bar" aria-hidden="true" />
          </div>
        </div>

        <div className="brands-marquee-wrap" aria-label="Our trusted clients">
          <div className="brands-marquee-track">
            {[...CLIENTS, ...CLIENTS].map((c, idx) => (
              <div
                key={`${c.name}-${idx}`}
                className="brand-tile"
                title={`${c.name} — ${c.sector}`}
                aria-hidden={idx >= CLIENTS.length ? 'true' : undefined}
              >
                {c.logo ? (
                  <img src={c.logo} alt={`${c.name} logo`} loading="lazy" />
                ) : (
                  <span className="brand-tile-wordmark">{c.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
