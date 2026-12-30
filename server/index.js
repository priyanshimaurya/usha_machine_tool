import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { pool, mapRowToPost } from './db.js';
import {
  COOKIE_NAME,
  createSession,
  extractToken,
  getSessionAdmin,
  hashToken,
  requireOwner,
  verifyPassword
} from './auth.js';

const app = express();
app.set('trust proxy', 1);
const PORT = Number(process.env.PORT || 4000);
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use(
  cors({
    origin: CORS_ORIGIN.split(',').map((s) => s.trim()),
    credentials: true
  })
);
app.use(express.json({ limit: '5mb' }));

const slugify = (text = '') =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 90) || `post-${Date.now()}`;

const estimateReadTime = (content = '') => {
  const words = String(content).trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 180))} min read`;
};

const setSessionCookie = (res, rawToken, expiresAt) => {
  res.cookie(COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    expires: expiresAt,
    path: '/'
  });
};

// Health check
app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, database: 'connected' });
  } catch (err) {
    res.status(503).json({ ok: false, database: 'disconnected', error: err.message });
  }
});

// ======================== OWNER AUTH ========================
app.post('/api/auth/login', async (req, res) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const [rows] = await pool.execute(
      'SELECT id, name, email, password_hash FROM admins WHERE email = ? LIMIT 1',
      [email]
    );
    const admin = rows[0];
    if (!admin || !verifyPassword(password, admin.password_hash)) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const { rawToken, expiresAt } = await createSession(admin.id);
    setSessionCookie(res, rawToken, expiresAt);

    res.json({
      token: rawToken,
      admin: { id: admin.id, name: admin.name, email: admin.email }
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ error: 'Login failed. Check MySQL connection.' });
  }
});

app.get('/api/auth/me', async (req, res) => {
  try {
    const admin = await getSessionAdmin(req);
    if (!admin) return res.status(401).json({ authenticated: false });
    res.json({
      authenticated: true,
      admin: { id: admin.id, name: admin.name, email: admin.email }
    });
  } catch {
    res.status(500).json({ authenticated: false });
  }
});

app.post('/api/auth/logout', async (req, res) => {
  try {
    const rawToken = extractToken(req);
    if (rawToken) {
      await pool.execute('DELETE FROM sessions WHERE token_hash = ?', [hashToken(rawToken)]);
    }
    res.clearCookie(COOKIE_NAME, { path: '/' });
    res.json({ ok: true });
  } catch (err) {
    console.error('Logout error:', err.message);
    res.status(500).json({ error: 'Logout failed.' });
  }
});

// ======================== BLOG POSTS ========================
app.get('/api/posts', async (req, res) => {
  try {
    const wantDrafts = req.query.includeDrafts === '1';
    if (wantDrafts) {
      const admin = await getSessionAdmin(req);
      if (!admin) {
        return res.status(401).json({ error: 'Owner authentication required for drafts.' });
      }
      const [rows] = await pool.query(
        'SELECT * FROM blog_posts ORDER BY publish_date DESC, updated_at DESC'
      );
      return res.json(rows.map(mapRowToPost));
    }

    const [rows] = await pool.query(
      "SELECT * FROM blog_posts WHERE status = 'published' ORDER BY publish_date DESC, updated_at DESC"
    );
    res.json(rows.map(mapRowToPost));
  } catch (err) {
    console.error('GET /api/posts error:', err.message);
    res.status(500).json({ error: 'Failed to load blog posts from MySQL.' });
  }
});

app.get('/api/posts/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM blog_posts WHERE id = ? LIMIT 1', [
      req.params.id
    ]);
    const row = rows[0];
    if (!row) return res.status(404).json({ error: 'Post not found.' });

    if (row.status !== 'published') {
      const admin = await getSessionAdmin(req);
      if (!admin) return res.status(404).json({ error: 'Post not found.' });
    }
    res.json(mapRowToPost(row));
  } catch (err) {
    console.error('GET /api/posts/:id error:', err.message);
    res.status(500).json({ error: 'Failed to fetch blog post.' });
  }
});

app.post('/api/posts', requireOwner, async (req, res) => {
  try {
    const body = req.body || {};
    const title = String(body.title || '').trim();
    const content = String(body.content || '').trim();
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required.' });
    }

    let id = body.id ? slugify(body.id) : slugify(title);
    const [dup] = await pool.execute('SELECT id FROM blog_posts WHERE id = ? LIMIT 1', [id]);
    if (dup.length > 0) {
      id = `${id}-${Date.now().toString().slice(-4)}`;
    }

    const category = String(body.category || 'Bottle Un-Scramblers').trim();
    const author = String(body.author || 'UMT Engineering Team').trim();
    const date = String(body.date || new Date().toISOString().slice(0, 10)).slice(0, 10);
    const readTime = String(body.readTime || estimateReadTime(content)).trim();
    const status = body.status === 'draft' ? 'draft' : 'published';
    const coverImage = String(body.coverImage || '/assets/factory/golden-bottles-feed.jpg').trim();
    const videoSrc = body.videoSrc ? String(body.videoSrc).trim() : null;
    const youtubeId = body.youtubeId ? String(body.youtubeId).trim() : null;
    const relLabel = body.relatedMachine?.label ? String(body.relatedMachine.label).trim() : null;
    const relTo = body.relatedMachine?.to ? String(body.relatedMachine.to).trim() : null;
    const excerpt =
      String(body.excerpt || '').trim() ||
      content.replace(/[#*|\-]/g, '').trim().slice(0, 140);

    await pool.execute(
      `INSERT INTO blog_posts
        (id, title, category, author, publish_date, read_time, status, cover_image, video_src, youtube_id, related_machine_label, related_machine_to, excerpt, content)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, title, category, author, date, readTime, status, coverImage, videoSrc, youtubeId, relLabel, relTo, excerpt, content]
    );

    const [created] = await pool.execute('SELECT * FROM blog_posts WHERE id = ? LIMIT 1', [id]);
    res.status(201).json(mapRowToPost(created[0]));
  } catch (err) {
    console.error('POST /api/posts error:', err.message);
    res.status(500).json({ error: 'Failed to create blog post.' });
  }
});

