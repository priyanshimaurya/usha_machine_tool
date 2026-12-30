import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';

const CORE_DIVISIONS = [
  {
    id: 'bottle-unscramblers',
    code: '3A',
    title: 'Bottle Un-Scramblers',
    subtitle: 'Linear, airjet, jar & rotary bottle handling.',
    image: '/assets/factory/golden-bottles-feed.jpg',
    count: '6 Machines',
    speed: 'Up to 350 BPM',
    models: [
      { label: 'UNS-750', id: 'uns-750' },
      { label: 'UNS-1200', id: 'uns-1200' },
      { label: 'Airjet', id: 'uns-1200-airjet' },
      { label: 'UNS-1500', id: 'uns-1500' },
      { label: 'UNJ-300', id: 'unj-300' },
      { label: 'Rotary', id: 'rotary-unscrambler' }
    ]
  },
  {
    id: 'string-folding',
    code: '3B',
    title: 'String Folding',
    subtitle: 'Servo Z-fold & collation for sachet strings.',
    image: '/assets/factory/fz-330-live.png',
    count: '2 Machines',
    speed: 'Up to 330 PPM',
    models: [
      { label: 'FZ-240-1', id: 'fz-240-1' },
      { label: 'FZ-330-1', id: 'fz-330-1' }
    ]
  },
  {
    id: 'soap-billeting',
    code: '3C',
    title: 'Soap Billeting',
    subtitle: 'Multi-lane cutting for transparent soap bars.',
    image: '/assets/factory/soap-billeting-real.jpg',
    count: '4 Machines',
    speed: 'Up to 510 TPM',
    models: [
      { label: 'SBM-2', id: 'sbm-2' },
      { label: 'SBM-3', id: 'sbm-3' },
      { label: 'SBM-4', id: 'sbm-4' },
      { label: 'SBM-6', id: 'sbm-6' }
    ]
  },
  {
    id: 'vision-orientation',
    code: '3D',
    title: 'Vision Orientation',
    subtitle: 'Camera-guided 180° bottle re-orientation.',
    image: '/assets/factory/sor-1-live.png',
    count: '2 Machines',
    speed: '15ml – 5L Range',
    models: [
      { label: 'SOR-1', id: 'sor-1' },
      { label: 'SOR-2', id: 'sor-2' }
    ]
  }
];

const INTEGRATED_DIVISIONS = [
  {
    id: 'filling-solution',
    title: 'Filling Solution',
    label: 'Primary Filling',
    subtitle: 'Custom filling matched to your container, viscosity & line speed.',
    image: '/assets/factory/bottles-line-3.jpg'
  },
  {
    id: 'capping-solution',
    title: 'Capping Solution',
    label: 'Closure Sealing',
    subtitle: 'Consistent cap feeding, torque control & rapid changeovers.',
    image: '/assets/factory/bottles-line-2.jpg'
  },
  {
    id: 'turnkey-solution',
    title: 'Turnkey Solution',
    label: 'Complete End-to-End Line',
    subtitle: 'From unscrambling and cleaning through filling, capping, vision & conveying.',
    image: '/assets/factory/turnkey-line.jpg'
  }
];

export default function SolutionsPage() {
  return (
    <>
      <SeoHead
        title="Packaging Solutions & Machinery Range | Usha Machine Tools"
        description="Explore bottle unscramblers, sachet string folding, soap billeting, vision orientation, filling, capping, and turnkey packaging solutions from Usha Machine Tools."
        path="/solutions"
      />
      <section className="sol-hub-section">
      <div className="container">
        <div className="sol-hero-row" style={{ marginBottom: '2rem' }}>
          <div>
            <div className="pillars-eyebrow" style={{ marginBottom: '0.65rem' }}>
              <span className="about-est-dot" aria-hidden="true" />
              Categories
            </div>
            <h1 className="sol-title">
              Packaging <span>Solutions</span>
            </h1>
            <p className="sol-lead">
              Click any model button to open its page directly, or open a category to compare all machines.
            </p>
          </div>
        </div>

        {/* Core Machinery Divisions (3A–3D) — ONLY individual model buttons are clickable */}
        <div className="sol-hub-grid">
          {CORE_DIVISIONS.map((div) => (
            <article key={div.id} className="sol-hub-card sol-hub-card-static">
              <div className="sol-hub-media is-photo is-ken-burns">
                <img src={div.image} alt={div.title} />
                <div className="sol-hub-photo-scrim" aria-hidden="true" />
                <span className="sol-hub-count mono">{div.count}</span>
              </div>

              <div className="sol-hub-body">
                <div className="sol-hub-speed mono">{div.speed}</div>
                <h2 className="sol-hub-title">{div.title}</h2>
                <p className="sol-hub-desc">{div.subtitle}</p>
                <div className="sol-model-section">
                  <span className="sol-model-heading">Select Model</span>
                  <div className="sol-model-pills" role="group" aria-label={`${div.title} models`}>
                    {div.models.map((m) => (
                      <Link
                        key={m.id}
                        to={`/machine/${m.id}`}
                        className="sol-model-pill"
                      >
                        {m.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Integrated & Complete Lines — Asymmetric Bento Showcase */}
        <div className="sol-hub-divider">
          <div>
            <div className="eyebrow" style={{ marginBottom: '0.25rem' }}>Complete Lines</div>
            <h2 className="sol-sec-title" style={{ margin: 0 }}>Filling, Capping &amp; Turnkey</h2>
          </div>
        </div>

        <div className="sol-bento">
          {/* Featured Turnkey Hero Banner */}
          <Link to={`/solutions/${INTEGRATED_DIVISIONS[2].id}`} className="sol-bento-hero">
            <img src={INTEGRATED_DIVISIONS[2].image} alt={INTEGRATED_DIVISIONS[2].title} loading="lazy" />
            <div className="sol-bento-scrim" aria-hidden="true" />
            <div className="sol-bento-hero-content">
              <span className="sol-bento-kicker mono">{INTEGRATED_DIVISIONS[2].label}</span>
              <h3>{INTEGRATED_DIVISIONS[2].title}</h3>
              <p>{INTEGRATED_DIVISIONS[2].subtitle}</p>
              <span className="sol-bento-cta">
                Explore Line <ArrowRight size={15} />
              </span>
            </div>
          </Link>

          {/* Two Sleek Horizontal Tiles (Filling & Capping) */}
          <div className="sol-bento-stack">
            {INTEGRATED_DIVISIONS.slice(0, 2).map((div) => (
              <Link key={div.id} to={`/solutions/${div.id}`} className="sol-bento-tile">
                <div className="sol-bento-thumb">
                  <img src={div.image} alt={div.title} loading="lazy" />
                </div>
                <div className="sol-bento-tile-body">
                  <span className="sol-bento-tile-label mono">{div.label}</span>
                  <h3>{div.title}</h3>
                  <p>{div.subtitle}</p>
                </div>
                <span className="sol-bento-tile-arrow" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
