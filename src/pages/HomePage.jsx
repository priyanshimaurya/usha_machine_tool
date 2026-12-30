import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Home as HomeIcon,
  FlaskConical,
  Droplet,
  CupSoda,
  Wine,
  Layers,
  Utensils,
  ArrowRight,
  ChevronDown,
  FileDown,
  Users,
  Gauge,
  Cog
} from 'lucide-react';
import {
  COMPANY,
  INDUSTRIES
} from '../data/companyData';
import AnimatedCounter from '../components/AnimatedCounter';
import ScrollReveal from '../components/ScrollReveal';
import SeoHead, { buildFaqJsonLd } from '../components/SeoHead';
import { HOME_SEO } from '../data/seoPages';

const industryIcon = (name) => {
  const props = { size: 22 };
  switch (name) {
    case 'sparkles': return <Sparkles {...props} />;
    case 'home': return <HomeIcon {...props} />;
    case 'flask': return <FlaskConical {...props} />;
    case 'droplet': return <Droplet {...props} />;
    case 'cup': return <CupSoda {...props} />;
    case 'wine': return <Wine {...props} />;
    case 'layers': return <Layers {...props} />;
    default: return <Utensils {...props} />;
  }
};

const HERO_LINE_1 = 'USHA MACHINE TOOLS';
const HERO_LINE_2 = 'TRUSTED ENGINEERING SINCE 1984';

