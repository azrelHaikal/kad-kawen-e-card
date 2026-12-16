/**
 * Demo Firestore Seed Script for kad-kawen-e-card
 *
 * Usage:
 *   1. Ensure your demo Firebase credentials are set in `.env.local`.
 *   2. Enable Anonymous Auth & Firestore in your demo Firebase project.
 *   3. Run: node --env-file=.env.local scripts/seed-demo.mjs
 */

import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  console.error("Missing NEXT_PUBLIC_FIREBASE_* environment variables.");
  process.exit(1);
}

const DEMO_RECORDS = [
  {
    name: "Syafiq & Keluarga",
    status: "hadir",
    adults: 2,
    children: 1,
    pax: 3,
    wish: "Tahniah Ahmad & Izzah! Semoga ikatan perkahwinan berkekalan hingga ke Jannah.",
    createdAtMs: Date.now() - 1000 * 60 * 60 * 24,
  },
  {
    name: "Aina & Haziq",
    status: "hadir",
    adults: 2,
    children: 0,
    pax: 2,
    wish: "Barakallahu lakuma wa baraka 'alaikuma. Counting down the days to celebrate with you both!",
    createdAtMs: Date.now() - 1000 * 60 * 60 * 20,
  },
  {
    name: "Keluarga Hj. Rahman",
    status: "hadir",
    adults: 4,
    children: 2,
    pax: 6,
    wish: "Selamat pengantin baru buat Ahmad & Izzah. Moga sentiasa dilimpahi rahmat dan kebahagiaan.",
    createdAtMs: Date.now() - 1000 * 60 * 60 * 14,
  },
  {
    name: "Farah Nabilah",
    status: "tidak_hadir",
    adults: 0,
    children: 0,
    pax: 0,
    wish: "Maaf tidak dapat hadir kerana berada di luar kawasan. Doa saya sentiasa mengiringi kalian berdua!",
    createdAtMs: Date.now() - 1000 * 60 * 60 * 8,
  },
  {
    name: "Danial & Partner",
    status: "hadir",
    adults: 2,
    children: 0,
    pax: 2,
    wish: "Wishing you a lifetime of love, laughter, and endless blessings. See you at Taman Botani!",
    createdAtMs: Date.now() - 1000 * 60 * 60 * 4,
  },
  {
    name: "Nurul & Family",
    status: "hadir",
    adults: 3,
    children: 1,
    pax: 4,
    wish: "Semoga majlis berjalan lancar dan diberkati Allah S.W.T. Tahniah pengantin baru!",
    createdAtMs: Date.now() - 1000 * 60 * 60 * 1,
  },
];

async function main() {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  const cred = await signInAnonymously(auth);
  const col = collection(db, "rsvps");
  const existing = await getDocs(col);

  if (!existing.empty) {
    console.log(`Collection 'rsvps' already has ${existing.size} documents. Skipping seed.`);
    process.exit(0);
  }

  for (const record of DEMO_RECORDS) {
    await addDoc(col, { ...record, userId: cred.user.uid });
  }

  console.log(`Seeded ${DEMO_RECORDS.length} demo RSVP records into Firestore.`);
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
