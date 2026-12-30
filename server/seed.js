import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import mysql from 'mysql2/promise';
import { hashPassword } from './auth.js';
import { DEFAULT_POSTS } from './defaultPosts.js';

const dbName = process.env.DB_NAME || 'umt_packaging';
const ownerName = process.env.OWNER_NAME || 'Usha Machine Tools Owner';
const ownerEmail = (process.env.OWNER_EMAIL || '').trim().toLowerCase();
const ownerPassword = process.env.OWNER_PASSWORD || '';

if (!ownerEmail || !ownerPassword) {
  console.error('Please set OWNER_EMAIL and OWNER_PASSWORD in server/.env before seeding.');
  process.exit(1);
}

const conn = await mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  multipleStatements: true
});

try {
  const schemaPath = path.resolve('schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8').replaceAll('umt_packaging', dbName);
  await conn.query(schemaSql);

  await conn.query(`USE \`${dbName}\``);

  // Upsert Owner account securely with scrypt hash
  const pwHash = hashPassword(ownerPassword);
  await conn.execute(
    `INSERT INTO admins (name, email, password_hash)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE name = VALUES(name), password_hash = VALUES(password_hash)`,
    [ownerName, ownerEmail, pwHash]
  );

  // Upsert starter blog posts with verified machine videos
  for (const p of DEFAULT_POSTS) {
    await conn.execute(
      `INSERT INTO blog_posts
        (id, title, category, author, publish_date, read_time, status, cover_image, video_src, youtube_id, related_machine_label, related_machine_to, excerpt, content)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         title = VALUES(title),
         category = VALUES(category),
         video_src = VALUES(video_src),
         youtube_id = VALUES(youtube_id),
         related_machine_label = VALUES(related_machine_label),
         related_machine_to = VALUES(related_machine_to)`,
      [
        p.id,
        p.title,
        p.category,
        p.author,
        p.date,
        p.readTime,
        p.status,
        p.coverImage,
        p.videoSrc || null,
        p.youtubeId || null,
        p.relatedMachine?.label || null,
        p.relatedMachine?.to || null,
        p.excerpt,
        p.content
      ]
    );
  }

  console.log(`Seed complete: DB "${dbName}", owner "${ownerEmail}", ${DEFAULT_POSTS.length} blog posts.`);
} finally {
  await conn.end();
}