const HOME_MACHINE_GROUPS = [
  {
    id: 'bottles',
    label: 'Bottle Handling (6)',
    items: [
      {
        to: '/machine/uns-1200',
        model: 'UNS-1200',
        title: 'Linear Un-Scrambler UNS-1200',
        desc: 'Flagship scratch-free bottle orientation up to 340–350 BPM (15ml to 1L).',
        image: '/assets/factory/golden-bottles-feed.jpg',
        speed: '340–350 BPM'
      },
      {
        to: '/machine/uns-750',
        model: 'UNS-750',
        title: 'Compact Un-Scrambler UNS-750',
        desc: 'Space-saving linear unscrambling for pharma & FMCG bottles (15ml–200ml).',
        image: '/assets/factory/rotary-bottles-real.jpg',
        speed: '80–250 BPM'
      },
      {
        to: '/machine/uns-1200-airjet',
        model: 'AIRJET',
        title: 'UNS-1200 Ionized Airjet',
        desc: 'Integrated unscrambling with inverted ionized dry-air bottle cleaning.',
        image: '/assets/factory/bottles-conveyor.jpg',
        speed: '300–340 BPM'
      },
      {
        to: '/machine/uns-1500',
        model: 'UNS-1500',
        title: 'Heavy-Duty UNS-1500',
        desc: 'Engineered for automotive oil bottles & jerry cans from 500ml up to 5L.',
        image: '/assets/factory/bottles-line-2.jpg',
        speed: '60–180 BPM'
      },
      {
        to: '/machine/unj-300',
        model: 'UNJ-300',
        title: 'Jar Un-Scrambler UNJ-300',
        desc: 'Rotary orientation purpose-built for wide-mouth cosmetic jars & cups.',
        image: '/assets/factory/unj-300-real.jpg',
        speed: '100–320 BPM'
      },
      {
        to: '/machine/rotary-unscrambler',
        model: 'ROTARY',
        title: 'Rotary Bottle Un-Scrambler',
        desc: 'Custom rotary disc & starwheel handling for high-speed unstable bottles.',
        image: '/assets/factory/sorter-disc.jpg',
        speed: 'Custom Speed'
      }
    ]
  },
  {
    id: 'folding-soap',
    label: 'Folding & Soap (6)',
    items: [
      {
        to: '/machine/fz-330-1',
        model: 'FZ-330-1',
        title: 'String Folding FZ-330-1',
        desc: 'Robotic servo-arm Z-fold & alternate 180° collation up to 330 PPM.',
        image: '/assets/factory/fz-330-live.png',
        speed: 'Up to 330 PPM'
      },
      {
        to: '/machine/fz-240-1',
        model: 'FZ-240-1',
        title: 'String Folding FZ-240-1',
        desc: 'Compact servo roller Z-folding machine for 10g–30g sachet strings.',
        image: '/assets/factory/fz-240-live.png',
        speed: 'Up to 240 PPM'
      },
      {
        to: '/machine/sbm-2',
        model: 'SBM-2',
        title: '2-Lane Soap Billeting SBM-2',
        desc: 'Compact flying shear cutter for glycerine soaps up to 170 TPM.',
        image: '/assets/factory/sbm-real-belt.png',
        speed: 'Up to 170 TPM'
      },
      {
        to: '/machine/sbm-3',
        model: 'SBM-3',
        title: '3-Lane Soap Billeting SBM-3',
        desc: 'Synchronized 3-lane cutting for transparent soap bars (±0.3 mm).',
        image: '/assets/factory/sbm-real-lanes.png',
        speed: 'Up to 255 TPM'
      },
      {
        to: '/machine/sbm-4',
        model: 'SBM-4',
        title: '4-Lane Soap Billeting SBM-4',
        desc: 'High-output 4-lane servo billeting system up to 340–350 TPM.',
        image: '/assets/factory/wiring-cabinet.jpg',
        speed: 'Up to 340 TPM'
      },
      {
        to: '/machine/sbm-6',
        model: 'SBM-6',
        title: '6-Lane Soap Billeting SBM-6',
        desc: 'Flagship 6-lane flying shear powerhouse up to 510 TPM.',
        image: '/assets/factory/soap-billeting-real.jpg',
        speed: 'Up to 510 TPM'
      }
    ]
  },
  {
    id: 'vision-lines',
    label: 'Vision & Lines (5)',
    items: [
      {
        to: '/machine/sor-1',
        model: 'SOR-1',
        title: 'Vision Orientation SOR-1',
        desc: 'Camera-guided 180° orientation for low-volume bottles.',
        image: '/assets/factory/sor-1-live.png',
        speed: 'Up to 250 BPM'
      },
      {
        to: '/machine/sor-2',
        model: 'SOR-2',
        title: 'Vision Orientation SOR-2',
        desc: 'Heavy-duty camera orientation for off-centre neck oil bottles (up to 5L).',
        image: '/assets/factory/sor-1-live-2.png',
        speed: 'High-Speed'
      },
      {
        to: '/solutions/filling-solution',
        model: 'FILLING',
        title: 'Filling Solution',
        desc: 'Gravity, piston, flow-meter & vacuum filling tailored to your SKU.',
        image: '/assets/factory/bottles-line-3.jpg',
        speed: 'Custom Build'
      },
      {
        to: '/solutions/capping-solution',
        model: 'CAPPING',
        title: 'Capping Solution',
        desc: 'Screw, flip-top, press-on & pump capping with torque consistency.',
        image: '/assets/factory/bottles-line-2.jpg',
        speed: 'Custom Build'
      },
      {
        to: '/solutions/turnkey-solution',
        model: 'TURNKEY',
        title: 'Turnkey Line Solution',
        desc: 'Complete end-to-end bottling lines from unscrambling to commissioning.',
        image: '/assets/factory/turnkey-line.jpg',
        speed: 'End-to-End'
      }
    ]
  }
];

