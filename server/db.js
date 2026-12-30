import 'dotenv/config';
import mysql from 'mysql2/promise';

export const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'umt_packaging',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4'
};

export const pool = mysql.createPool(dbConfig);

export const mapRowToPost = (row) => ({
  id: row.id,
  title: row.title,
  category: row.category,
  author: row.author,
  date:
    row.publish_date instanceof Date
      ? row.publish_date.toISOString().slice(0, 10)
      : String(row.publish_date || '').slice(0, 10),
  readTime: row.read_time,
  status: row.status,
  coverImage: row.cover_image,
  videoSrc: row.video_src || null,
  youtubeId: row.youtube_id || null,
  relatedMachine:
    row.related_machine_label && row.related_machine_to
      ? { label: row.related_machine_label, to: row.related_machine_to }
      : null,
  excerpt: row.excerpt,
  content: row.content,
  createdAt: row.created_at,
  updatedAt: row.updated_at
});
