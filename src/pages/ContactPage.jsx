import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  MessageCircle,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { COMPANY, MACHINES } from '../data/companyData';
import SeoHead from '../components/SeoHead';

export default function ContactPage() {
  const formRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    machine: 'General Inquiry',
    message: ''
  });

  // Keep aria-invalid synchronized with native :user-invalid state (Modern Web Guidance)
  const syncAria = (el) => {
    if (!el || !el.matches?.('input, select, textarea')) return;
    const isUserInvalid = el.matches(':user-invalid');
    el.setAttribute('aria-invalid', isUserInvalid ? 'true' : 'false');
    const errorId = el.dataset.error;
    if (!errorId) return;
    const current = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (isUserInvalid) current.push(errorId);
    if (current.length) el.setAttribute('aria-describedby', current.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const handleInvalidCapture = (e) => {
    if (e.target.matches?.('input, select, textarea')) {
      e.target.setAttribute('aria-invalid', 'true');
      const errorId = e.target.dataset.error;
      if (errorId) {
        const current = (e.target.getAttribute('aria-describedby') || '')
          .split(/\s+/)
          .filter((id) => id && id !== errorId);
        current.push(errorId);
        e.target.setAttribute('aria-describedby', current.join(' '));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formRef.current && !formRef.current.checkValidity()) {
      return;
    }
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Usha Machine Tools,\nName: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nPhone: ${form.phone}\nInterest: ${form.machine}\nMessage: ${form.message}`
  );

  return (
    <>
      <SeoHead
        title="Contact Usha Machine Tools | Packaging Machinery Enquiry"
        description="Contact Usha Machine Tools in Vasai East, Mumbai for packaging machinery quotations, sample trials, conveyor layouts, and technical discussions."
        path="/contact"
      />
      {/* Clean Light Editorial Hero */}
      <section className="sol-hero">
        <div className="container">
          <div className="sol-hero-row">
            <div>
              <div className="pillars-eyebrow" style={{ marginBottom: '0.7rem' }}>
                <span className="about-est-dot" aria-hidden="true" />
                Direct Engineering Desk
              </div>
              <h1 className="sol-title">
                Contact <span>Usha Machine Tools</span>
              </h1>
              <p className="sol-lead">
                Reach our Vasai East, Mumbai engineering facility for quotations, bottle trials, custom CAD layouts, turnkey proposals, or after-sales support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Contact Workspace */}
      <section className="section">
        <div className="container">
          <div className="contact-layout">
            {/* Left Column: Direct Leadership & Facility Info */}
            <div className="contact-info-stack">
              <div className="contact-card-clean">
                <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>Leadership &amp; Sales Desk</div>
                <div className="contact-people">
                  {COMPANY.leadership.map((p) => (
                    <div key={p.email} className="contact-person">
                      <div className="contact-person-name">{p.name}</div>
                      <div className="contact-person-role">{p.role}</div>
                      <div className="contact-person-links">
                        <a href={p.phoneHref}>
                          <Phone size={15} color="#dc2626" /> <span>{p.phone}</span>
                        </a>
                        <a href={`mailto:${p.email}`}>
                          <Mail size={15} color="#dc2626" /> <span>{p.email}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="contact-sales-bar">
                  <div>
                    <div className="contact-sales-label">General Sales Enquiries</div>
                    <a href={`mailto:${COMPANY.salesEmail}`} className="contact-sales-mail">
                      <Mail size={16} /> {COMPANY.salesEmail}
                    </a>
                  </div>
                  <div className="contact-hours">
                    <Clock size={14} color="#dc2626" />
                    <span>Mon – Sat · India (IST)</span>
                  </div>
                </div>
              </div>

              <div className="contact-card-clean">
                <div className="eyebrow" style={{ marginBottom: '0.75rem' }}>Manufacturing Facility</div>
                <div className="contact-address-row">
                  <span className="contact-icon-circle" aria-hidden="true">
                    <MapPin size={19} />
                  </span>
                  <div>
                    <strong style={{ fontSize: '1rem', color: 'var(--color-text)' }}>{COMPANY.name}</strong>
                    <p style={{ margin: '0.2rem 0 0.6rem', color: 'var(--color-text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                      {COMPANY.address.line1}<br />
                      {COMPANY.address.line2}<br />
                      {COMPANY.address.city}
                    </p>
                    <a
                      href="https://maps.google.com/?q=Rajprabha+Landmark+Industrial+Estate+Bhoidapada+Vasai+East+401208"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-map-link"
                    >
                      Open in Google Maps <ExternalLink size={13} />
                    </a>
                  </div>
                </div>

                <div className="contact-qr-box">
                  <img
                    src="/assets/brand/whatsapp-qr.png"
                    alt="WhatsApp Contact QR Code"
                  />
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--color-text)' }}>
                      Instant WhatsApp Desk
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.82rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                      Scan to share bottle photos, videos, or line layout drawings directly with our engineers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Accessible Quotation Form */}
            <div className="contact-form-card">
              <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>Send an Inquiry</div>
              <h2 className="contact-form-title">Get a Tailored Quotation</h2>
              <p className="contact-form-sub">
                Tell us about your container dimensions, target speed, or turnkey requirement and we’ll prepare a direct response.
              </p>

              {submitted ? (
                <div className="contact-success-state">
                  <CheckCircle2 size={54} color="#16a34a" style={{ margin: '0 auto 0.85rem' }} />
                  <h3>Inquiry Prepared</h3>
                  <p>
                    Thank you, <strong>{form.name}</strong>. Send your details straight to our team via WhatsApp for immediate follow-up.
                  </p>
                  <div style={{ display: 'flex', gap: '0.7rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a
                      href={`https://wa.me/918380096690?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{ background: '#16a34a', color: '#fff' }}
                    >
                      <MessageCircle size={17} /> Send via WhatsApp
                    </a>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    style={{ marginTop: '1rem' }}
                    onClick={() => setSubmitted(false)}
                  >
                    Edit Inquiry
                  </button>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  onInvalidCapture={handleInvalidCapture}
                  className="contact-form-modern"
                >
                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="c-name">Full Name *</label>
                      <input
                        id="c-name"
                        name="name"
                        required
                        autoComplete="name"
                        aria-invalid="false"
                        data-error="c-name-error"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          syncAria(e.target);
                        }}
                        onBlur={(e) => syncAria(e.target)}
                        placeholder="Your full name"
                      />
                      <span id="c-name-error" className="field-error-msg">
                        <AlertCircle size={13} aria-hidden="true" /> Please enter your full name.
                      </span>
                    </div>

                    <div className="form-field">
                      <label htmlFor="c-company">Company *</label>
                      <input
                        id="c-company"
                        name="company"
                        required
                        autoComplete="organization"
                        aria-invalid="false"
                        data-error="c-company-error"
                        value={form.company}
                        onChange={(e) => {
                          setForm({ ...form, company: e.target.value });
                          syncAria(e.target);
                        }}
                        onBlur={(e) => syncAria(e.target)}
                        placeholder="Company name"
                      />
                      <span id="c-company-error" className="field-error-msg">
                        <AlertCircle size={13} aria-hidden="true" /> Please enter your company name.
                      </span>
                    </div>

                    <div className="form-field">
                      <label htmlFor="c-email">Email Address *</label>
                      <span id="c-email-hint" className="field-hint">Format: you@company.com</span>
                      <input
                        id="c-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        aria-invalid="false"
                        aria-describedby="c-email-hint"
                        data-error="c-email-error"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          syncAria(e.target);
                        }}
                        onBlur={(e) => syncAria(e.target)}
                        placeholder="you@company.com"
                      />
                      <span id="c-email-error" className="field-error-msg">
                        <AlertCircle size={13} aria-hidden="true" /> Enter an email address like you@company.com.
                      </span>
                    </div>

                    <div className="form-field">
                      <label htmlFor="c-phone">Phone / WhatsApp *</label>
                      <span id="c-phone-hint" className="field-hint">Include country code if outside India</span>
                      <input
                        id="c-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        aria-invalid="false"
                        aria-describedby="c-phone-hint"
                        data-error="c-phone-error"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          syncAria(e.target);
                        }}
                        onBlur={(e) => syncAria(e.target)}
                        placeholder="+91 XXXXX XXXXX"
                      />
                      <span id="c-phone-error" className="field-error-msg">
                        <AlertCircle size={13} aria-hidden="true" /> Please enter a valid phone or WhatsApp number.
                      </span>
                    </div>

                    <div className="form-field full">
                      <label htmlFor="c-machine">Solution / Machine of Interest</label>
                      <select
                        id="c-machine"
                        name="machine"
                        value={form.machine}
                        onChange={(e) => setForm({ ...form, machine: e.target.value })}
                      >
                        <option value="General Inquiry">General Packaging Inquiry</option>
                        <optgroup label="New & Line Integration Divisions">
                          <option value="Filling Solution">Filling Solution — Custom Proposal</option>
                          <option value="Capping Solution">Capping Solution — Custom Proposal</option>
                          <option value="Turnkey Solution">Turnkey Solution — Complete Line</option>
                        </optgroup>
                        <optgroup label="Core Engineered Machines">
                          {MACHINES.map((m) => (
                            <option key={m.id} value={m.model}>
                              {m.model} — {m.categoryLabel}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Handling & Support">
                          <option value="Conveyor Solutions">Conveyor Solutions</option>
                          <option value="Factory Demo / Trial">Schedule a Factory Demo / Trial</option>
                          <option value="After-Sales / Spare Parts">After-Sales / Retrofits / Spares</option>
                        </optgroup>
                      </select>
                    </div>

                    <div className="form-field full">
                      <label htmlFor="c-msg">Project Details *</label>
                      <span id="c-msg-hint" className="field-hint">
                        Share container shape/size, target speed (BPM/PPM/TPM), and plant city.
                      </span>
                      <textarea
                        id="c-msg"
                        name="message"
                        rows={4}
                        required
                        aria-invalid="false"
                        aria-describedby="c-msg-hint"
                        data-error="c-msg-error"
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          syncAria(e.target);
                        }}
                        onBlur={(e) => syncAria(e.target)}
                        placeholder="Describe your packaging line requirements..."
                      />
                      <span id="c-msg-error" className="field-error-msg">
                        <AlertCircle size={13} aria-hidden="true" /> Please share a brief summary of your project.
                      </span>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ marginTop: '1.35rem', width: '100%', paddingBlock: '0.9rem' }}>
                    <Send size={16} /> Prepare Inquiry &amp; Send
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="contact-map-frame">
            <iframe
              title="Usha Machine Tools Factory Location Map"
              src={COMPANY.address.mapEmbedUrl}
              width="100%"
              height="380"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