export default function HomePage() {
  const videoRef = useRef(null);
  const [typed1, setTyped1] = useState(HERO_LINE_1);
  const [typed2, setTyped2] = useState(HERO_LINE_2);
  const [typingPhase, setTypingPhase] = useState(3); // 1 = line1, 2 = line2, 3 = done
  const [activeGroupId, setActiveGroupId] = useState(HOME_MACHINE_GROUPS[0].id);
  const [activeMachine, setActiveMachine] = useState(HOME_MACHINE_GROUPS[0].items[0].model);
  const currentGroup = HOME_MACHINE_GROUPS.find((g) => g.id === activeGroupId) || HOME_MACHINE_GROUPS[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const v = videoRef.current;
    if (v) {
      if (prefersReduced) {
        v.pause();
      } else {
        v.muted = true;
        v.play().catch(() => {});
      }
    }

    if (prefersReduced) return;

    setTyped1('');
    setTyped2('');
    setTypingPhase(1);

    let i = 0;
    let j = 0;
    let timer = null;
    let pauseTimer = null;

    timer = setInterval(() => {
      i += 1;
      setTyped1(HERO_LINE_1.slice(0, i));
      if (i >= HERO_LINE_1.length) {
        clearInterval(timer);
        pauseTimer = setTimeout(() => {
          setTypingPhase(2);
          timer = setInterval(() => {
            j += 1;
            setTyped2(HERO_LINE_2.slice(0, j));
            if (j >= HERO_LINE_2.length) {
              clearInterval(timer);
              setTypingPhase(3);
            }
          }, 48);
        }, 260);
      }
    }, 58);

    return () => {
      clearInterval(timer);
      clearTimeout(pauseTimer);
    };
  }, []);

  return (
    <>
      <SeoHead
        title={HOME_SEO.title}
        description={HOME_SEO.description}
        path={HOME_SEO.path}
        jsonLd={buildFaqJsonLd(HOME_SEO.faqs)}
      />
      {/* 1. CLEAN MINIMAL HERO SECTION */}
      <section className="hero" aria-label="Introduction">
        <video
          ref={videoRef}
          className="hero-video"
          src="/assets/video/hero-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="hero-overlay" />
        <div className="hero-grid-pattern" />

        <div className="container hero-inner hero-inner-centered">
          <div className="hero-content-centered">
            <h1 className="hero-title-centered" aria-label={`${HERO_LINE_1} | ${HERO_LINE_2}`}>
              <span className="hero-type-slot" aria-hidden="true">
                <span className="hero-type-ghost">{HERO_LINE_1}</span>
                <span className="hero-type-live">
                  {typed1}
                  {typingPhase === 1 && <span className="hero-caret" />}
                </span>
              </span>
              <span
                className={`hero-divider${typingPhase >= 2 ? ' visible' : ''}`}
                aria-hidden="true"
              >
                |
              </span>
              <span className="hero-type-slot" aria-hidden="true">
                <span className="hero-type-ghost">{HERO_LINE_2}</span>
                <span className="hero-type-live">
                  {typed2}
                  {typingPhase >= 2 && <span className="hero-caret" />}
                </span>
              </span>
            </h1>
            <div className="hero-ctas-centered hero-ctas-animate">
              <Link to="/solutions" className="btn btn-primary hero-btn-primary">
                Packaging Solutions <ArrowRight size={16} className="hero-btn-arrow" />
              </Link>
              <a
                href={COMPANY.docs.companyProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="btn hero-btn-glass"
              >
                <FileDown size={16} /> Company Profile
              </a>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="hero-scroll-cue"
          aria-label="Scroll to Who We Are section"
          onClick={() => document.getElementById('who-we-are')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="hero-scroll-label mono">Scroll</span>
          <ChevronDown size={18} />
        </button>
      </section>

      {/* 2. WHO WE ARE & MILESTONES (Clean White Section) */}
      <section id="who-we-are" className="section who-we-are-section" aria-label="Who we are and milestones">
        <div className="container">
          <ScrollReveal>
          <div className="who-we-are-header">
            <div className="eyebrow who-eyebrow-bold">Who We Are</div>
            <h2 className="who-we-are-title">End-to-End Packaging Automation Partner</h2>
            <p className="who-we-are-lead">
              <strong>Usha Machine Tools</strong> (with <strong>FAGU Packaging India Pvt. Ltd.</strong>) delivers tailored packaging solutions trusted by industry leaders including <strong>Hindustan Unilever Ltd</strong>, <strong>Nestlé</strong>, <strong>DIAGEO</strong>, and <strong>Dabur</strong>. Backed by decades of precision engineering, we combine consultation, customization, manufacturing, and dependable after-sales support under one roof.
            </p>
          </div>

          <div className="who-stats-grid">
            <div className="who-stat-card">
              <div className="who-stat-icon">
                <Users size={22} />
              </div>
              <div className="who-stat-value">
                <AnimatedCounter target={35} suffix="+" duration={1300} />
              </div>
              <div className="who-stat-bar" aria-hidden="true" />
              <div className="who-stat-label">Years of Experience</div>
              <div className="who-stat-sub">Packaging Automation</div>
            </div>

            <div className="who-stat-card">
              <div className="who-stat-icon">
                <Gauge size={22} />
              </div>
              <div className="who-stat-value">
                <AnimatedCounter target={350} suffix="+" duration={1550} />
              </div>
              <div className="who-stat-bar" aria-hidden="true" />
              <div className="who-stat-label">Bottles Per Minute</div>
              <div className="who-stat-sub">Peak Un-Scrambling Speed</div>
            </div>

            <div className="who-stat-card">
              <div className="who-stat-icon">
                <Cog size={22} />
              </div>
              <div className="who-stat-value">
                <AnimatedCounter target={450} suffix="+" duration={1750} />
              </div>
              <div className="who-stat-bar" aria-hidden="true" />
              <div className="who-stat-label">Machines Installed</div>
              <div className="who-stat-sub">India &amp; Global Plants</div>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. INTERACTIVE EXPANDING MACHINE ACCORDION */}
      <section className="section section-surface mac-acc-section" aria-label="Our Packaging Machines">
        <div className="container">
          <ScrollReveal>
            <div className="mac-acc-header">
              <h2 className="mac-acc-title">Explore Our Machines</h2>
              <p className="mac-acc-subtitle">
                Hover or tap any panel to preview — click to open that machine&apos;s dedicated page directly.
              </p>
            </div>

            <div className="mac-acc-tabs" role="tablist" aria-label="Machine categories">
              {HOME_MACHINE_GROUPS.map((grp) => (
                <button
                  key={grp.id}
                  type="button"
                  role="tab"
                  aria-selected={activeGroupId === grp.id}
                  className={`mac-acc-tab${activeGroupId === grp.id ? ' active' : ''}`}
                  onClick={() => {
                    setActiveGroupId(grp.id);
                    setActiveMachine(grp.items[0].model);
                  }}
                >
                  {grp.label}
                </button>
              ))}
            </div>

            <div className="mac-acc-strip" role="list" aria-label={currentGroup.label}>
              {currentGroup.items.map((m) => {
                const isActive = activeMachine === m.model;
                return (
                  <Link
                    key={m.model}
                    to={m.to}
                    role="listitem"
                    className={`mac-acc-panel${isActive ? ' is-active' : ''}${m.isContain ? ' is-contain' : ''}`}
                    onMouseEnter={() => setActiveMachine(m.model)}
                    onFocus={() => setActiveMachine(m.model)}
                  >
                    <img src={m.image} alt={m.title} loading="lazy" />
                    <div className="mac-acc-scrim" aria-hidden="true" />

                    {/* Rotated collapsed vertical label */}
                    <span className="mac-acc-vertical mono" aria-hidden={isActive}>
                      {m.model}
                    </span>

                    {/* Expanded rich detail overlay */}
                    <div className="mac-acc-content">
                      <span className="mac-acc-speed mono">{m.speed}</span>
                      <h3>{m.title}</h3>
                      <p>{m.desc}</p>
                      <span className="mac-acc-cta">
                        Open {m.model} <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. OUR MISSION & OUR VISION (White Background + Black Overlapping Cards) */}
      <section className="mv-showcase" aria-label="Our Mission and Our Vision">
        <span className="mv-watermark mv-watermark-top" aria-hidden="true">MISSION</span>
        <span className="mv-watermark mv-watermark-bottom" aria-hidden="true">VISION</span>

        <div className="container mv-showcase-inner">
          <ScrollReveal>
            <div className="mv-row mv-row-mission">
              <div className="mv-tile mv-tile-left">
                <video
                  src="/assets/video/fagu-showcase.mp4"
                  poster="/assets/factory/turnkey-line.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Usha Machine Tools & FAGU Packaging corporate showcase video"
                />
              </div>
              <div className="mv-card mv-card-right">
                <span className="mv-card-eyebrow">01 · Purpose &amp; Commitment</span>
                <h2 className="mv-card-title">Our Mission</h2>
                <p className="mv-card-text">
                  To engineer reliable, high-speed packaging machines in S.S. 304 precision — combining tailored customization, scratch-free handling, and dependable lifecycle support for every production line.
                </p>
                <ul className="mv-points">
                  <li>
                    <span className="mv-point-dot" aria-hidden="true" />
                    <div>
                      <strong>450+ Machines Installed</strong>
                      <span>Trusted across FMCG, pharma &amp; lube plants</span>
                    </div>
                  </li>
                  <li>
                    <span className="mv-point-dot" aria-hidden="true" />
                    <div>
                      <strong>35+ Years Expertise</strong>
                      <span>Precision engineering since 1984</span>
                    </div>
                  </li>
                  <li>
                    <span className="mv-point-dot" aria-hidden="true" />
                    <div>
                      <strong>In-House Trials &amp; Support</strong>
                      <span>Vasai East testing &amp; prompt after-sales service</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="mv-row mv-row-vision">
              <div className="mv-card mv-card-left">
                <span className="mv-card-eyebrow">02 · Looking Ahead</span>
                <h2 className="mv-card-title">Our Vision</h2>
                <p className="mv-card-text">
                  To be a globally trusted Indian packaging automation partner — pioneering Industry 4.0-ready bottle unscrambling, camera-guided vision orientation, servo sachet folding, and complete turnkey bottling lines.
                </p>
                <ul className="mv-points">
                  <li>
                    <span className="mv-point-dot" aria-hidden="true" />
                    <div>
                      <strong>Industry 4.0 Ready</strong>
                      <span>PLC &amp; servo-controlled smart automation</span>
                    </div>
                  </li>
                  <li>
                    <span className="mv-point-dot" aria-hidden="true" />
                    <div>
                      <strong>S.S. 304 Hygienic Build</strong>
                      <span>Audit-ready durability for modern factories</span>
                    </div>
                  </li>
                  <li>
                    <span className="mv-point-dot" aria-hidden="true" />
                    <div>
                      <strong>End-to-End Turnkey</strong>
                      <span>From concept &amp; layout to final commissioning</span>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="mv-tile mv-tile-right">
                <img
                  src="/assets/factory/turnkey-line.jpg"
                  alt="Modern automated bottling packaging line"
                  loading="lazy"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. INDUSTRIES WE CATER TO — CLEAN WHITE ANIMATED DUAL-ROW MARQUEE */}
      <section className="section sectors-section">
        <ScrollReveal>
        <div className="container">
          <div className="sectors-header">
            <div className="eyebrow">Sectors Served</div>
            <h2 className="sectors-title">Industries We Cater To</h2>
            <p className="sectors-subtitle">
              Tailored primary, secondary, and end-of-line packaging automation engineered for 8&nbsp;demanding global industries.
            </p>
          </div>
        </div>

        <div className="sectors-marquee-wrap" aria-label="Industries we serve">
          {/* Row 1 — Glides Left */}
          <div className="sectors-marquee-row">
            <div className="sectors-marquee-track track-left">
              {[...INDUSTRIES.slice(0, 4), ...INDUSTRIES.slice(0, 4)].map((ind, idx) => (
                <Link
                  key={`r1-${ind.id}-${idx}`}
                  to="/solutions"
                  className="sector-card sector-marquee-card"
                  aria-hidden={idx >= 4 ? 'true' : undefined}
                  tabIndex={idx >= 4 ? -1 : undefined}
                >
                  <div className="sector-icon">{industryIcon(ind.icon)}</div>
                  <h3 className="sector-name">{ind.name}</h3>
                  <p className="sector-desc">{ind.description}</p>
                  <span className="sector-bar" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          {/* Row 2 — Glides Right */}
          <div className="sectors-marquee-row">
            <div className="sectors-marquee-track track-right">
              {[...INDUSTRIES.slice(4, 8), ...INDUSTRIES.slice(4, 8)].map((ind, idx) => (
                <Link
                  key={`r2-${ind.id}-${idx}`}
                  to="/solutions"
                  className="sector-card sector-marquee-card"
                  aria-hidden={idx >= 4 ? 'true' : undefined}
                  tabIndex={idx >= 4 ? -1 : undefined}
                >
                  <div className="sector-icon">{industryIcon(ind.icon)}</div>
                  <h3 className="sector-name">{ind.name}</h3>
                  <p className="sector-desc">{ind.description}</p>
                  <span className="sector-bar" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
        </ScrollReveal>
      </section>
    </>
  );
}
