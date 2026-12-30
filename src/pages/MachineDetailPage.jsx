import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Maximize2,
  ArrowRight,
  Play,
  Box,
  Image as ImageIcon,
  Zap,
  Gauge,
  Package,
  SlidersHorizontal,
  ShieldCheck,
  Cpu,
  Wrench,
  Layers,
  Sparkles,
  CheckCircle2,
  Settings,
  Eye
} from 'lucide-react';
import { getMachineById, getMachinesByCategory } from '../data/companyData';
import VideoFacade from '../components/VideoFacade';
import LayoutLightbox from '../components/LayoutLightbox';
import ScrollReveal from '../components/ScrollReveal';
import SeoHead from '../components/SeoHead';

const findSpecValue = (specs = [], keywords = []) => {
  const row = specs.find(([k]) => keywords.some((kw) => k.toLowerCase().includes(kw)));
  return row ? row[1] : null;
};

const pickFeatureIcon = (text = '') => {
  const t = text.toLowerCase();
  if (t.includes('safety') || t.includes('guard') || t.includes('earth') || t.includes('loto') || t.includes('protection')) return ShieldCheck;
  if (t.includes('plc') || t.includes('hmi') || t.includes('servo') || t.includes('industry 4') || t.includes('control')) return Cpu;
  if (t.includes('camera') || t.includes('vision') || t.includes('sensor') || t.includes('ipc')) return Eye;
  if (t.includes('speed') || t.includes('bpm') || t.includes('ppm') || t.includes('tpm') || t.includes('high-output')) return Gauge;
  if (t.includes('changeover') || t.includes('adjust') || t.includes('tool') || t.includes('recipe')) return Wrench;
  if (t.includes('s.s.') || t.includes('frame') || t.includes('stainless') || t.includes('heavy-duty') || t.includes('hopper')) return Layers;
  if (t.includes('air') || t.includes('power') || t.includes('electric') || t.includes('ioniz') || t.includes('clean')) return Zap;
  if (t.includes('scratch') || t.includes('compact') || t.includes('gentle') || t.includes('precision')) return Sparkles;
  if (t.includes('sync') || t.includes('interlock') || t.includes('reject') || t.includes('auto')) return Settings;
  return CheckCircle2;
};

const pickFeatureTag = (text = '') => {
  const t = text.toLowerCase();
  if (t.includes('safety') || t.includes('guard') || t.includes('earth') || t.includes('loto') || t.includes('protection') || t.includes('overload')) return 'SAFETY & PROTECTION';
  if (t.includes('plc') || t.includes('hmi') || t.includes('servo') || t.includes('control') || t.includes('recipe')) return 'SMART CONTROLS';
  if (t.includes('industry 4') || t.includes('ul') || t.includes('ce ')) return 'COMPLIANCE READY';
  if (t.includes('camera') || t.includes('vision') || t.includes('sensor') || t.includes('ipc')) return 'VISION & SENSING';
  if (t.includes('speed') || t.includes('bpm') || t.includes('ppm') || t.includes('tpm') || t.includes('output')) return 'HIGH PERFORMANCE';
  if (t.includes('hopper') || t.includes('storage') || t.includes('capacity')) return 'STORAGE CAPACITY';
  if (t.includes('changeover') || t.includes('tool-less') || t.includes('adjust')) return 'QUICK CHANGEOVER';
  if (t.includes('s.s.') || t.includes('frame') || t.includes('stainless') || t.includes('chassis') || t.includes('compact')) return 'BUILD QUALITY';
  if (t.includes('conveyor') || t.includes('discharge') || t.includes('outfeed') || t.includes('transfer')) return 'CONVEYOR INTEGRATION';
  if (t.includes('air') || t.includes('ioniz') || t.includes('clean') || t.includes('vacuum')) return 'CLEANING & AIR';
  if (t.includes('scratch') || t.includes('gentle') || t.includes('orient')) return 'CONTAINER CARE';
  if (t.includes('cut') || t.includes('shear') || t.includes('tolerance') || t.includes('precision') || t.includes('fold')) return 'PRECISION MOTION';
  if (t.includes('interlock') || t.includes('sync') || t.includes('reject')) return 'LINE INTEGRATION';
  return 'KEY HIGHLIGHT';
};

