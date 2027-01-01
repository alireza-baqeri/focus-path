<div align="center">
  <img src="public/logo.png" alt="Focus Path Logo" width="84" height="84" />
  <h1>Focus Path</h1>
  <p><strong>A full-stack personal productivity hub for daily planning, course tracking, habits, and deep analytics.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16.3.4-000000?logo=next.js&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-19.2.8-61DAFB?logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Prisma-5.22-2D3748?logo=prisma&logoColor=white" alt="Prisma" />
    <img src="https://img.shields.io/badge/PostgreSQL-Neon-00E599?logo=postgresql&logoColor=black" alt="Neon PostgreSQL" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/PWA-Ready-5A0FC8" alt="PWA Ready" />
  </p>
</div>

<p align="center">
  <img src="public/landing.png" alt="Focus Path Preview" width="100%" />
</p>

---

## Overview

**Focus Path** bridges long-term goals with daily execution in a single, installable web app (PWA). Guests see the public product landing page at `/`, while authenticated users access a personalized dashboard featuring live widgets, a GitHub-style activity heatmap, goal tracking, and integrated planning modules.

### Key Features

- **Unified Dashboard (`/`)** — Day progress indicator, goal progress cards, activity contribution heatmap, weather, crypto prices, daily quote, and news widgets.
- **Smart Timetable (`/timetable`)** — Day, week, month, and long-term views with wake/sleep tracking, daily journal entries, custom activity categories, goal management, and a built-in Pomodoro timer.
- **Course & Video Tracker (`/courses`)** — Import structured courses from JSON, organize by sections, toggle video or section completion, flag lessons for review, and store per-video notes.
- **Deep Analytics (`/analytics`)** — Interactive Recharts visualizations combining logged time, course watch progress, and consistency streaks.
- **Settings & Data Export (`/settings`, `/api/export`)** — Customize weather city, news country, quote category, and light/dark/system theme, plus export your data.
- **PWA & SEO** — Installable via `public/manifest.json` and `@ducanh2912/next-pwa` (production builds), complete with keyboard shortcuts, `robots.ts`, and `sitemap.ts`.
- **Info & Legal Pages** — Dedicated `/guide`, `/about`, and `/legal` (privacy, terms, cookies) routes.

### Screenshots

| Smart Timetable | Course Tracker | Deep Analytics | Activity Heatmap |
| :---: | :---: | :---: | :---: |
| ![Timetable](public/previews/timetable.png) | ![Courses](public/previews/courses.jpg) | ![Analytics](public/previews/analytics.jpg) | ![Heatmap](public/previews/heatmap.png) |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js `16.3.4` (App Router), React `19.2.8`, TypeScript `5` |
| **UI & Styling** | Tailwind CSS `v4`, shadcn/ui, `@base-ui/react`, Lucide React, Framer Motion `13`, `cmdk`, `sonner`, `next-themes` |
| **Data Viz & PWA** | Recharts `3`, `@ducanh2912/next-pwa` |
| **Authentication** | Auth.js v5 (`next-auth@5.0.0-beta.32`) — Google OAuth 2.0, JWT sessions |
| **Database & ORM** | Neon Serverless PostgreSQL, Prisma ORM `5.22`, `@prisma/adapter-neon`, `@neondatabase/serverless`, `ws` |
| **External APIs** | Open-Meteo (Weather), CoinGecko & Wallex (Crypto), ZenQuotes & DummyJSON (Quotes), NewsAPI (optional, DB-cached) |
| **Hosting** | Vercel (Serverless Functions + Neon integration) |

---

## Architecture

```mermaid
flowchart LR
    Browser["Browser / PWA Client"] --> Proxy["src/proxy.ts (JWT Guard)"]
    Proxy --> RSC["App Router Pages (Server Components)"]
    Proxy --> API["API Route Handlers (/api/*)"]
    RSC --> Auth["Auth.js v5 (Google OAuth + JWT)"]
    API --> Auth
    RSC --> Prisma["Prisma Client + PrismaNeon (WebSocket Pool)"]
    API --> Prisma
    Prisma --> Neon[("Neon PostgreSQL")]
    RSC --> External["Open-Meteo / CoinGecko / Wallex / Quotes / NewsAPI"]
```

### Core Design Choices

- **Server / Client Boundary** — Pages render as React Server Components (`force-dynamic` on `/`) to query PostgreSQL safely on the server and pass props to interactive Client Components with optimistic updates.
- **Defense-in-Depth Protection** — `src/proxy.ts` (Next.js 16 replacement for `middleware.ts`) protects `/timetable`, `/courses`, `/analytics`, and `/settings` by verifying the Auth.js JWE cookie via `getToken()` without bundling Prisma or Neon. Every Server Component and API route independently enforces `auth()` and ownership checks.
- **Serverless Neon Adapter** — `src/lib/prisma.ts` uses `@neondatabase/serverless` WebSocket `Pool` with `PrismaNeon` (`max: 1`) and strips incompatible `channel_binding` / `connect_timeout` query params to prevent SCRAM stalls in serverless environments.
- **Google-Only JWT Auth** — `src/auth.ts` verifies `email_verified === true` on Google sign-in and automatically provisions `User`, default `Settings`, and starter `ActivityCategory` records on first login. No adapter `Account`/`Session` tables are required.
- **Aggregation on Read** — Toggling a course video updates `Video.isWatched` and `Video.watchedAtDate` directly. Streaks, heatmaps, and analytics charts aggregate both `ActivityLog` and watched `Video` records at read time for consistent reporting.

