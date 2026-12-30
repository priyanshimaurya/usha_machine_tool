import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, FileDown } from 'lucide-react';
import { COMPANY, CATEGORIES } from '../data/companyData';
import { SEO_LANDING_PAGES } from '../data/seoPages';
import ScrollReveal from './ScrollReveal';

const YouTubeIcon = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1-.02 5 2.5 2.5 0 0 1 .02-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.98 1.83-2 3.77-2 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.84 0-2.12 1.43-2.12 2.9V21h-4V9Z" />
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <ScrollReveal>
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div>
            <Link to="/" className="footer-logo-box" aria-label="Usha Machine Tools Home">
              <img src="/assets/brand/umt-logo.png" alt="Usha Machine Tools" />
            </Link>
            <p style={{ margin: '0 0 0.85rem', fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>
              Manufacturer of precision Linear Bottle Un-Scramblers, String Folding Machines, Soap Billeting Systems, Vision Orientation Units, and Industrial Conveyors.
            </p>
            <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Flagship Brand: <strong style={{ color: '#f8fafc' }}>{COMPANY.flagshipBrand}</strong>
            </div>
            <div style={{ display: 'flex', gap: '0.65rem', marginTop: '1.1rem' }}>
              <a
                href={COMPANY.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Usha Machine Tools on YouTube"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 8,
                  background: '#dc2626',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <YouTubeIcon />
              </a>
              <a
                href={COMPANY.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Usha Machine Tools on LinkedIn"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 8,
                  background: '#dc2626',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          {/* Column 2: Solutions & Links */}
          <div>
            <h2 className="footer-heading">Solutions</h2>
            <ul className="footer-links">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/solutions/${cat.id}`}>{cat.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/conveyors">Conveyor Solutions</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div>
            <h2 className="footer-heading">Contact Desk</h2>
            <ul className="footer-links" style={{ gap: '0.85rem' }}>
              {COMPANY.leadership.map((p) => (
                <li key={p.email}>
                  <div style={{ color: '#ffffff', fontWeight: 700 }}>{p.name}</div>
                  <div style={{ fontSize: '0.76rem', color: '#94a3b8' }}>{p.role}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.2rem' }}>
                    <Phone size={13} color="#f87171" />
                    <a href={p.phoneHref}>{p.phone}</a>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Mail size={13} color="#f87171" />
                    <a href={`mailto:${p.email}`}>{p.email}</a>
                  </div>
                </li>
              ))}
              <li>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Mail size={13} color="#f87171" />
                  <a href={`mailto:${COMPANY.salesEmail}`}>{COMPANY.salesEmail}</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Factory Address */}
          <div>
            <h2 className="footer-heading">Factory Works</h2>
            <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.55, marginBottom: '1rem' }}>
              <MapPin size={17} color="#f87171" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
              <div>
                {COMPANY.address.line1}<br />
                {COMPANY.address.line2}<br />
                {COMPANY.address.city}
              </div>
            </div>
            <a
              href={COMPANY.docs.companyProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm"
            >
              <FileDown size={15} /> Download Profile PDF
            </a>
          </div>
        </div>
        </ScrollReveal>

        <div className="footer-seo-strip" aria-label="Popular packaging machinery pages">
          <span className="footer-seo-label">Explore:</span>
          {SEO_LANDING_PAGES.map((p) => (
            <Link key={p.path} to={p.path}>
              {p.navLabel}
            </Link>
          ))}
        </div>

        <div className="footer-bottom">
          <div>
            © {year} <strong>Usha Machine Tools</strong> &amp; {COMPANY.flagshipBrand} All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <Link to="/about">About</Link>
            <Link to="/clientele">Clientele</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
