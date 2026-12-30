import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Eye,
  Image as ImageIcon,
  Lock,
  LogOut,
  PenSquare,
  Plus,
  Save,
  Trash2,
  Upload,
  Video
} from 'lucide-react';
import {
  BLOG_CATEGORIES,
  IMAGE_PRESETS,
  MACHINE_REF_PRESETS,
  VIDEO_PRESETS,
  apiCreatePost,
  apiDeletePost,
  apiTogglePostStatus,
  apiUpdatePost,
  checkApiHealth,
  checkOwnerSession,
  estimateReadTime,
  fetchAdminPosts,
  formatBlogDate,
  loginOwner,
  logoutOwner
} from '../data/blogStore';
import { BlogContentRenderer } from './BlogDetailPage';
import SeoHead from '../components/SeoHead';

const makeEmptyDraft = () => ({
  id: '',
  title: '',
  category: BLOG_CATEGORIES[0],
  author: 'UMT Engineering Team',
  date: new Date().toISOString().slice(0, 10),
  readTime: '',
  status: 'published',
  coverImage: IMAGE_PRESETS[0].src,
  videoSrc: '',
  youtubeId: '',
  relatedMachine: null,
  excerpt: '',
  content: ''
});

export default function BlogAdminPage() {
  const [authLoading, setAuthLoading] = useState(true);
  const [admin, setAdmin] = useState(null);
  const [health, setHealth] = useState({ ok: false, database: 'checking' });

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginErr, setLoginErr] = useState('');

  // Admin CRUD state
  const [posts, setPosts] = useState([]);
  const [filterTab, setFilterTab] = useState('all');
  const [draft, setDraft] = useState(makeEmptyDraft);
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const imgInputRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__umtBlogToastTimer);
    window.__umtBlogToastTimer = window.setTimeout(() => setToast(''), 3200);
  };

  useEffect(() => {
    let active = true;
    (async () => {
      const h = await checkApiHealth();
      if (!active) return;
      setHealth(h);
      if (h.ok) {
        const currentAdmin = await checkOwnerSession();
        if (!active) return;
        setAdmin(currentAdmin);
        if (currentAdmin) {
          try {
            const list = await fetchAdminPosts();
            if (active) setPosts(list);
          } catch {}
        }
      }
      setAuthLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginErr('');
    setLoginBusy(true);
    try {
      const owner = await loginOwner(email, password);
      setAdmin(owner);
      setPassword('');
      const list = await fetchAdminPosts();
      setPosts(list);
      showToast(`Welcome, ${owner.name}`);
    } catch (err) {
      setLoginErr(err.message || 'Login failed.');
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    await logoutOwner();
    setAdmin(null);
    setPosts([]);
    setDraft(makeEmptyDraft());
    showToast('Signed out');
  };

  const counts = useMemo(
    () => ({
      all: posts.length,
      published: posts.filter((p) => p.status === 'published').length,
      draft: posts.filter((p) => p.status === 'draft').length
    }),
    [posts]
  );

  const visiblePosts = useMemo(() => {
    const sorted = [...posts].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    if (filterTab === 'published') return sorted.filter((p) => p.status === 'published');
    if (filterTab === 'draft') return sorted.filter((p) => p.status === 'draft');
    return sorted;
  }, [posts, filterTab]);

  const handleNew = () => {
    setDraft(makeEmptyDraft());
    setPreviewMode(false);
    setErrorMsg('');
  };

  const handleSelectPost = (p) => {
    setDraft({
      ...p,
      videoSrc: p.videoSrc || '',
      youtubeId: p.youtubeId || '',
      relatedMachine: p.relatedMachine || null
    });
    setPreviewMode(false);
    setErrorMsg('');
  };

  const handleChange = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleMachineRefChange = (toVal) => {
    if (!toVal) {
      handleChange('relatedMachine', null);
      return;
    }
    const found = MACHINE_REF_PRESETS.find((m) => m.to === toVal);
    if (found) handleChange('relatedMachine', { label: found.label, to: found.to });
  };

  const insertSnippet = (snippet) => {
    setDraft((prev) => ({
      ...prev,
      content: prev.content ? `${prev.content.trimEnd()}\n\n${snippet}` : snippet
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setErrorMsg('Please choose an image smaller than 3 MB.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleChange('coverImage', reader.result);
        showToast('Cover image uploaded');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!draft.title.trim()) {
      setErrorMsg('Please enter a blog title.');
      return;
    }
    if (!draft.content.trim()) {
      setErrorMsg('Please write article content before saving.');
      return;
    }

    setSaving(true);
    setErrorMsg('');
    try {
      const payload = {
        ...draft,
        videoSrc: draft.videoSrc?.trim() || null,
        youtubeId: draft.youtubeId?.trim() || null
      };
      const saved = draft.id
        ? await apiUpdatePost(draft.id, payload)
        : await apiCreatePost(payload);
      const list = await fetchAdminPosts();
      setPosts(list);
      setDraft({
        ...saved,
        videoSrc: saved.videoSrc || '',
        youtubeId: saved.youtubeId || ''
      });
      showToast(draft.id ? 'Post updated in MySQL' : 'New post saved to MySQL');
    } catch (err) {
      setErrorMsg(err.message || 'Could not save post.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p) => {
    if (!window.confirm(`Delete "${p.title}" permanently from MySQL?`)) return;
    try {
      await apiDeletePost(p.id);
      const list = await fetchAdminPosts();
      setPosts(list);
      if (draft.id === p.id) handleNew();
      showToast('Post deleted from MySQL');
    } catch (err) {
      setErrorMsg(err.message || 'Delete failed.');
    }
  };

  const handleToggleStatus = async (p) => {
    const nextStatus = p.status === 'published' ? 'draft' : 'published';
    try {
      const updated = await apiTogglePostStatus(p.id, nextStatus);
      const list = await fetchAdminPosts();
      setPosts(list);
      if (draft.id === p.id) {
        setDraft({
          ...updated,
          videoSrc: updated.videoSrc || '',
          youtubeId: updated.youtubeId || ''
        });
      }
      showToast(`Status changed to ${nextStatus}`);
    } catch (err) {
      setErrorMsg(err.message || 'Status update failed.');
    }
  };

  // Loading state
  if (authLoading) {
    return (
      <>
        <SeoHead title="Admin | Usha Machine Tools" description="Private admin portal." path="/admin" robots="noindex, nofollow" />
        <section className="section" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center' }}>
          <p style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Checking owner session...</p>
        </section>
      </>
    );
  }

  // Private Owner Login Screen
  if (!admin) {
    return (
      <>
        <SeoHead title="Admin Login | Usha Machine Tools" description="Private admin login." path="/admin" robots="noindex, nofollow" />
        <section className="owner-login-page">
        <div className="owner-login-card">
          <div className="owner-login-head">
            <div className="owner-login-icon" aria-hidden="true">
              <Lock size={22} />
            </div>
            <span
              className={`owner-db-dot${health.ok ? ' is-ok' : ' is-err'}`}
              role="status"
              aria-label={health.ok ? 'Connected' : 'Disconnected'}
              title={health.ok ? 'Connected' : 'Disconnected'}
            />
          </div>
          <h1 className="owner-login-title">Owner Admin Login</h1>
          <p className="owner-login-sub">
            Private portal for managing Usha Machine Tools blog articles in MySQL.
          </p>

          {loginErr && (
            <div className="owner-login-error" role="alert">
              {loginErr}
            </div>
          )}

          <form onSubmit={handleLogin} className="owner-login-form">
            <div className="form-field">
              <label htmlFor="owner-email">Owner Email</label>
              <input
                id="owner-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Admin"
                autoComplete="username"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="owner-pass">Password</label>
              <input
                id="owner-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter private password"
                autoComplete="current-password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
              disabled={loginBusy || !health.ok}
            >
              {loginBusy ? 'Signing In...' : 'Sign In to Owner Panel'}
            </button>
          </form>

          {!health.ok && (
            <div className="owner-setup-hint">
              <strong>First-time MySQL setup:</strong>
              <ol>
                <li>Open <code>server/.env.example</code>, copy to <code>server/.env</code></li>
                <li>Set your local MySQL <code>DB_PASSWORD</code> &amp; private <code>OWNER_PASSWORD</code></li>
                <li>Run <code>npm.cmd run seed</code> then <code>npm.cmd start</code> in <code>server/</code></li>
              </ol>
            </div>
          )}
        </div>
      </section>
      </>
    );
  }

  return (
    <>
      <SeoHead title="Admin Studio | Usha Machine Tools" description="Private blog manager." path="/admin" robots="noindex, nofollow" />
      {toast && (
        <div className="admin-toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} /> {toast}
        </div>
      )}

      <section className="sol-hero admin-hero">
        <div className="container">
          <div className="sol-hero-row">
            <div>
              <div className="pillars-eyebrow" style={{ marginBottom: '0.55rem' }}>
                <span className="about-est-dot" aria-hidden="true" />
                Owner Blog Studio (MySQL)
              </div>
              <h1 className="sol-title">
                Manage <span>Blogs</span>
              </h1>
              <p className="sol-lead">
                Signed in as <strong>{admin.email}</strong>. Changes save directly to your MySQL database.
              </p>
            </div>

            <div className="sol-hero-actions">
              <button type="button" className="btn btn-primary btn-sm" onClick={handleNew}>
                <Plus size={16} /> New Post
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
                <LogOut size={15} /> Sign Out
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface" style={{ paddingBlock: '1.75rem 3.5rem' }}>
        <div className="container">
          <div className="admin-workspace">
            {/* Left Sidebar: Existing Posts */}
            <aside className="admin-sidebar" aria-label="Blog posts list">
              <div className="admin-filter-tabs" role="tablist">
                {[
                  ['all', `All (${counts.all})`],
                  ['published', `Live (${counts.published})`],
                  ['draft', `Draft (${counts.draft})`]
                ].map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={filterTab === key}
                    className={`admin-tab${filterTab === key ? ' active' : ''}`}
                    onClick={() => setFilterTab(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="admin-post-list">
                {visiblePosts.length === 0 ? (
                  <div style={{ padding: '1.5rem 1rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    No posts in this tab.
                  </div>
                ) : (
                  visiblePosts.map((p) => (
                    <div key={p.id} className={`admin-post-item${draft.id === p.id ? ' active' : ''}`}>
                      <button
                        type="button"
                        className="admin-post-select"
                        onClick={() => handleSelectPost(p)}
                      >
                        <img src={p.coverImage} alt="" />
                        <div className="admin-post-info">
                          <div className="admin-post-title">{p.title}</div>
                          <div className="admin-post-meta">
                            <span className={`admin-status ${p.status}`}>{p.status}</span>
                            <span>{formatBlogDate(p.date)}</span>
                          </div>
                        </div>
                      </button>

                      <div className="admin-post-actions">
                        <button
                          type="button"
                          className="admin-icon-btn"
                          onClick={() => handleToggleStatus(p)}
                        >
                          {p.status === 'published' ? 'Set Draft' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          className="admin-icon-btn"
                          onClick={() => handleSelectPost(p)}
                          aria-label={`Edit ${p.title}`}
                        >
                          <PenSquare size={12} /> Edit
                        </button>
                        <Link to={`/blog/${p.id}`} className="admin-icon-btn" aria-label={`View ${p.title}`}>
                          <Eye size={12} />
                        </Link>
                        <button
                          type="button"
                          className="admin-icon-btn danger"
                          onClick={() => handleDelete(p)}
                          aria-label={`Delete ${p.title}`}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </aside>

            {/* Right Editor / Live Preview */}
            <div className="admin-editor-card">
              <div className="admin-editor-topbar">
                <div>
                  <strong style={{ fontSize: '0.95rem' }}>
                    {draft.id ? 'Editing Existing Post' : 'Create New Post'}
                  </strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    {draft.id ? `Slug: /blog/${draft.id}` : 'Saved directly to MySQL blog_posts table'}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setPreviewMode((v) => !v)}
                  >
                    {previewMode ? <><PenSquare size={14} /> Edit</> : <><Eye size={14} /> Preview</>}
                  </button>
                  {draft.id && (
                    <button
                      type="button"
                      className="admin-icon-btn danger"
                      style={{ padding: '0.45rem 0.85rem', borderRadius: 8 }}
                      onClick={() => handleDelete(draft)}
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  )}
                </div>
              </div>

              {previewMode ? (
                <div className="admin-preview-body">
                  <div className="blog-detail-pills" style={{ marginBottom: '0.65rem' }}>
                    <span className="blog-inline-pill">{draft.category}</span>
                    {draft.status === 'draft' && <span className="blog-draft-badge">Draft</span>}
                  </div>
                  <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.85rem', lineHeight: 1.15 }}>
                    {draft.title || 'Untitled Article'}
                  </h2>
                  <p style={{ margin: '0 0 1rem', color: 'var(--color-text-muted)' }}>
                    {draft.excerpt || 'Short excerpt preview.'}
                  </p>
                  <BlogContentRenderer content={draft.content || 'Write content to preview.'} />
                </div>
              ) : (
                <form className="admin-form-body" onSubmit={handleSave} noValidate>
                  {errorMsg && (
                    <div className="owner-login-error" role="alert" style={{ marginBottom: '1rem' }}>
                      {errorMsg}
                    </div>
                  )}

                  <div className="form-grid">
                    <div className="form-field full">
                      <label htmlFor="blog-title">Title *</label>
                      <input
                        id="blog-title"
                        type="text"
                        value={draft.title}
                        onChange={(e) => handleChange('title', e.target.value)}
                        placeholder="Short clear guide title"
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="blog-cat">Category</label>
                      <select
                        id="blog-cat"
                        value={draft.category}
                        onChange={(e) => handleChange('category', e.target.value)}
                      >
                        {BLOG_CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="blog-status">Status</label>
                      <select
                        id="blog-status"
                        value={draft.status}
                        onChange={(e) => handleChange('status', e.target.value)}
                      >
                        <option value="published">Published (Live)</option>
                        <option value="draft">Draft (Hidden)</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="blog-author">Author</label>
                      <input
                        id="blog-author"
                        type="text"
                        value={draft.author}
                        onChange={(e) => handleChange('author', e.target.value)}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="blog-date">Publish Date</label>
                      <input
                        id="blog-date"
                        type="date"
                        value={draft.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="blog-video" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Video size={13} /> Local Machine Video (MP4)
                      </label>
                      <select
                        id="blog-video"
                        value={draft.videoSrc || ''}
                        onChange={(e) => handleChange('videoSrc', e.target.value)}
                      >
                        {VIDEO_PRESETS.map((v) => (
                          <option key={v.label} value={v.value}>{v.label}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="blog-yt">YouTube Video ID (Optional)</label>
                      <input
                        id="blog-yt"
                        type="text"
                        value={draft.youtubeId || ''}
                        onChange={(e) => handleChange('youtubeId', e.target.value)}
                        placeholder="e.g., QBIxYt_8vhE (UNS-1200)"
                      />
                    </div>

                    <div className="form-field full">
                      <label htmlFor="blog-ref">Referenced Machine Link</label>
                      <select
                        id="blog-ref"
                        value={draft.relatedMachine?.to || ''}
                        onChange={(e) => handleMachineRefChange(e.target.value)}
                      >
                        {MACHINE_REF_PRESETS.map((m) => (
                          <option key={m.label} value={m.to}>{m.label}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field full">
                      <label htmlFor="blog-excerpt">Short Excerpt</label>
                      <textarea
                        id="blog-excerpt"
                        rows={2}
                        value={draft.excerpt}
                        onChange={(e) => handleChange('excerpt', e.target.value)}
                        placeholder="1 short sentence shown on the blog card..."
                      />
                    </div>

                    <div className="form-field full">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                        <label htmlFor="blog-cover" style={{ margin: 0 }}>Cover Image (Poster / Card Thumbnail)</label>
                        <button type="button" className="admin-mini-btn" onClick={() => imgInputRef.current?.click()}>
                          <Upload size={12} /> Upload Photo
                        </button>
                        <input ref={imgInputRef} type="file" accept="image/*" hidden onChange={handleImageUpload} />
                      </div>
                      <input
                        id="blog-cover"
                        type="text"
                        value={draft.coverImage}
                        onChange={(e) => handleChange('coverImage', e.target.value)}
                      />
                      <div style={{ marginTop: '0.65rem' }}>
                        <span className="admin-sub-label">
                          <ImageIcon size={13} /> Quick UMT Factory Presets
                        </span>
                        <div className="admin-img-presets">
                          {IMAGE_PRESETS.map((preset) => (
                            <button
                              key={preset.src}
                              type="button"
                              className={`admin-preset-btn${draft.coverImage === preset.src ? ' active' : ''}`}
                              onClick={() => handleChange('coverImage', preset.src)}
                              title={preset.label}
                            >
                              <img src={preset.src} alt={preset.label} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="form-field full">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                        <label htmlFor="blog-content" style={{ margin: 0 }}>
                          Article Content * <span style={{ fontWeight: 500, color: 'var(--color-text-muted)' }}>({estimateReadTime(draft.content)})</span>
                        </label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                          <button type="button" className="admin-mini-btn" onClick={() => insertSnippet('## Section Heading')}>+ H2</button>
                          <button type="button" className="admin-mini-btn" onClick={() => insertSnippet('### Subheading')}>+ H3</button>
                          <button type="button" className="admin-mini-btn" onClick={() => insertSnippet('- Bold Point: description')}>+ Bullet</button>
                          <button type="button" className="admin-mini-btn" onClick={() => insertSnippet('| Requirement | Suitable Option |\n| Example | UNS-1200 |')}>+ Table</button>
                        </div>
                      </div>
                      <textarea
                        id="blog-content"
                        rows={11}
                        value={draft.content}
                        onChange={(e) => handleChange('content', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginTop: '1.25rem', paddingTop: '1.1rem', borderTop: '1px solid var(--color-border)' }}>
                    <button type="button" className="btn btn-outline btn-sm" onClick={handleNew}>
                      Clear / New Post
                    </button>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                      {draft.id && (
                        <Link to={`/blog/${draft.id}`} className="btn btn-outline btn-sm">
                          <Eye size={15} /> View Live Guide
                        </Link>
                      )}
                      <button type="submit" className="btn btn-primary" disabled={saving}>
                        <Save size={16} /> {saving ? 'Saving...' : draft.id ? 'Update Post' : 'Publish / Save'}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
