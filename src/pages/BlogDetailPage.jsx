import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  List,
  Mail,
  Phone,
  User
} from 'lucide-react';
import { COMPANY } from '../data/companyData';
import {
  DEFAULT_POSTS,
  fetchPostById,
  fetchPublishedPosts,
  formatBlogMonth,
  slugify
} from '../data/blogStore';
import VideoFacade from '../components/VideoFacade';
import SeoHead from '../components/SeoHead';

const MODEL_LINKS = {
  'UNS-750': '/machine/uns-750',
  'UNS-1200': '/machine/uns-1200',
  'UNS-1500': '/machine/uns-1500',
  'UNJ-300': '/machine/unj-300',
  'FZ-240-1': '/machine/fz-240-1',
  'FZ-330-1': '/machine/fz-330-1',
  'SBM-2': '/machine/sbm-2',
  'SBM-3': '/machine/sbm-3',
  'SBM-4': '/machine/sbm-4',
  'SBM-6': '/machine/sbm-6',
  'SOR-1': '/machine/sor-1',
  'SOR-2': '/machine/sor-2'
};

export const extractHeadings = (content = '') =>
  content
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.startsWith('## '))
    .map((l) => {
      const text = l.slice(3).trim();
      return { text, id: slugify(text) };
    });

const renderBoldPrefix = (text) => {
  const idx = text.indexOf(':');
  if (idx > 0 && idx < 42) {
    return (
      <>
        <strong>{text.slice(0, idx + 1)}</strong>
        {text.slice(idx + 1)}
      </>
    );
  }
  return text;
};

