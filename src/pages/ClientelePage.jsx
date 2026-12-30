import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2 } from 'lucide-react';
import { CLIENTS, INDUSTRIES } from '../data/companyData';
import ScrollReveal from '../components/ScrollReveal';
import SeoHead from '../components/SeoHead';

const SECTOR_FILTERS = ['FMCG & Personal Care', 'Food & Beverages', 'Automotive & Oils', 'Industrial & Pharma'];

export default function ClientelePage() {
  const [activeSector, setActiveSector] = useState(null);

  const filteredClients = useMemo(() => {
    if (!activeSector) return CLIENTS;
    return CLIENTS.filter((c) => c.group === activeSector);
  }, [activeSector]);

  return (
    <>
      <SeoHead
        title="Our Clientele & Industry Partners | Usha Machine Tools"
        description="Discover FMCG, personal care, pharmaceutical, beverage, food, and automotive lubricant brands supported by Usha Machine Tools packaging automation."
        path="/clientele"
      />
      {/* Clean Light Editorial Hero */}
      <section className="sol-hero">
        <div className="container">
          <div className="sol-hero-row">
            <div>
              <div className="pillars-eyebrow" style={{ marginBottom: '0.7rem' }}>
                <span className="about-est-dot" aria-hidden="true" />
                Global &amp; Indian Partnerships
              </div>
              <h1 className="sol-title">
                Our <span>Clientele</span>
              </h1>
              <p className="sol-lead">
                Trusted by leading FMCG, personal care, pharmaceutical, liquor, food, and automotive lubricant brands powered by UMT automation across India and overseas.
              </p>
            </div>
            <div className="sol-hero-actions">
              <div className="client-stat-chip">
                <Building2 size={16} color="#dc2626" />
                <span><strong>{CLIENTS.length}</strong> Featured Brands</span>
              </div>
            </div>
          </div>

          {/* Interactive Sector Filter */}
          <div className="sol-filter-bar" role="group" aria-label="Filter clients by sector">
            {SECTOR_FILTERS.map((sector) => {
              const count = CLIENTS.filter((c) => c.group === sector).length;
              const isActive = activeSector === sector;
              return (
                <button
                  key={sector}
                  type="button"
                  aria-pressed={isActive}
                  className={`sol-filter-pill${isActive ? ' active' : ''}`}
                  onClick={() => setActiveSector((prev) => (prev === sector ? null : sector))}
                >
                  <span>{sector}</span>
                  <span className="sol-filter-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Crisp Brand Logo Grid */}
      <section className="section">
        <div className="container">
          <div className="clients-grid-pro">
            {filteredClients.map((c, idx) => (
              <ScrollReveal key={c.name} delay={(idx % 4) * 55}>
                <div className="client-card-pro">
                  <div className="client-logo-stage">
                    {c.logo ? (
                      <img src={c.logo} alt={`${c.name} logo`} loading="lazy" />
                    ) : (
                      <span className="client-wordmark-pro">{c.name}</span>
                    )}
                  </div>
                  <div className="client-meta-foot">
                    <span className="client-brand-name">{c.name}</span>
                    <span className="client-sector-tag">{c.sector}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Exhibition Showcase */}
      <section className="section section-surface">
        <div className="container">
          <div className="split" style={{ alignItems: 'center', gap: 'clamp(1.75rem, 3.5vw, 3rem)' }}>
            <div className="frame-img">
              <img src="/assets/factory/team-packmach.jpg" alt="Usha Machine Tools team at PackMach Asia Expo" loading="lazy" />
            </div>

            <div>
              <div className="eyebrow" style={{ marginBottom: '0.5rem' }}>Exhibitions &amp; Live Trials</div>
              <h2 className="about-sec-title" style={{ marginBottom: '0.9rem' }}>
                PackMach Asia Expo Showcase
              </h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem', lineHeight: 1.7 }}>
                We regularly showcase live running machinery at India’s premier packaging exhibitions including PackMach Asia Expo at Bombay Exhibition Centre, Goregaon, Mumbai — demonstrating our UNS-750 Bottle Un-Scrambler, FZ-330-1 String Folding Machine, and SOR-1 Vision Based Orientation System.
              </p>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', lineHeight: 1.65 }}>
                Serving <strong>{INDUSTRIES.length} demanding sectors</strong> with custom-engineered automation built for repeatable high-speed uptime.
              </p>
              <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
                <Link to="/solutions" className="btn btn-primary">
                  Explore All Machines <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
