# Kad Kahwin Digital E-Card (Public Showcase Demo)

A mobile-first Malaysian digital wedding invitation (**E-Kad Kahwin**) built with Next.js, Tailwind CSS, Framer Motion, and Firebase Firestore—featuring an animated door-opening reveal, bilingual BM/EN toggle, live countdown, interactive drawers, and a moderated real-time RSVP & guestbook.

> **Built by [ThisGuySolve](https://thisguysolve.com)** — Public showcase edition using 100% synthetic demo data.

## Live Demo
- **Demo URL:** [https://kad-kawen-e-card.vercel.app](https://kad-kawen-e-card.vercel.app)
- **Security & Anti-Troll Hardening Report:** See [SECURITY.md](./SECURITY.md) for full Firestore schema rules, immutable seed protection, moderation architecture, and live penetration test results.

## Key Features
- **Interactive Door Reveal & Ambient Audio:** Animated dual-door entry with wax-seal monogram, ambient background music toggle, and floating particle canvas.
- **Bilingual Support (BM / EN):** Instant language switcher across all invitation copy, itinerary, prayers, drawers, and RSVP forms.
- **Real-Time RSVP & Guestbook:** Powered by Firebase Anonymous Auth + Cloud Firestore (with automatic `localStorage` + sample seed fallback when Firebase env vars are not provided).
- **Anti-Spam & Profanity Moderation:** Client-side honeypot trap, 60-second cooldown rate limiter, guest name validation, and multi-language profanity filter (`src/lib/moderation.ts`), paired with schema-validated Firestore rules (`firestore.rules`).
- **Quick-Action Bottom Dock:**
  - **Contact:** Sample family representative cards.
  - **Calendar:** Add to Google Calendar or download `.ics` file.
  - **RSVP & Wishes:** Adult/children pax counter, attendance update recognition, and wish feed.
  - **Location:** Google Maps & Waze navigation links.

## Tech Stack
- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lucide Icons, `canvas-confetti`
- **Backend / BaaS:** Firebase (Anonymous Auth + Cloud Firestore)

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment (optional for local preview):**
   Copy `.env.example` to `.env.local` and fill in your **demo** Firebase project keys:
   ```bash
   cp .env.example .env.local
   ```
   *(If `.env.local` is omitted, the app runs smoothly using pre-seeded demo wishes and `localStorage`.)*

3. **Run the dev server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **(Optional) Seed a fresh Demo Firestore database:**
   ```bash
   node --env-file=.env.local scripts/seed-demo.mjs
   ```

## License
Copyright © 2026 [ThisGuySolve](https://thisguysolve.com). **All Rights Reserved.**
This repository is published for portfolio showcase and code review purposes only. See [LICENSE](./LICENSE) for details.