app.put('/api/posts/:id', requireOwner, async (req, res) => {
  try {
    const id = req.params.id;
    const [existing] = await pool.execute('SELECT * FROM blog_posts WHERE id = ? LIMIT 1', [id]);
    if (!existing[0]) return res.status(404).json({ error: 'Post not found.' });

    const body = req.body || {};
    const title = String(body.title ?? existing[0].title).trim();
    const content = String(body.content ?? existing[0].content).trim();
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required.' });
    }

    const category = String(body.category ?? existing[0].category).trim();
    const author = String(body.author ?? existing[0].author).trim();
    const date = String(body.date ?? existing[0].publish_date).slice(0, 10);
    const readTime = String(body.readTime || estimateReadTime(content)).trim();
    const status = body.status === 'draft' ? 'draft' : 'published';
    const coverImage = String(body.coverImage ?? existing[0].cover_image).trim();
    const videoSrc =
      body.videoSrc === undefined ? existing[0].video_src : body.videoSrc ? String(body.videoSrc).trim() : null;
    const youtubeId =
      body.youtubeId === undefined ? existing[0].youtube_id : body.youtubeId ? String(body.youtubeId).trim() : null;
    const relLabel =
      body.relatedMachine === undefined
        ? existing[0].related_machine_label
        : body.relatedMachine?.label
          ? String(body.relatedMachine.label).trim()
          : null;
    const relTo =
      body.relatedMachine === undefined
        ? existing[0].related_machine_to
        : body.relatedMachine?.to
          ? String(body.relatedMachine.to).trim()
          : null;
    const excerpt =
      String(body.excerpt ?? existing[0].excerpt).trim() ||
      content.replace(/[#*|\-]/g, '').trim().slice(0, 140);

    await pool.execute(
      `UPDATE blog_posts SET
        title = ?, category = ?, author = ?, publish_date = ?, read_time = ?,
        status = ?, cover_image = ?, video_src = ?, youtube_id = ?,
        related_machine_label = ?, related_machine_to = ?, excerpt = ?, content = ?
       WHERE id = ?`,
      [title, category, author, date, readTime, status, coverImage, videoSrc, youtubeId, relLabel, relTo, excerpt, content, id]
    );

    const [updated] = await pool.execute('SELECT * FROM blog_posts WHERE id = ? LIMIT 1', [id]);
    res.json(mapRowToPost(updated[0]));
  } catch (err) {
    console.error('PUT /api/posts/:id error:', err.message);
    res.status(500).json({ error: 'Failed to update blog post.' });
  }
});

app.patch('/api/posts/:id/status', requireOwner, async (req, res) => {
  try {
    const id = req.params.id;
    const [existing] = await pool.execute('SELECT status FROM blog_posts WHERE id = ? LIMIT 1', [id]);
    if (!existing[0]) return res.status(404).json({ error: 'Post not found.' });

    const nextStatus =
      req.body?.status === 'draft' || req.body?.status === 'published'
        ? req.body.status
        : existing[0].status === 'published'
          ? 'draft'
          : 'published';

    await pool.execute('UPDATE blog_posts SET status = ? WHERE id = ?', [nextStatus, id]);
    const [updated] = await pool.execute('SELECT * FROM blog_posts WHERE id = ? LIMIT 1', [id]);
    res.json(mapRowToPost(updated[0]));
  } catch (err) {
    console.error('PATCH /api/posts/:id/status error:', err.message);
    res.status(500).json({ error: 'Failed to toggle post status.' });
  }
});

app.delete('/api/posts/:id', requireOwner, async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM blog_posts WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Post not found.' });
    res.json({ ok: true, id: req.params.id });
  } catch (err) {
    console.error('DELETE /api/posts/:id error:', err.message);
    res.status(500).json({ error: 'Failed to delete blog post.' });
  }
});

app.listen(PORT, () => {
  console.log(`UMT Blog API running on http://localhost:${PORT}`);
});
