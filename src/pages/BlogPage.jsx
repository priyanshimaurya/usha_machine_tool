import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import {
  BLOG_CATEGORIES,
  DEFAULT_POSTS,
  fetchPublishedPosts,
  formatBlogMonth
} from '../data/blogStore';
import ScrollReveal from '../components/ScrollReveal';
import SeoHead from '../components/SeoHead';

export default function BlogPage() {
  const [posts, setPosts] = useState(DEFAULT_POSTS);
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('All');

  useEffect(() => {
    let active = true;
    fetchPublishedPosts().then(({ posts: next }) => {
      if (active) setPosts(next);
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const present = Array.from(new Set(posts.map((p) => p.category)));
    return [
      'All',
      ...BLOG_CATEGORIES.filter((c) => present.includes(c)),
      ...present.filter((c) => !BLOG_CATEGORIES.includes(c))
    ];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const catOk = activeCat === 'All' || p.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q)
      );
    });
  }, [posts, query, activeCat]);

  const featured = filtered[0] || null;
  const rest = filtered.slice(1);

  return (
    <>
      <SeoHead
        title="Packaging Automation Blog & Guides | Usha Machine Tools"
        description="Technical guides covering linear bottle unscramblers, sachet string folding, soap billeting, vision orientation systems, and conveyor line integration."
        path="/blog"
      />
      <section className="sol-hero">
        <div className="container">
          <div className="sol-hero-row">
            <div>
              <div className="pillars-eyebrow" style={{ marginBottom: '0.6rem' }}>
                <span className="about-est-dot" aria-hidden="true" />
                Insights &amp; Guides
              </div>
              <h1 className="sol-title">
                Packaging <span>Blog</span>
              </h1>
              <p className="sol-lead">
                Practical automation guides, machine insights, and line-engineering updates from Usha Machine Tools &amp; FAGU Packaging.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section blog-editorial-section">
        <div className="container">
          <div className="blog-toolbar">
            <div className="sol-filter-bar" role="tablist" aria-label="Filter blog categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCat === cat}
                  className={`sol-filter-pill${activeCat === cat ? ' active' : ''}`}
                  onClick={() => setActiveCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <label className="blog-search-box" aria-label="Search blog articles">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
              />
            </label>
          </div>

          {!featured ? (
            <div className="blog-empty">
              <h2>No articles found</h2>
              <p>Try another search keyword or switch category filter.</p>
            </div>
          ) : (
            <>
              {/* Featured Top Editorial Article Card */}
              <ScrollReveal>
                <article className="blog-feat-card">
                  <Link to={`/blog/${featured.id}`} className="blog-feat-media">
                    {featured.videoSrc ? (
                      <video
                        src={featured.videoSrc}
                        poster={featured.coverImage}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-label={featured.title}
                      />
                    ) : (
                      <img src={featured.coverImage} alt={featured.title} />
                    )}
                  </Link>
                  <div className="blog-feat-body">
                    <div className="blog-feat-meta">
                      <span className="blog-inline-pill">{featured.category}</span>
                      <span className="blog-inline-date">
                        {formatBlogMonth(featured.date)} &nbsp;·&nbsp; {featured.readTime}
                      </span>
                    </div>
                    <h2 className="blog-feat-title">
                      <Link to={`/blog/${featured.id}`}>{featured.title}</Link>
                    </h2>
                    <p className="blog-feat-excerpt">{featured.excerpt}</p>
                    <Link to={`/blog/${featured.id}`} className="blog-read-link">
                      Read Complete Guide <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>

              {/* 3-Column Guide Grid */}
              {rest.length > 0 && (
                <div className="blog-ed-grid">
                  {rest.map((post, idx) => (
                    <ScrollReveal key={post.id} delay={(idx % 3) * 55}>
                      <article className="blog-ed-card">
                        <Link to={`/blog/${post.id}`} className="blog-ed-media">
                          <img src={post.coverImage} alt={post.title} loading="lazy" />
                        </Link>
                        <div className="blog-ed-body">
                          <div className="blog-ed-meta">
                            <span className="blog-ed-cat">{post.category}</span>
                            <span className="blog-ed-dot">·</span>
                            <span className="blog-ed-time">{post.readTime}</span>
                          </div>
                          <h3 className="blog-ed-title">
                            <Link to={`/blog/${post.id}`}>{post.title}</Link>
                          </h3>
                          <p className="blog-ed-excerpt">{post.excerpt}</p>
                          <Link to={`/blog/${post.id}`} className="blog-read-link">
                            Read Guide <ArrowRight size={14} />
                          </Link>
                        </div>
                      </article>
                    </ScrollReveal>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