export function BlogContentRenderer({ content = '' }) {
  const blocks = useMemo(() => {
    const lines = content.split(/\r?\n/);
    const out = [];
    let listBuf = [];
    let tableBuf = [];

    const flushList = () => {
      if (listBuf.length > 0) {
        out.push({ type: 'ul', items: [...listBuf] });
        listBuf = [];
      }
    };

    const flushTable = () => {
      if (tableBuf.length > 0) {
        const rows = tableBuf
          .filter((r) => !/^\|?\s*[-:]+\s*\|/.test(r))
          .map((r) =>
            r
              .replace(/^\|/, '')
              .replace(/\|$/, '')
              .split('|')
              .map((c) => c.trim())
          )
          .filter((cells) => cells.length >= 2);
        if (rows.length >= 2) {
          out.push({ type: 'table', head: rows[0], body: rows.slice(1) });
        }
        tableBuf = [];
      }
    };

    for (const raw of lines) {
      const line = raw.trim();
      if (!line) {
        flushList();
        flushTable();
        continue;
      }
      if (line.startsWith('|') && line.endsWith('|')) {
        flushList();
        tableBuf.push(line);
      } else if (line.startsWith('### ')) {
        flushList();
        flushTable();
        out.push({ type: 'h3', text: line.slice(4) });
      } else if (line.startsWith('## ')) {
        flushList();
        flushTable();
        const text = line.slice(3).trim();
        out.push({ type: 'h2', text, id: slugify(text) });
      } else if (line.startsWith('- ') || line.startsWith('* ')) {
        flushTable();
        listBuf.push(line.slice(2));
      } else {
        flushList();
        flushTable();
        out.push({ type: 'p', text: line });
      }
    }
    flushList();
    flushTable();
    return out;
  }, [content]);

  return (
    <div className="guide-prose">
      {blocks.map((b, i) => {
        if (b.type === 'h2') {
          return (
            <h2 key={i} id={b.id}>
              {b.text}
            </h2>
          );
        }
        if (b.type === 'h3') return <h3 key={i}>{b.text}</h3>;
        if (b.type === 'ul') {
          return (
            <ul key={i} className="guide-check-list">
              {b.items.map((item, j) => (
                <li key={j}>
                  <CheckCircle2 size={15} className="guide-check-icon" aria-hidden="true" />
                  <span>{renderBoldPrefix(item)}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (b.type === 'table') {
          return (
            <div key={i} className="guide-table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    {b.head.map((h, hi) => (
                      <th key={hi}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.body.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => {
                        const modelHref = MODEL_LINKS[cell];
                        return (
                          <td key={ci}>
                            {modelHref ? (
                              <Link to={modelHref} className="guide-model-link">
                                {cell}
                              </Link>
                            ) : (
                              cell
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return <p key={i}>{b.text}</p>;
      })}
    </div>
  );
}

export default function BlogDetailPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(() => DEFAULT_POSTS.find((p) => p.id === postId) || null);
  const [loading, setLoading] = useState(true);
  const [related, setRelated] = useState(() =>
    DEFAULT_POSTS.filter((p) => p.id !== postId).slice(0, 3)
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([fetchPostById(postId), fetchPublishedPosts()]).then(([p, list]) => {
      if (!active) return;
      setPost(p);
      setRelated(list.posts.filter((x) => x.id !== postId).slice(0, 3));
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [postId]);

  const headings = useMemo(() => extractHeadings(post?.content || ''), [post?.content]);

  const scrollToHeading = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!post && !loading) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 className="section-title">Article Not Found</h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
            This blog post may have been removed or renamed.
          </p>
          <Link to="/blog" className="btn btn-outline">
            <ArrowLeft size={15} /> Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  if (!post) return null;

  return (
    <>
      <SeoHead
        title={`${post.title} | Usha Machine Tools`}
        description={post.excerpt}
        path={`/blog/${post.id}`}
        image={post.coverImage}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          author: { '@type': 'Organization', name: post.author || 'Usha Machine Tools' },
          publisher: { '@type': 'Organization', name: 'Usha Machine Tools' }
        }}
      />
      <section className="guide-page">
      <div className="container">
        {/* Clean Editorial Guide Header */}
        <header className="guide-head">
          <div className="guide-pills">
            <span className="blog-inline-pill">{post.category}</span>
            {post.status === 'draft' && <span className="blog-draft-badge">Draft Preview</span>}
          </div>

          <h1 className="guide-title">{post.title}</h1>
          <p className="guide-lead">{post.excerpt}</p>

          <div className="guide-meta">
            <span><User size={13} aria-hidden="true" /> {post.author}</span>
            <span><Calendar size={13} aria-hidden="true" /> {formatBlogMonth(post.date)}</span>
            <span><Clock size={13} aria-hidden="true" /> {post.readTime}</span>
          </div>
        </header>

        {/* 2-Column Editorial Guide Layout: Sticky TOC + White Article Card */}
        <div className={`guide-layout${headings.length === 0 && !post.relatedMachine ? ' no-sidebar' : ''}`}>
          {(headings.length > 0 || post.relatedMachine) && (
            <aside className="guide-sidebar" aria-label="Guide navigation">
              <div className="guide-toc-card">
                {headings.length > 0 && (
                  <>
                    <div className="guide-toc-head">
                      <List size={14} aria-hidden="true" />
                      <span>In This Guide</span>
                    </div>
                    <ul className="guide-toc-list">
                      {headings.map((h) => (
                        <li key={h.id}>
                          <button
                            type="button"
                            className="guide-toc-btn"
                            onClick={() => scrollToHeading(h.id)}
                          >
                            {h.text}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {post.relatedMachine && (
                  <div className="guide-ref-box">
                    <span className="guide-ref-label mono">Referenced Machine</span>
                    <Link to={post.relatedMachine.to} className="guide-ref-btn">
                      <span>{post.relatedMachine.label}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </aside>
          )}

          <article className="guide-article-card">
            {post.videoSrc || post.youtubeId ? (
              <div className="guide-video-wrap">
                <VideoFacade
                  localSrc={post.videoSrc || undefined}
                  youtubeId={post.youtubeId || undefined}
                  poster={post.coverImage}
                  title={post.title}
                />
              </div>
            ) : (
              <div className="guide-cover-box">
                <img src={post.coverImage} alt={post.title} />
              </div>
            )}

            <BlogContentRenderer content={post.content} />

            {/* Compact Dark Contact CTA Card */}
            <div className="guide-cta-card">
              <h3>Send Your Samples for Line Trials</h3>
              <p>Our engineers verify orientation, output speed, and layout before building your machine.</p>
              <Link to="/contact" className="btn btn-primary btn-sm">
                Contact Usha Machine Tools <ArrowRight size={14} />
              </Link>
              <div className="guide-cta-contacts">
                <a href="tel:+919930931031"><Phone size={13} /> +91 9930 931031</a>
                <a href={`mailto:${COMPANY.salesEmail}`}><Mail size={13} /> {COMPANY.salesEmail}</a>
                <a href={COMPANY.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp: +91 83800 96690</a>
              </div>
            </div>
          </article>
        </div>

        {/* More Articles Row */}
        {related.length > 0 && (
          <div className="guide-more">
            <div className="about-sec-head" style={{ marginBottom: '1.2rem' }}>
              <div className="eyebrow">Keep Reading</div>
              <h2 className="about-sec-title" style={{ fontSize: '1.45rem' }}>More From Our Blog</h2>
            </div>
            <div className="blog-ed-grid">
              {related.map((r) => (
                <article key={r.id} className="blog-ed-card">
                  <Link to={`/blog/${r.id}`} className="blog-ed-media">
                    <img src={r.coverImage} alt={r.title} loading="lazy" />
                  </Link>
                  <div className="blog-ed-body">
                    <div className="blog-ed-meta">
                      <span className="blog-ed-cat">{r.category}</span>
                      <span className="blog-ed-dot">·</span>
                      <span className="blog-ed-time">{r.readTime}</span>
                    </div>
                    <h3 className="blog-ed-title">
                      <Link to={`/blog/${r.id}`}>{r.title}</Link>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
    </>
  );
}