### Database Schema (`prisma/schema.prisma`)

11 PostgreSQL models connected via cascading foreign keys (`onDelete: Cascade`):

- **Identity & Config:** `User`, `Settings` (1:1)
- **Daily Tracking Engine:** `DayRecord` (`@@unique([userId, date])`), `JournalEntry`, `ActivityCategory`, `ActivityLog`
- **Course Progress:** `Course` → `Section` → `Video`
- **Goals:** `Goal` → `DayGoalProgress` (linked to `DayRecord`)

---

## Project Structure

```text
.
├── prisma/
│   └── schema.prisma         # PostgreSQL schema (11 models)
├── public/
│   ├── icons/                # PWA icons
│   ├── previews/             # App screenshots
│   └── manifest.json         # Web App Manifest
└── src/
    ├── auth.ts               # Auth.js v5 configuration (Google OAuth + JWT)
    ├── proxy.ts              # Next.js 16 route protection proxy
    ├── app/
    │   ├── page.tsx          # Landing page (guest) / Dashboard (authenticated)
    │   ├── timetable/        # Daily/Weekly/Monthly/Long-term planner & journal
    │   ├── courses/          # Course & video progress tracker
    │   ├── analytics/        # Deep analytics & charts
    │   ├── settings/         # User & widget preferences
    │   ├── login/            # Google sign-in page
    │   ├── guide/ about/ legal/
    │   ├── robots.ts sitemap.ts
    │   └── api/              # Auth, timetable, courses, goals, categories, settings, quote, streak, export
    ├── components/
    │   ├── analytics/        # Weekly & trend charts
    │   ├── courses/          # Course tracker UI
    │   ├── layout/           # Header & footer
    │   ├── marketing/        # Public landing page
    │   ├── pomodoro/         # Timer & modal
    │   ├── providers/        # Session & theme providers
    │   ├── timetable/        # Calendar views, journal & goal modals
    │   ├── ui/               # Reusable shadcn / base-ui primitives
    │   └── widgets/          # Dashboard widgets & activity heatmap
    └── lib/                  # Prisma singleton, date/streak utils, quote service, defaults
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+
- **PostgreSQL** database (a [Neon](https://neon.tech) database is recommended)
- **Google OAuth 2.0** client credentials (Google Cloud Console)

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/alireza-baqeri/focus-path.git
cd focus-path

# 2. Install dependencies (also runs `prisma generate` via postinstall)
npm install

# 3. Configure environment variables
cp .env.example .env

# 4. Push the Prisma schema to your PostgreSQL database
npx prisma db push

# 5. Start the development server
npm run dev
```

Open [http://localhost:3008](http://localhost:3008) in your browser.

### Environment Variables

See [`.env.example`](.env.example) for the complete template:

| Variable | Required | Description |
| :--- | :---: | :--- |
| `DATABASE_URL` | Yes | Pooled PostgreSQL connection string (Neon pooler) |
| `DATABASE_URL_UNPOOLED` | Yes | Direct unpooled PostgreSQL connection string for Prisma schema operations |
| `AUTH_SECRET` | Yes | Secret used to encrypt Auth.js v5 JWT sessions (`openssl rand -base64 32`) |
| `NEXTAUTH_SECRET` | Optional | Fallback secret if `AUTH_SECRET` is not set |
| `NEXTAUTH_URL` | Yes | Canonical app URL (`http://localhost:3008` in local dev) |
| `AUTH_GOOGLE_ID` | Yes | Google OAuth 2.0 Client ID (alias: `GOOGLE_CLIENT_ID`) |
| `AUTH_GOOGLE_SECRET` | Yes | Google OAuth 2.0 Client Secret (alias: `GOOGLE_CLIENT_SECRET`) |
| `NEWS_API_KEY` | Optional | [NewsAPI](https://newsapi.org) key for live dashboard headlines (falls back to curated tech links if omitted) |

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Next.js dev server on port `3008` |
| `npm run build` | Runs `prisma generate && next build` (includes PWA build) |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint across the project |

### Deployment (Vercel)

1. Import the repository into Vercel and connect a **Neon PostgreSQL** database (auto-populates `DATABASE_URL` and `DATABASE_URL_UNPOOLED`).
2. Add `AUTH_SECRET`, `NEXTAUTH_URL`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, and optionally `NEWS_API_KEY` in Vercel Environment Variables.
3. Add `https://<your-domain>/api/auth/callback/google` as an authorized redirect URI in Google Cloud Console.
4. Deploy — `postinstall` and `build` automatically generate the Prisma Client and production PWA bundle.

---

## Developer

<table>
  <tr>
    <td align="center" width="90">
      <img src="public/ab-logo.png" alt="Alireza Bagheri Logo" width="64" />
    </td>
    <td>
      <strong>Alireza Bagheri</strong><br />
      Creator &amp; developer of Focus Path — built to turn abstract goals into consistent, measurable daily habits with a privacy-first architecture.<br />
      <a href="https://github.com/alireza-baqeri">GitHub (@alireza-baqeri)</a>
    </td>
  </tr>
</table>
