import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown, Mail, Phone } from 'lucide-react';
import { COMPANY } from '../data/companyData';
import SeoHead, { buildFaqJsonLd } from '../components/SeoHead';

export default function SeoLandingPage({ page }) {
  if (!page) return null;

  const jsonLd = buildFaqJsonLd(page.faqs || []);

  return (
    <>
      <SeoHead
        title={page.title}
        description={page.description}
        path={page.path}
        image={page.image}
        jsonLd={jsonLd}
      />

      <section className="sol-hero seo-hero">
        <div className="container">
          <div className="seo-hero-grid">
            <div>
              <div className="pillars-eyebrow" style={{ marginBottom: '0.65rem' }}>
                <span className="about-est-dot" aria-hidden="true" />
                {page.eyebrow}
              </div>
              <h1 className="sol-title seo-h1">{page.h1}</h1>
              <div className="seo-intro">
                {page.intro.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
              <div className="seo-hero-actions">
                <Link to="/contact" className="btn btn-primary btn-sm">
                  Discuss Your Requirement <ArrowRight size={15} />
                </Link>
                <Link to="/solutions" className="btn btn-outline btn-sm">
                  View Packaging Solutions
                </Link>
              </div>
            </div>

            <div className="seo-hero-media">
              <img src={page.image} alt={page.h1} />
            </div>
          </div>
        </div>
      </section>

      <section className="section seo-body-section">
        <div className="container seo-content-wrap">
          {page.sections.map((sec, idx) => (
            <article key={idx} className="seo-block">
              <h2 className="seo-h2">{sec.heading}</h2>

              {sec.paragraphs?.map((para, pIdx) => (
                <p key={pIdx} className="seo-para">
                  {para}
                </p>
              ))}

              {sec.items && (
                <div className="seo-items-grid">
                  {sec.items.map((item, iIdx) => (
                    <div key={iIdx} className="seo-item-card">
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  ))}
                </div>
              )}

              {sec.bullets && (
                <ul className="seo-bullet-list">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}

          {page.faqs?.length > 0 && (
            <article className="seo-block seo-faq-block">
              <h2 className="seo-h2">Frequently Asked Questions</h2>
              <div className="seo-faq-list">
                {page.faqs.map((faq, fIdx) => (
                  <details key={fIdx} className="seo-faq-item" open={fIdx === 0}>
                    <summary>
                      <span>{faq.q}</span>
                      <ChevronDown size={18} className="seo-faq-chev" aria-hidden="true" />
                    </summary>
                    <p>{faq.a}</p>
                  </details>
                ))}
              </div>
            </article>
          )}

          {page.relatedLinks?.length > 0 && (
            <div className="seo-related">
              <div className="seo-related-label">Explore Related Pages</div>
              <div className="seo-related-pills">
                {page.relatedLinks.map((lnk) => (
                  <Link key={lnk.to} to={lnk.to} className="seo-related-pill">
                    {lnk.label} <ArrowRight size={13} />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="seo-cta-card">
            <div>
              <h2>Send Your Product Samples for Technical Review</h2>
              <p>
                Published speeds and dimensions are reference specifications. Confirm final machine suitability, current datasheet values, and line integration directly with our Vasai East engineering desk.
              </p>
              <div className="seo-cta-meta">
                <a href="tel:+918380096690">
                  <Phone size={14} /> +91 83800 96690
                </a>
                <a href={`mailto:${COMPANY.salesEmail}`}>
                  <Mail size={14} /> {COMPANY.salesEmail}
                </a>
              </div>
            </div>
            <Link to="/contact" className="btn btn-primary">
              Contact Usha Machine Tools <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
