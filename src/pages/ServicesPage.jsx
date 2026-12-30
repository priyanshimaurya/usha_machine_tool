import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Headphones, Compass, Search, Cpu, Package, Phone } from 'lucide-react';
import { SERVICES, ENGINEERING_PROCESS } from '../data/companyData';

const iconFor = (name) => {
  const props = { size: 26 };
  switch (name) {
    case 'wrench': return <Wrench {...props} />;
    case 'headset': return <Headphones {...props} />;
    case 'compass': return <Compass {...props} />;
    case 'search': return <Search {...props} />;
    case 'cpu': return <Cpu {...props} />;
    default: return <Package {...props} />;
  }
};

export default function ServicesPage() {
  return (
    <>
      <section className="sol-hero">
        <div className="container">
          <div className="sol-hero-row">
            <div>
              <div className="pillars-eyebrow" style={{ marginBottom: '0.65rem' }}>
                <span className="about-est-dot" aria-hidden="true" />
                Lifecycle Support
              </div>
              <h1 className="sol-title">Customer Services &amp; <span>Support</span></h1>
              <p className="sol-lead">
                Backed by 35+ years in packaging automation — responsive service, genuine spares, and upgrades.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {SERVICES.map((svc) => (
              <div key={svc.id} className="card" style={{ padding: '1.75rem' }}>
                <div style={{ width: 52, height: 52, borderRadius: 10, background: 'var(--color-red-soft)', color: 'var(--color-red)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  {iconFor(svc.icon)}
                </div>
                <h2 className="display-font" style={{ margin: '0 0 0.6rem', fontSize: '1.55rem', textTransform: 'uppercase' }}>
                  {svc.title}
                </h2>
                <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.94rem', lineHeight: 1.65, flex: 1 }}>
                  {svc.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-header centered">
            <div className="eyebrow">Turnkey Delivery</div>
            <h2 className="section-title">How Our Engineering Support Works</h2>
          </div>
          <div className="process-grid">
            {ENGINEERING_PROCESS.map((p) => (
              <div key={p.step} className="process-step">
                <span className="process-num">STEP {p.step}</span>
                <h3 className="process-title">{p.title}</h3>
                <p className="process-desc">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="cta-band">
            <div>
              <div className="eyebrow" style={{ color: '#fecaca', marginBottom: '0.4rem' }}>Urgent Line Support</div>
              <h2 className="display-font" style={{ margin: '0 0 0.5rem', fontSize: '2.4rem', textTransform: 'uppercase' }}>
                Need Spares or Technical Help Today?
              </h2>
              <p style={{ margin: 0, color: '#e2e8f0' }}>
                Reach our Vasai East service engineering team directly by phone or email.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="tel:+919930931031" className="btn btn-primary">
                <Phone size={16} /> +91 9930 931031
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
