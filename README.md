# Nordic Pulse — Norske Nyheter

A production-grade Norwegian news publication built with Next.js 14, Prisma, NextAuth, and TipTap.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FNordicPulse%2Fnordicpulse)

## Features

- **Professional CMS** — WordPress-level article editor with TipTap rich text (bold, italic, headings, lists, blockquotes, links, images, YouTube embeds).
- **Database-driven auth** — Real user registration and login. Admin status controlled via `isAdmin` flag in the database.
- **Norwegian frontend** — All public content, navigation, dates, and URLs in Norwegian (Bokmål).
- **English admin panel** — The CMS dashboard and editor are in English for easy management.
- **SEO optimized** — Auto-generated meta tags, Open Graph, JSON-LD, sitemap.xml, robots.txt.
- **Image uploads** — Via Vercel Blob (free tier).
- **9 pre-seeded categories** — Norge, Politikk, Økonomi, Teknologi, Helse, Kultur, Sport, Verden, Været.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Database | SQLite (dev) / PostgreSQL (prod) |
| ORM | Prisma |
| Auth | NextAuth.js (Credentials) |
| Editor | TipTap |
| Images | Vercel Blob |
| Deployment | Vercel |

## Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env with your values

# 3. Push database schema and seed data
npx prisma db push
npx tsx prisma/seed.ts

# 4. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Default Admin Credentials

| Field | Value |
|---|---|
| Email | dubalekrish@gmail.com |
| Password | nordicpassword123 |

> **Change the password immediately in production.**

## 🚀 Deployment Guide (Step by Step)

Follow these steps to deploy Nordic Pulse to production on Vercel:

**Step 1:** Fork or clone this repository to your own GitHub account.  
**Step 2:** Create a [Vercel](https://vercel.com) account and connect your GitHub.  
**Step 3:** Go to the Storage tab in Vercel and create a **Vercel Postgres** database (free tier).  
**Step 4:** Copy the `DATABASE_URL` string from your new Vercel Postgres dashboard.  
**Step 5:** Add the following environment variables in your Vercel project settings:  
  - `DATABASE_URL` — Your Postgres connection string.  
  - `NEXTAUTH_SECRET` — A strong random string (generate with `openssl rand -base64 32`).  
  - `NEXTAUTH_URL` — Your production URL (e.g., `https://nordicpulse.no`).  
  - `BLOB_READ_WRITE_TOKEN` — (Optional but recommended) Get this by creating a Vercel Blob store for image uploads.  
**Step 6:** Deploy the project on Vercel.  
**Step 7:** Run Prisma migrations on Vercel. You can do this by running `npx prisma db push` from your local terminal connected to the prod DB, or via Vercel's web CLI.  
**Step 8:** Run the seed script to create the admin user and categories. Locally, point your `.env` to the Vercel DB and run `npx tsx prisma/seed.ts`.  
**Step 9:** Visit your live site, click "Logg inn", and log in with your admin credentials!  

## License

All rights reserved. © Nordic Pulse Media.
