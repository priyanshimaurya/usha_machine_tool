import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Maximize2, Layers } from 'lucide-react';
import { CONVEYORS } from '../data/companyData';
import LayoutLightbox from '../components/LayoutLightbox';
import ScrollReveal from '../components/ScrollReveal';
import SeoHead from '../components/SeoHead';

export default function ConveyorsPage() {
  const [lightbox, setLightbox] = useState({ src: null, title: '' });

  return (
    <>
      <SeoHead
        title="Conveyor Solutions for Packaging Lines | Usha Machine Tools"
        description="Explore air, vacuum, roller, slat, and belt conveyor systems from Usha Machine Tools for bottle transfer and packaging line synchronisation."
        path="/conveyors"
      />
      {/* Clean Light Editorial Hero */}
      <section className="sol-hero">
        <div className="container">
          <div className="sol-hero-row">
            <div>
              <div className="pillars-eyebrow" style={{ marginBottom: '0.7rem' }}>
                <span className="about-est-dot" aria-hidden="true" />
                Material Handling &amp; Line Sync
              </div>
              <h1 className="sol-title">
                Conveyor <span>Solutions</span>
              </h1>
              <p className="sol-lead">
                Precision material handling systems engineered to connect UMT unscramblers, filling, capping, vision orientation, and end-of-line equipment with zero bottlenecks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Alternating Conveyor Cards with Distinct Real Photos + Subtle Live Track Motion */}
      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {CONVEYORS.map((c, idx) => (
            <ScrollReveal key={c.id} delay={idx * 45}>
              <article
                id={`conv-${c.id}`}
                className="conv-card"
                style={{ scrollMarginTop: '110px' }}
              >
                <div className={`conv-card-grid${idx % 2 === 1 ? ' reverse' : ''}`}>
                  <div className="conv-card-body">
                    <div className="conv-card-eyebrow mono">
                      <Layers size={13} /> TYPE 0{idx + 1}
                    </div>
                    <h2 className="conv-card-title">{c.name}</h2>
                    <p className="conv-card-desc">{c.description}</p>

                    <div className="conv-best-line">
                      <strong>Available designs:</strong> Few configurations that FAGU&apos;s {c.name.toLowerCase()}s can be supplied in
                    </div>

                    <div className="conv-variants">
                      {c.variants.map((v) => (
                        <span key={v} className="meta-pill">{v}</span>
                      ))}
                    </div>

                    {c.extraLayouts.length > 0 && (
                      <div className="conv-actions">
                        {c.extraLayouts.map((ex) => (
                          <button
                            key={ex.label}
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => setLightbox({ src: ex.src, title: `${c.name} — ${ex.label}` })}
                          >
                            <Maximize2 size={14} /> {ex.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className={`conv-card-media${c.isCutout ? ' is-cutout' : ''}`}>
                    <img src={c.image} alt={c.name} loading="lazy" />
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <LayoutLightbox
        src={lightbox.src}
        title={lightbox.title}
        onClose={() => setLightbox({ src: null, title: '' })}
      />
    </>
  );
}
