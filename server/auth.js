import crypto from 'node:crypto';
import { pool } from './db.js';

const SESSION_DAYS = 7;
export const COOKIE_NAME = 'umt_owner_session';

export const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
};

export const verifyPassword = (password, storedHash) => {
  if (!password || !storedHash || !storedHash.startsWith('scrypt:')) return false;
  const parts = storedHash.split(':');
  if (parts.length !== 3) return false;
  const [, salt, originalHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const original = Buffer.from(originalHex, 'hex');
  if (derived.length !== original.length) return false;
  return crypto.timingSafeEqual(derived, original);
};

export const hashToken = (rawToken) =>
  crypto.createHash('sha256').update(String(rawToken)).digest('hex');

export const parseCookies = (cookieHeader = '') => {
  const out = {};
  cookieHeader.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) out[key] = decodeURIComponent(val);
  });
  return out;
};

export const extractToken = (req) => {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookies = parseCookies(req.headers.cookie || '');
  return cookies[COOKIE_NAME] || null;
};

export const createSession = async (adminId) => {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await pool.execute(
    'INSERT INTO sessions (token_hash, admin_id, expires_at) VALUES (?, ?, ?)',
    [tokenHash, adminId, expiresAt]
  );
  return { rawToken, expiresAt };
};

export const getSessionAdmin = async (req) => {
  const rawToken = extractToken(req);
  if (!rawToken) return null;
  const tokenHash = hashToken(rawToken);
  const [rows] = await pool.execute(
    `SELECT a.id, a.name, a.email, s.token_hash
     FROM sessions s
     INNER JOIN admins a ON a.id = s.admin_id
     WHERE s.token_hash = ? AND s.expires_at > NOW()
     LIMIT 1`,
    [tokenHash]
  );
  return rows[0] || null;
};

export const requireOwner = async (req, res, next) => {
  try {
    const admin = await getSessionAdmin(req);
    if (!admin) {
      return res.status(401).json({ error: 'Owner authentication required.' });
    }
    req.admin = admin;
    next();
  } catch (err) {
    console.error('Auth error:', err.message);
    res.status(500).json({ error: 'Authentication check failed.' });
  }
};