export default function MachineDetailPage() {
  const { machineId } = useParams();
  const machine = getMachineById(machineId);
  const [mediaTab, setMediaTab] = useState('video');
  const [activeImg, setActiveImg] = useState(0);
  const [lightbox, setLightbox] = useState({ src: null, title: '' });

  const hasVideo = Boolean(machine?.localVideo || machine?.youtubeId);

  useEffect(() => {
    setActiveImg(0);
    setMediaTab(hasVideo ? 'video' : 'gallery');
  }, [machineId, hasVideo]);

  const kpis = useMemo(() => {
    if (!machine) return [];
    const power = findSpecValue(machine.specs, ['power consumption', 'power source']);
    const capacity = findSpecValue(machine.specs, ['hopper', 'conveyor capacity', 'machine weight']);
    return [
      { label: 'Speed', value: machine.speedBadge, Icon: Gauge },
      { label: 'Range', value: machine.rangeBadge, Icon: Package },
      power ? { label: 'Power', value: power, Icon: Zap } : null,
      capacity ? { label: 'Capacity', value: capacity, Icon: SlidersHorizontal } : null
    ].filter(Boolean);
  }, [machine]);

  if (!machine) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 className="section-title">Machine Not Found</h1>
          <Link to="/solutions" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            All Machines
          </Link>
        </div>
      </section>
    );
  }

  const gallery =
    machine.gallery && machine.gallery.length > 0
      ? machine.gallery
      : [{ src: machine.image, label: 'Machine View', isPhoto: false }];
  const currentMedia = gallery[activeImg] || gallery[0];
  const siblings = getMachinesByCategory(machine.category).filter((m) => m.id !== machine.id);

  // Pull a concise Build Snapshot line (MOC / Power / Controls) for well-rounded context without a table
  const moc = findSpecValue(machine.specs, ['m.o.c.']);
  const powerSrc = findSpecValue(machine.specs, ['power source']);
  const controls = findSpecValue(machine.electricalSpecs, ['plc', 'control', 'servo system']);

  return (
    <>
      <SeoHead
        title={`${machine.name} (${machine.model}) | Usha Machine Tools`}
        description={machine.description}
        path={`/machine/${machine.id}`}
        image={machine.image}
      />
      {/* Clean Above-the-Fold Product Showcase */}
      <section className="mp-hero">
        <div className="container">
          <div className="mp-top-grid">
            <div className="mp-info">
              <span className="mp-model-tag mono">{machine.model}</span>
              <h1 className="mp-title">{machine.name}</h1>
              <p className="mp-desc">{machine.description}</p>

              <div className="mp-kpi-grid">
                {kpis.map(({ label, value, Icon }) => (
                  <div key={label} className="mp-kpi-tile">
                    <span className="mp-kpi-icon" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <div>
                      <div className="mp-kpi-label">{label}</div>
                      <div className="mp-kpi-value">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {(moc || powerSrc || controls) && (
                <div className="mp-build-meta">
                  {moc && <span><strong>Build:</strong> {moc}</span>}
                  {powerSrc && <span><strong>Power:</strong> {powerSrc}</span>}
                  {controls && <span><strong>Controls:</strong> {controls}</span>}
                </div>
              )}

              {machine.layoutImage && (
                <div className="mp-actions">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setLightbox({ src: machine.layoutImage, title: `${machine.model} CAD Layout Drawing` })}
                  >
                    <Maximize2 size={15} /> View CAD Drawing
                  </button>
                </div>
              )}
            </div>

            <div className="mp-media-stage">
              <div className="mp-stage-frame">
                {mediaTab === 'video' && hasVideo ? (
                  <VideoFacade
                    localSrc={machine.localVideo}
                    poster={machine.videoPoster}
                    youtubeId={machine.youtubeId}
                    title={machine.name}
                  />
                ) : mediaTab === 'cad' && machine.layoutImage ? (
                  <button
                    type="button"
                    className="mp-cad-preview"
                    onClick={() => setLightbox({ src: machine.layoutImage, title: `${machine.model} CAD Layout Drawing` })}
                  >
                    <img src={machine.layoutImage} alt={`${machine.model} CAD Layout`} />
                    <span className="conv-zoom-hint mono">
                      <Maximize2 size={13} /> Enlarge CAD
                    </span>
                  </button>
                ) : (
                  <div className={`mp-gallery-view${currentMedia.isPhoto ? ' is-photo' : ''}`}>
                    <img src={currentMedia.src} alt={`${machine.name} — ${currentMedia.label}`} />
                  </div>
                )}
              </div>

              <div className="mp-media-controls">
                <div className="mp-pill-tabs" role="tablist" aria-label="Media view">
                  {hasVideo && (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mediaTab === 'video'}
                      className={`mp-pill-tab${mediaTab === 'video' ? ' active' : ''}`}
                      onClick={() => setMediaTab('video')}
                    >
                      <Play size={13} /> Video
                    </button>
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mediaTab === 'gallery'}
                    className={`mp-pill-tab${mediaTab === 'gallery' ? ' active' : ''}`}
                    onClick={() => setMediaTab('gallery')}
                  >
                    <ImageIcon size={13} /> Photos
                  </button>
                  {machine.layoutImage && (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mediaTab === 'cad'}
                      className={`mp-pill-tab${mediaTab === 'cad' ? ' active' : ''}`}
                      onClick={() => setMediaTab('cad')}
                    >
                      <Box size={13} /> CAD Layout
                    </button>
                  )}
                </div>

                {mediaTab === 'gallery' && gallery.length > 1 && (
                  <div className="mp-mini-thumbs">
                    {gallery.map((g, i) => (
                      <button
                        key={g.src + i}
                        type="button"
                        className={`mp-mini-thumb${activeImg === i ? ' active' : ''}`}
                        onClick={() => setActiveImg(i)}
                        title={g.label}
                      >
                        <img src={g.src} alt={g.label} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Graphic Strip Key Features Section */}
      <section className="section kf-section" aria-label={`Key features of ${machine.model}`}>
        <div className="container">
          <ScrollReveal>
            <div className="kf-head">
              <div className="kf-eyebrow">Built for Uptime</div>
              <h2 className="kf-title">
                Key <span>Features</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="kf-strip-grid">
            {machine.features.map((feat, idx) => {
              const Icon = pickFeatureIcon(feat);
              const tag = pickFeatureTag(feat);
              return (
                <ScrollReveal key={feat} delay={(idx % 4) * 50}>
                  <article className="kf-strip">
                    <div className="kf-strip-copy">
                      <span className="kf-strip-tag">{tag}</span>
                      <h3 className="kf-strip-text">{feat}</h3>
                    </div>
                    <div className="kf-strip-icon-box" aria-hidden="true">
                      <Icon size={30} strokeWidth={1.9} />
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Concise Core Sub-Assemblies (How This Machine Works) */}
      {machine.assemblies && machine.assemblies.length > 0 && (
        <section className="section" style={{ paddingBlock: '2.75rem' }}>
          <div className="container">
            <div className="about-sec-head" style={{ marginBottom: '1.35rem' }}>
              <div className="eyebrow">Engineering Breakdown</div>
              <h2 className="about-sec-title">Inside the {machine.model}</h2>
            </div>
            <div className={machine.assemblies.length === 2 ? 'grid-2' : 'grid-3'}>
              {machine.assemblies.map((a, idx) => (
                <ScrollReveal key={a.title} delay={idx * 65}>
                  <article className="mp-asm-card">
                    <span className="mp-asm-step mono">UNIT 0{idx + 1}</span>
                    <h3 className="mp-asm-title">{a.title}</h3>
                    <p className="mp-asm-text">{a.text}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            {machine.applications && machine.applications.length > 0 && (
              <div className="machine-apps-row">
                <span className="machine-mini-label" style={{ margin: 0 }}>Proven With:</span>
                {machine.applications.map((app) => (
                  <div key={app.name} className="machine-app-chip">
                    <img src={app.img} alt={app.name} />
                    <span>{app.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Related Models */}
      {siblings.length > 0 && (
        <section className="section section-surface" style={{ paddingBlock: '2.5rem' }}>
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.2rem' }}>
              <h2 className="about-sec-title" style={{ margin: 0, fontSize: '1.4rem' }}>
                Other {machine.categoryLabel} Models
              </h2>
            </div>
            <div className="machine-siblings-grid">
              {siblings.map((m) => (
                <Link key={m.id} to={`/machine/${m.id}`} className="machine-sibling-card">
                  <div>
                    <span className="mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-red)' }}>
                      {m.model}
                    </span>
                    <div style={{ fontWeight: 800, fontSize: '0.96rem', color: 'var(--color-text)', marginTop: '0.1rem' }}>
                      {m.speedBadge}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                      {m.rangeBadge}
                    </div>
                  </div>
                  <ArrowRight size={16} color="#dc2626" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <LayoutLightbox
        src={lightbox.src}
        title={lightbox.title}
        onClose={() => setLightbox({ src: null, title: '' })}
      />
    </>
  );
}
