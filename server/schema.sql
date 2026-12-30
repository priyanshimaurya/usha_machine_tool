CREATE DATABASE IF NOT EXISTS umt_packaging
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE umt_packaging;

CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sessions (
  token_hash CHAR(64) PRIMARY KEY,
  admin_id INT NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_sessions_admin
    FOREIGN KEY (admin_id) REFERENCES admins(id)
    ON DELETE CASCADE,
  INDEX idx_sessions_expires (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS blog_posts (
  id VARCHAR(120) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  category VARCHAR(100) NOT NULL,
  author VARCHAR(120) NOT NULL DEFAULT 'UMT Engineering Team',
  publish_date DATE NOT NULL,
  read_time VARCHAR(40) NOT NULL DEFAULT '3 min read',
  status ENUM('published', 'draft') NOT NULL DEFAULT 'published',
  cover_image LONGTEXT NOT NULL,
  video_src VARCHAR(500) NULL,
  youtube_id VARCHAR(40) NULL,
  related_machine_label VARCHAR(160) NULL,
  related_machine_to VARCHAR(200) NULL,
  excerpt VARCHAR(400) NOT NULL DEFAULT '',
  content LONGTEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_blog_status_date (status, publish_date DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
