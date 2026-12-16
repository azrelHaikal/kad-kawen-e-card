# Security Architecture & Hardening Report

> **Public Showcase Edition** — Built by **[ThisGuySolve](https://thisguysolve.com)**

Because this live E-Kad Kahwin demo features an interactive, real-time public guestbook and RSVP counter, it is engineered with **defense-in-depth controls** across database rules, client rendering, anti-spam moderation, HTTP headers, and billing/environment isolation.

---

## 1. Environment & Infrastructure Isolation

- **Dedicated Sandbox Backend:** The public showcase connects exclusively to an isolated demo Firebase project containing 100% synthetic sample data—completely decoupled from any private client or production databases, storage buckets, or domains.
- **Zero-Secret Repository Hygiene:**
  - `.gitignore` strictly excludes `.env*` (except `.env.example`) and `.vercel`.
  - Full Git commit history (`git log -p`) is audited for leaked credentials, tokens, or private keys (`0` matches).
  - Note: `NEXT_PUBLIC_FIREBASE_*` identifiers in the browser bundle are standard public Firebase Web App routing identifiers (not admin secrets); actual data access is governed at the server layer by Cloud Firestore Security Rules.
- **Predictable Zero-Spike Cost Model:**
  - Hosted as a **statically prerendered Next.js App Router build (`○ /`)** on Vercel with zero per-request serverless API routes.
  - Backed by a quota-capped Firebase Spark sandbox so automated traffic spikes cannot generate runaway compute or database billing.

---

## 2. Database Hardening & Anti-Troll Controls (`firestore.rules`)

All database writes are validated server-side by [firestore.rules](./firestore.rules) before reaching Cloud Firestore—protecting the live demo even if a visitor bypasses the React UI via browser DevTools or raw SDK calls:

1. **Authentication Gate:** Unauthenticated writes are denied (`request.auth != null` via Firebase Anonymous Auth).
2. **Strict Field Whitelist (`hasOnly` & `hasAll`):**
   - Only `['name', 'status', 'adults', 'children', 'pax', 'wish', 'createdAtMs', 'userId']` are accepted.
   - Arbitrary field stuffing, payload bombs, and unnecessary PII fields (such as phone numbers) are rejected at the database boundary.
3. **UID Ownership Binding & Immutable Seed Records:**
   - `create` enforces `request.resource.data.userId == request.auth.uid` (blocks UID spoofing).
   - `update` and `delete` enforce `'userId' in resource.data && resource.data.userId == request.auth.uid`.
   - **Result:** Guests can edit or remove only their own RSVP from their session, while **pre-seeded showcase wishes (stored without `userId`) are permanently immutable**—nobody can vandalize, overwrite, or delete the baseline demo data.
4. **Numeric Bounds & Counter Integrity:**
   - `adults` (`0..20`, integer), `children` (`0..20`, integer), and `pax == adults + children` (`0..40`, integer) are enforced server-side (plus `adults >= 1` when `status == 'hadir'` and `pax == 0` when `status == 'tidak_hadir'`).
   - Prevents DevTools counter-inflation trolls (e.g., submitting `adults: 999999999`).
5. **String Length & Enum Validation:**
   - `name`: string, `3..50` characters.
   - `status`: enum restricted to `'hadir'` or `'tidak_hadir'`.
   - `wish`: optional string, `<= 500` characters.
6. **Default-Deny Catch-All:** Every collection outside `/rsvps/{rsvpId}` is locked with `allow read, write: if false`.

---

## 3. Application-Layer Moderation, XSS & HTTP Headers

- **XSS Prevention:**
  - Zero usage of `dangerouslySetInnerHTML`.
  - HTML tags are stripped prior to persistence, and React automatically escapes all rendered guestbook strings.
- **Dual-Stage Anti-Spam & Multi-Language Profanity Engine (`src/lib/moderation.ts`):**
  - **On Submit:** Hidden honeypot bot trap (silently discards automated form bots), 60-second cooldown rate limiter, gibberish/fake-name heuristics, and multi-language profanity detection (BM, Malaysian regional dialects, Indonesian, and English with leetspeak/symbol normalization).
  - **On Read / Render (Defense-in-Depth):** `cleanWishes` and `validRsvps` in `src/app/page.tsx` re-run `containsProfanity()` and numeric clamping (`0..20`) on incoming Firestore snapshots—so even if someone writes directly to Firestore via the SDK bypassing the UI form, profane strings will never render in the live guestbook.
- **HTTP Security Headers (`next.config.ts`):**
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Frame-Options: SAMEORIGIN`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
- **Dependency Hygiene:**
  - Audited via `npm audit` → **`0` vulnerabilities**.

---

## 4. Live Security Verification Matrix

The deployed ruleset and live production endpoint were tested end-to-end against common abuse and tampering vectors:

| # | Test Vector | Expected | Live Result |
| :- | :--- | :--- | :--- |
| 1 | Unauthenticated Firestore write (no Anonymous Auth token) | Deny | **PASS** (`PERMISSION_DENIED`) |
| 2 | Read/write to non-whitelisted collection (`/private_data`) | Deny | **PASS** (`PERMISSION_DENIED`) |
| 3 | Overwrite / vandalize pre-seeded showcase wish (`setDoc` on seed ID) | Deny | **PASS** (`PERMISSION_DENIED`) |
| 4 | Delete pre-seeded showcase wish (`deleteDoc` on seed ID) | Deny | **PASS** (`PERMISSION_DENIED`) |
| 5 | Pax counter inflation (`adults: 999999`, `pax: 999999`) | Deny | **PASS** (`PERMISSION_DENIED`) |
| 6 | Extra field / PII injection (`phone` + arbitrary payload keys) | Deny | **PASS** (`PERMISSION_DENIED`) |
| 7 | UID spoofing (`userId` not matching `request.auth.uid`) | Deny | **PASS** (`PERMISSION_DENIED`) |
| 8 | Cross-user hijack (User B attempting to edit User A's RSVP) | Deny | **PASS** (`PERMISSION_DENIED`) |
| 9 | Legitimate guest lifecycle (Create own → Edit own → Delete own) | Allow | **PASS** (Verified & cleaned up) |

---

## 5. Reporting a Security Issue

If you discover a security vulnerability in this showcase, please report it responsibly via **[thisguysolve.com](https://thisguysolve.com)** rather than opening a public exploit issue.
