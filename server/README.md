# UMT Blog Backend (Express + MySQL 8.0)

Owner-only Blog CMS API backed by **MySQL**, with hashed `scrypt` owner authentication and database-stored sessions.

## Setup Steps

1. Go to the `server` folder and install dependencies:
   ```powershell
   cd "c:\Users\itdig\OneDrive\Desktop\UMT NEW\server"
   npm.cmd install
   ```

2. Create `server/.env` from `server/.env.example`:
   ```powershell
   Copy-Item .env.example .env
   ```
   Open `.env` and fill in:
   - `DB_PASSWORD` (your local MySQL 8.0 root password)
   - `OWNER_EMAIL` (your owner login email)
   - `OWNER_PASSWORD` (a strong private password)

3. Create tables & seed the owner account + 7 verified blog posts:
   ```powershell
   npm.cmd run seed
   ```

4. Start the backend server:
   ```powershell
   npm.cmd start
   ```
   API runs on `http://localhost:4000` (Vite proxies `/api/*` automatically from `http://localhost:5173`).

## Separate Private Owner Admin URL
- Open: **`http://localhost:5173/admin`**
- This link is **not shown anywhere** on the public website navbar, footer, or blog pages.
- Only someone logged in with the owner email/password in MySQL `admins` can create, edit, update, publish/draft, or delete blog posts.
