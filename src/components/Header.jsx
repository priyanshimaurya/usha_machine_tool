import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  FileDown,
  Menu,
  X
} from 'lucide-react';
import { CATEGORIES, COMPANY } from '../data/companyData';

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const drawerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  // Native <dialog> drawer sync
  useEffect(() => {
    const d = drawerRef.current;
    if (!d) return;
    if (drawerOpen && !d.open) d.showModal();
    if (!drawerOpen && d.open) d.close();
  }, [drawerOpen]);

  const isSolutionsActive =
    location.pathname.startsWith('/solutions') || location.pathname.startsWith('/machine');

  return (
    <>
      {/* Top Utility Bar */}
      <div className="utility-bar">
        <div className="container utility-inner">
          <div className="utility-group">
            <span className="utility-link">
              <MapPin size={13} /> Vasai East, Mumbai, India
            </span>
            <a href={`mailto:${COMPANY.salesEmail}`} className="utility-link">
              <Mail size={13} /> {COMPANY.salesEmail}
            </a>
            <a href="tel:+918380096690" className="utility-link">
              <Phone size={13} /> +91 83800 96690
            </a>
          </div>
          <div className="utility-group">
            <a
              href={COMPANY.docs.companyProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="utility-link"
              style={{ color: '#fca5a5', fontWeight: 600 }}
            >
              <FileDown size={13} /> Company Profile (PDF)
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand-logo" aria-label="Usha Machine Tools Home">
            <img src="/assets/brand/umt-logo.png" alt="Usha Machine Tools" />
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            <NavLink to="/" end className="nav-link">
              Home
            </NavLink>
            <NavLink to="/about" className="nav-link">
              About Us
            </NavLink>
            <NavLink
              to="/solutions"
              className={`nav-link${isSolutionsActive ? ' active' : ''}`}
            >
              Packaging Solutions
            </NavLink>
            <NavLink to="/conveyors" className="nav-link">
              Conveyors
            </NavLink>
            <NavLink to="/clientele" className="nav-link">
              Clientele
            </NavLink>
            <NavLink to="/blog" className="nav-link">
              Blog
            </NavLink>
            <NavLink to="/contact" className="nav-link">
              Contact
            </NavLink>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Open navigation menu"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer using native <dialog> */}
      <dialog
        ref={drawerRef}
        className="mobile-drawer"
        aria-label="Mobile Navigation"
        closedby="any"
        onClose={() => setDrawerOpen(false)}
      >
        <div className="dialog-header">
          <img src="/assets/brand/umt-logo.png" alt="UMT" style={{ height: '46px', width: 'auto' }} />
          <button
            type="button"
            className="dialog-close"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav style={{ padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }} aria-label="Mobile primary">
          <NavLink to="/" end className="nav-link" style={{ justifyContent: 'flex-start' }}>Home</NavLink>
          <NavLink to="/about" className="nav-link" style={{ justifyContent: 'flex-start' }}>About Us</NavLink>

          <div>
            <button
              type="button"
              className="nav-link"
              style={{ width: '100%', justifyContent: 'space-between' }}
              aria-expanded={mobileSolutionsOpen}
              onClick={() => setMobileSolutionsOpen((p) => !p)}
            >
              Packaging Solutions <ChevronDown size={16} style={{ transform: mobileSolutionsOpen ? 'rotate(180deg)' : 'none' }} />
            </button>
            {mobileSolutionsOpen && (
              <div style={{ paddingLeft: '0.75rem', borderLeft: '2px solid var(--color-red)', margin: '0.25rem 0 0.5rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <Link to="/solutions" style={{ padding: '0.4rem 0.5rem', fontSize: '0.86rem', fontWeight: 700, color: 'var(--color-red)' }}>
                  All Solutions Overview
                </Link>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/solutions/${cat.id}`}
                    style={{ padding: '0.4rem 0.5rem', fontSize: '0.86rem', fontWeight: 600 }}
                  >
                    {cat.shortName}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/conveyors" className="nav-link" style={{ justifyContent: 'flex-start' }}>Conveyor Solutions</NavLink>
          <NavLink to="/clientele" className="nav-link" style={{ justifyContent: 'flex-start' }}>Clientele</NavLink>
          <NavLink to="/blog" className="nav-link" style={{ justifyContent: 'flex-start' }}>Blog</NavLink>
          <NavLink to="/contact" className="nav-link" style={{ justifyContent: 'flex-start' }}>Contact Us</NavLink>

          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <a
              href={COMPANY.docs.companyProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <FileDown size={16} /> Company Profile PDF
            </a>
          </div>
        </nav>
      </dialog>
    </>
  );
}
