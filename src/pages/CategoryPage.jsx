import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, Layers, SlidersHorizontal, Cpu } from 'lucide-react';
import { getCategoryById, getMachineById, getMachinesByCategory } from '../data/companyData';
import VideoFacade from '../components/VideoFacade';
import SeoHead from '../components/SeoHead';

// Special structured sub-groups for 3A Bottle Un-Scrambler Solutions
const BOTTLE_SUBGROUPS = [
  {
    code: '3A-1',
    title: 'Linear Bottle Un-Scrambler',
    subtitle: 'Continuous scratch-free orientation & ionized airjet cleaning for bottles from 15ml to 5L.',
    ids: ['uns-750', 'uns-1200', 'uns-1200-airjet', 'uns-1500']
  },
  {
    code: '3A-2 & 3A-3',
    title: 'Jar & Rotary Un-Scramblers',
    subtitle: 'Specialized solutions for wide-mouth jars (UNJ-300) and custom high-speed rotary bottling lines.',
    ids: ['unj-300', 'rotary-unscrambler']
  }
];

export default function CategoryPage() {
  const { categoryId } = useParams();
  const category = getCategoryById(categoryId);

  if (!category) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 className="section-title">Category Not Found</h1>
          <p className="section-subtitle" style={{ margin: '1rem auto' }}>
            Please browse our complete range of packaging solutions.
          </p>
          <Link to="/solutions" className="btn btn-primary">Back to Packaging Solutions</Link>
        </div>
      </section>
    );
  }

  // Sleek unified above-the-fold showcase for 3E Filling, 3F Capping & 3G Turnkey
  if (category.isComingSoon) {
    const capIcons = [Layers, SlidersHorizontal, ShieldCheck, Cpu];
    return (
      <>
        <SeoHead
          title={`${category.name} | Usha Machine Tools`}
          description={category.headline || category.description}
          path={`/solutions/${category.id}`}
        />
        <section className="mp-hero">
          <div className="container">
            <div className="mp-top-grid">
              <div className="mp-info">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="mp-model-tag mono">{category.eyebrow}</span>
                  <span className="machine-badge-light mono">{category.speedHighlight}</span>
                </div>
                <h1 className="mp-title">{category.name}</h1>
                <p className="mp-desc">{category.description}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBlock: '0.2rem' }}>
                  {category.sectors.slice(0, 6).map((s) => (
                    <span key={s} className="meta-pill">{s}</span>
                  ))}
                </div>

                <div className="mp-actions">
                  <Link to="/solutions" className="btn btn-outline btn-sm">
                    <ArrowLeft size={15} /> All Categories
                  </Link>
                  <Link to="/contact" className="btn btn-primary btn-sm">
                    Talk to Engineers <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              <div className="mp-media-stage">
                <div className="mp-stage-frame">
                  {category.localVideo ? (
                    <VideoFacade
                      localSrc={category.localVideo}
                      poster={category.videoPoster}
                      title={category.name}
                    />
                  ) : (
                    <div className="mp-gallery-view is-photo is-ken-burns" style={{ overflow: 'hidden' }}>
                      <img src={category.heroImage} alt={category.name} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* System Configurations / Line Applications */}
        {category.systemOptions && category.systemOptions.length > 0 && (
          <section className="section section-surface" style={{ paddingBlock: '2.75rem' }}>
            <div className="container">
              <div className="kf-header" style={{ marginBottom: '1.5rem' }}>
                <div>
                  <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>Configurations</div>
                  <h2 className="kf-title" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.05rem)' }}>
                    {category.systemOptionsTitle}
                  </h2>
                </div>
                <p className="kf-sub">{category.systemOptionsSubtitle}</p>
              </div>
              <div className="grid-4">
                {category.systemOptions.map((opt) => (
                  <article key={opt.title} className="sys-opt-card">
                    <span className="sys-opt-tag mono">{opt.tag}</span>
                    <h3 className="sys-opt-title">{opt.title}</h3>
                    <p className="sys-opt-text">{opt.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Redesigned Capabilities Cards */}
        <section className="section kf-section">
          <div className="container">
            <div className="kf-header" style={{ marginBottom: '1.4rem' }}>
              <div>
                <div className="pillars-eyebrow" style={{ marginBottom: '0.5rem' }}>
                  <span className="about-est-dot" aria-hidden="true" />
                  Engineering Scope
                </div>
                <h2 className="kf-title" style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.15rem)' }}>
                  Key <span>Capabilities</span>
                </h2>
              </div>
            </div>
            <div className="kf-grid">
              {category.capabilities.map((cap, i) => {
                const Icon = capIcons[i % capIcons.length];
                return (
                  <div key={cap.title} className="kf-card">
                    <div className="kf-card-top">
                      <span className="kf-icon-wrap" aria-hidden="true">
                        <Icon size={19} />
                      </span>
                      <span className="kf-num mono">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="kf-card-title">{cap.title}</h3>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--color-text-muted)', lineHeight: 1.55 }}>
                      {cap.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Related UMT Divisions */}
        <section className="section section-surface" style={{ paddingBlock: '2.5rem 3.25rem' }}>
          <div className="container">
            <div className="about-sec-head" style={{ marginBottom: '1.15rem' }}>
              <div className="eyebrow">Connects With</div>
              <h2 className="about-sec-title" style={{ fontSize: '1.45rem' }}>Related UMT Solutions</h2>
            </div>
            <div className="grid-3">
              {category.relatedLinks.map((lnk) => (
                <Link key={lnk.to} to={lnk.to} className="sol-related-card">
                  <div>
                    <div className="sol-related-title">{lnk.label}</div>
                    <div className="sol-related-desc">{lnk.desc}</div>
                  </div>
                  <ArrowRight size={17} color="#dc2626" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  }

  const isBottleHub = category.id === 'bottle-unscramblers';
  const models = isBottleHub
    ? ['uns-750', 'uns-1200', 'uns-1200-airjet', 'uns-1500', 'unj-300', 'rotary-unscrambler']
        .map((id) => getMachineById(id))
        .filter(Boolean)
    : getMachinesByCategory(category.id);

  const renderCard = (m) => {
    const isPhoto = m.id === 'rotary-unscrambler';
    return (
      <article key={m.id} className="sol-card">
        <Link to={`/machine/${m.id}`} className={`sol-card-media${isPhoto ? ' is-photo' : ''}`}>
          <img src={m.image} alt={m.name} loading="lazy" />
          <span className="sol-card-code mono">{m.model}</span>
        </Link>
        <div className="sol-card-body">
          <h3 className="sol-card-name">
            <Link to={`/machine/${m.id}`}>{m.name}</Link>
          </h3>
          <p className="sol-card-desc">{m.tagline}</p>
          <div className="sol-card-meta">
            <span className="meta-pill">{m.speedBadge}</span>
            <span className="meta-pill">{m.rangeBadge}</span>
          </div>
        </div>
        <div className="sol-card-foot">
          <Link to={`/machine/${m.id}`} className="sol-card-link">
            Full Specs &amp; Video <ArrowRight size={14} />
          </Link>
        </div>
      </article>
    );
  };

  return (
    <>
      <SeoHead
        title={`${category.name} | Usha Machine Tools`}
        description={category.headline || category.description}
        path={`/solutions/${category.id}`}
      />
      {/* Clean Light Editorial Category Header */}
      <section className="sol-hero">
        <div className="container">
          <div className="sol-hero-row">
            <div>
              <div className="pillars-eyebrow" style={{ marginBottom: '0.7rem' }}>
                <span className="about-est-dot" aria-hidden="true" />
                {category.eyebrow} • {category.speedHighlight}
              </div>
              <h1 className="sol-title">{category.name}</h1>
              <p className="sol-lead">{category.headline}</p>
            </div>
            <div className="sol-hero-actions">
              <Link to="/solutions" className="btn btn-outline btn-sm">
                <ArrowLeft size={15} /> All Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Models Grid (Structured Sub-groups for Bottle Un-Scrambler, flat grid for others) */}
      <section className="section">
        <div className="container">
          {isBottleHub ? (
            <div className="sol-groups">
              {BOTTLE_SUBGROUPS.map((grp) => {
                const grpModels = grp.ids.map((id) => getMachineById(id)).filter(Boolean);
                return (
                  <div key={grp.code} className="sol-group">
                    <div className="sol-group-head">
                      <span className="sol-group-code mono">{grp.code}</span>
                      <div>
                        <h2 className="sol-group-title">{grp.title}</h2>
                        <p className="sol-group-sub">{grp.subtitle}</p>
                      </div>
                    </div>
                    <div className={`sol-cards-grid${grpModels.length === 2 ? ' cols-2' : ''}`}>
                      {grpModels.map(renderCard)}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <>
              <div className="about-sec-head">
                <div className="eyebrow">Available Models</div>
                <h2 className="about-sec-title">
                  {models.length} {models.length === 1 ? 'Model' : 'Models'} in This Series
                </h2>
              </div>
              <div className={`sol-cards-grid${models.length <= 2 ? ' cols-2' : ''}`}>
                {models.map(renderCard)}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Series Description & Formats */}
      <section className="section section-surface">
        <div className="container">
          <div className="split" style={{ alignItems: 'center' }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: '0.5rem' }}>Series Overview</div>
              <h2 className="about-sec-title" style={{ marginBottom: '0.9rem' }}>Engineered for Maximum Uptime</h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.98rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                {category.description}
              </p>
              {category.formats && (
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.55rem' }}>
                    Supported Formats
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {category.formats.map((f) => (
                      <span key={f} className="meta-pill">{f}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {category.localVideo ? (
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.55rem', color: 'var(--color-slate)' }}>
                  Factory Video Demo
                </div>
                <VideoFacade
                  localSrc={category.localVideo}
                  poster={category.videoPoster}
                  title={category.name}
                  label={category.videoLabel}
                />
              </div>
            ) : (
              <div style={{ background: '#ffffff', borderRadius: 16, border: '1.25px solid var(--color-border)', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
                <img src={category.heroImage} alt={category.name} style={{ maxHeight: 300, width: 'auto', objectFit: 'contain' }} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Working Principle (concise) */}
      <section className="section" style={{ paddingBlock: '2.5rem 3.25rem' }}>
        <div className="container">
          <div className="about-sec-head" style={{ marginBottom: '1.25rem' }}>
            <div className="eyebrow">How It Works</div>
            <h2 className="about-sec-title">Working Principle</h2>
          </div>
          <div className={category.workPrinciple.length > 4 ? 'grid-3' : 'grid-4'}>
            {category.workPrinciple.map((step, i) => (
              <div key={step.title} className="about-clean-card">
                <span className="mono" style={{ color: 'var(--color-red)', fontSize: '0.76rem', fontWeight: 700, display: 'block', marginBottom: '0.3rem' }}>
                  0{i + 1}
                </span>
                <h3 className="about-card-heading" style={{ fontSize: '1.08rem' }}>{step.title}</h3>
                <p className="about-card-copy">{step.text}</p>
              </div>
            ))}
          </div>

          {category.standardFeatures && category.standardFeatures.length > 0 && (
            <div style={{ marginTop: '2.75rem', paddingTop: '2.25rem', borderTop: '1px solid var(--color-border)' }}>
              <div className="kf-header" style={{ marginBottom: '1.35rem' }}>
                <div>
                  <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>Series Highlights</div>
                  <h2 className="kf-title" style={{ fontSize: 'clamp(1.45rem, 2.4vw, 1.95rem)' }}>
                    Key <span>Features</span>
                  </h2>
                </div>
              </div>
              <div className="kf-grid">
                {category.standardFeatures.slice(0, 8).map((feat, idx) => (
                  <div key={feat} className="kf-card">
                    <div className="kf-card-top">
                      <span className="kf-icon-wrap" aria-hidden="true">
                        <CheckCircle2 size={18} />
                      </span>
                      <span className="kf-num mono">{String(idx + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="kf-card-title">{feat}</h3>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
