"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
  Phone,
  MapPin,
  Calendar,
  Heart,
  Volume2,
  VolumeX,
  X,
  Copy,
  Check,
  Clock,
  Sparkles,
  Send,
  Users,
  MessageSquareHeart,
  Navigation,
  ExternalLink,
  CheckCircle2,
  RotateCcw,
  Globe,
  MessageSquare,
  Edit3,
  Play,
  Pause,
  Plus,
  Minus,
  Baby,
} from "lucide-react";
import Image from "next/image";
import { signInAnonymously, onAuthStateChanged, User } from "firebase/auth";
import { collection, addDoc, onSnapshot, doc, setDoc, deleteDoc } from "firebase/firestore";
import { auth, db, RSVPS_COLLECTION } from "@/lib/firebase";
import {
  weddingConfig,
  TRANSLATIONS,
  DEMO_SEED_WISHES,
  Language,
  WishItem,
} from "@/config/weddingConfig";
import {
  verifyRsvpSubmission,
  recordSubmissionTime,
  containsProfanity,
} from "@/lib/moderation";

// ============================================================================
// CURVY SVG WAVE DIVIDER (Hardware accelerated, ultra lightweight)
// ============================================================================
function CurvyWaveDivider({
  className = "",
  fill = "#FFFFFF",
  flip = false,
}: {
  className?: string;
  fill?: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="relative block h-7 w-full md:h-9"
      >
        <path
          d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,50 L1200,120 L0,120 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

// ============================================================================
// FLORAL CORNER SVG
// ============================================================================
function FloralCornerSVG({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none opacity-30 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M6 6H60C45 15 30 28 20 45C14 58 10 72 10 90V6H6Z"
        fill="#495A24"
        fillOpacity="0.12"
      />
      <path
        d="M8 8H70M8 8V70"
        stroke="#495A24"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.5" fill="#C5A059" />
      <circle cx="56" cy="12" r="1.5" fill="#495A24" fillOpacity="0.6" />
      <circle cx="12" cy="56" r="1.5" fill="#495A24" fillOpacity="0.6" />
    </svg>
  );
}

// ============================================================================
// BOTANICAL LEAF SVG (Lightweight GPU floating sprinkle ala MyMawaddah)
// ============================================================================
function BotanicalLeafSVG({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 4c-5 0-9.5 2.2-12.5 6S3 18 3 19.5c1.5 0 6.5-1.5 10.5-4.5S20 8.5 20 4z"
        fill="#495A24"
        fillOpacity="0.45"
      />
      <path
        d="M3.5 19C6.5 16 11 11.5 18.5 5.5"
        stroke="#364319"
        strokeWidth="0.8"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ============================================================================
// SCROLL REVEAL WRAPPER (Silky 60fps GPU intersection fade & slide-in)
// ============================================================================
function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`,
      }}
      className={`transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] transform-gpu ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-8 scale-[0.85]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// GOLDEN FAIRY DUST & SPARKLES CANVAS (Silky 60fps GPU particles ala MyMawaddah)
// ============================================================================
function GoldenFairyDustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const updateSize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = canvas.width = rect.width || 430;
      height = canvas.height = window.innerHeight;
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    interface Particle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      seed: number;
      baseAlpha: number;
      alpha: number;
      pulseSpeed: number;
      isSparkle: boolean;
      rotation: number;
      rotSpeed: number;
    }

    const PARTICLE_COUNT = 32;
    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => {
      const isSparkle = Math.random() > 0.55;
      return {
        x: Math.random() * (width || 430),
        y: Math.random() * (height || 800),
        size: isSparkle ? Math.random() * 2.8 + 2.2 : Math.random() * 2.2 + 1,
        speedY: Math.random() * 0.45 + 0.25,
        speedX: (Math.random() - 0.5) * 0.22,
        seed: Math.random() * 100,
        baseAlpha: Math.random() * 0.35 + 0.25,
        alpha: 0.5,
        pulseSpeed: Math.random() * 0.025 + 0.015,
        isSparkle,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.02,
      };
    });

    let time = 0;

    // Helper: draw a delicate 4-point golden star sparkle
    const drawStarSparkle = (
      c: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      radius: number,
      alpha: number,
      rot: number
    ) => {
      c.save();
      c.translate(cx, cy);
      c.rotate(rot);
      c.fillStyle = `rgba(246, 222, 152, ${alpha})`;
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        const outerAngle = (i * Math.PI) / 2;
        const innerAngle = outerAngle + Math.PI / 4;
        c.lineTo(Math.cos(outerAngle) * radius, Math.sin(outerAngle) * radius);
        c.lineTo(Math.cos(innerAngle) * (radius * 0.25), Math.sin(innerAngle) * (radius * 0.25));
      }
      c.closePath();
      c.fill();

      // Bright white core glint
      c.beginPath();
      c.arc(0, 0, radius * 0.35, 0, Math.PI * 2);
      c.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 1.5)})`;
      c.fill();
      c.restore();
    };

    let isVisible = true;
    const handleVisibilityChange = () => {
      isVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const render = () => {
      if (isVisible && width > 0 && height > 0) {
        time += 1;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.y -= p.speedY;
          p.x += Math.sin(time * 0.02 + p.seed) * 0.35 + p.speedX;
          p.rotation += p.rotSpeed;

          // Gentle shimmering alpha
          p.alpha = Math.max(
            0.12,
            p.baseAlpha + Math.sin(time * p.pulseSpeed + p.seed) * 0.25
          );

          // Wrap around seamlessly
          if (p.y < -15) {
            p.y = height + 15;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;

          if (p.isSparkle) {
            drawStarSparkle(ctx, p.x, p.y, p.size, p.alpha, p.rotation);
          } else {
            // Soft warm golden orb
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(218, 185, 107, ${p.alpha * 0.85})`;
            ctx.fill();
          }
        }
      }
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", updateSize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-25 mx-auto h-full w-full max-w-[430px] transform-gpu will-change-transform"
      aria-hidden="true"
    />
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT (High Performance, Smooth & Balanced)
// ============================================================================
export default function WeddingCardPage() {
  // Language State ('bm' | 'en')
  const [lang, setLang] = useState<Language>("bm");
  const t = TRANSLATIONS[lang];

  // Door states: isDoorOpen controls animation; isDoorMounted unmounts door from DOM when open
  const [isDoorOpen, setIsDoorOpen] = useState(false);
  const [isDoorMounted, setIsDoorMounted] = useState(true);

  // Hero staggered entrance animation state
  const [heroRevealed, setHeroRevealed] = useState(false);

  // Auto-scroll states ("Auto Move" ala MyMawaddah)
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const autoScrollRafRef = useRef<number | null>(null);
  const autoScrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const autoScrollTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Audio states
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Active Bottom Drawer ('call' | 'location' | 'calendar' | 'rsvp' | null)
  const [activeDrawer, setActiveDrawer] = useState<
    "call" | "location" | "calendar" | "rsvp" | null
  >(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  // Countdown Timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Firebase Auth & Firestore Wishes state
  const [user, setUser] = useState<User | null>(null);
  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [rsvpForm, setRsvpForm] = useState({
    name: "",
    phone: "",
    status: "hadir" as "hadir" | "tidak_hadir",
    adults: 2,
    children: 0,
    pax: 2,
    wish: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Anti-Spam & Automated Moderation State
  const [honeypot, setHoneypot] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  // Saved RSVP on this device (Smart Recognition / Cookie-like)
  const [savedRsvp, setSavedRsvp] = useState<{
    docId?: string;
    name: string;
    phone: string;
    status: "hadir" | "tidak_hadir";
    adults?: number;
    children?: number;
    pax: number;
    wish: string;
    submittedAt: number;
  } | null>(null);
  const [isEditingRsvp, setIsEditingRsvp] = useState(false);
  const [showWishPrompt, setShowWishPrompt] = useState(false);

  // Check if RSVP attendance is closed (after 23 Jan 2027 16:00)
  const isRsvpClosed = useMemo(() => {
    const cutoff = new Date(weddingConfig.rsvpCutoffISO).getTime();
    return Date.now() >= cutoff;
  }, []);

  // Auto-filtered clean wishes for live guestbook display (guarantees zero profanity and only entries with wishes)
  const cleanWishes = useMemo(() => {
    return wishes.filter(
      (w) =>
        w.wish &&
        w.wish.trim().length > 0 &&
        !containsProfanity(w.wish).hasProfanity &&
        !containsProfanity(w.name).hasProfanity
    );
  }, [wishes]);

  // Valid RSVPs for attendance calculation (all valid non-profane RSVPs, whether wish is filled or empty)
  const validRsvps = useMemo(() => {
    return wishes.filter(
      (w) =>
        !containsProfanity(w.name).hasProfanity &&
        (!w.wish || !containsProfanity(w.wish).hasProfanity)
    );
  }, [wishes]);

  // Load recognized RSVP from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("wedding_rsvp_demo_ahmad_izzah");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.name) {
          const adults = parsed.adults !== undefined ? Number(parsed.adults) : (parsed.pax ? Number(parsed.pax) : 1);
          const children = Number(parsed.children || 0);
          setSavedRsvp({
            ...parsed,
            docId: parsed.docId || parsed.id || undefined,
            adults,
            children,
            pax: parsed.pax !== undefined ? Number(parsed.pax) : (adults + children),
          });
        }
      }
    } catch (e) {
      console.warn("Could not load saved RSVP from localStorage:", e);
    }
  }, []);

  // --------------------------------------------------------------------------
  // Effect 1: Firebase Authentication (Anonymous Sign-In)
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (!auth) return;
    signInAnonymously(auth).catch((err) => {
      console.warn("Anonymous auth notice:", err);
    });
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // --------------------------------------------------------------------------
  // Effect 2: Real-Time Firestore Listener for RSVPs & Wishes (with Demo Seed fallback)
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (!db) {
      setWishes(DEMO_SEED_WISHES);
      return;
    }
    const rsvpsCol = collection(db, RSVPS_COLLECTION);

    const unsubscribe = onSnapshot(
      rsvpsCol,
      (snapshot) => {
        if (snapshot.empty) {
          setWishes([]);
          return;
        }
        const loaded: WishItem[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const adults =
            data.adults !== undefined
              ? Number(data.adults)
              : data.pax !== undefined
              ? Number(data.pax)
              : 0;
          const children =
            data.children !== undefined ? Number(data.children) : 0;
          const pax =
            data.pax !== undefined ? Number(data.pax) : adults + children;
          return {
            id: docSnap.id,
            name: data.name || "Tetamu",
            status: data.status === "tidak_hadir" ? "tidak_hadir" : "hadir",
            adults: Number(adults) || 0,
            children: Number(children) || 0,
            pax: Number(pax) || 0,
            wish: data.wish || "",
            createdAtMs: Number(data.createdAtMs) || Date.now(),
            phone: data.phone || "",
            userId: data.userId || "",
          };
        });
        loaded.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
        setWishes(loaded);

        // Sync recognized RSVP for current device/user
        if (user?.uid) {
          const userDoc = loaded.find((item) => item.userId === user.uid);
          if (userDoc) {
            setSavedRsvp((prev) => {
              if (
                prev?.docId === userDoc.id &&
                prev.wish === userDoc.wish &&
                prev.adults === userDoc.adults &&
                prev.children === userDoc.children
              ) {
                return prev;
              }
              const record = {
                docId: userDoc.id,
                name: userDoc.name,
                phone: userDoc.phone || "",
                status: userDoc.status,
                adults: userDoc.adults,
                children: userDoc.children,
                pax: userDoc.pax ?? (Number(userDoc.adults || 0) + Number(userDoc.children || 0)),
                wish: userDoc.wish || "",
                submittedAt: userDoc.createdAtMs,
              };
              try {
                localStorage.setItem(
                  "wedding_rsvp_demo_ahmad_izzah",
                  JSON.stringify(record)
                );
              } catch (_) {}
              return record;
            });
          }
        }
      },
      (err) => {
        console.warn("Firestore RSVP listener notice:", err);
      }
    );

    return () => unsubscribe();
  }, [user]);

  // --------------------------------------------------------------------------
  // Effect 3: Live Countdown Ticker
  // --------------------------------------------------------------------------
  useEffect(() => {
    const targetMs = new Date(weddingConfig.eventDateISO).getTime();

    const updateTimer = () => {
      const now = Date.now();
      const diff = Math.max(0, targetMs - now);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const timerId = setInterval(updateTimer, 1000);
    return () => clearInterval(timerId);
  }, []);

  // --------------------------------------------------------------------------
  // Effect 4: Lock Scroll Until Door is Opened
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (!isDoorOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      window.scrollTo(0, 0);
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isDoorOpen]);

  // --------------------------------------------------------------------------
  // Auto-Scroll ("Auto Move") Controllers ala MyMawaddah (Silky 1px Constant Pace)
  // --------------------------------------------------------------------------
  const stopAutoScroll = useCallback(() => {
    if (autoScrollRafRef.current) {
      cancelAnimationFrame(autoScrollRafRef.current);
      autoScrollRafRef.current = null;
    }
    if (autoScrollTimeoutRef.current) {
      clearTimeout(autoScrollTimeoutRef.current);
      autoScrollTimeoutRef.current = null;
    }
    if (autoScrollTimerRef.current) {
      clearTimeout(autoScrollTimerRef.current);
      autoScrollTimerRef.current = null;
    }
    setIsAutoScrolling(false);
  }, []);

  const startAutoScroll = useCallback(() => {
    stopAutoScroll();
    setIsAutoScrolling(true);

    let lastStepTime = 0;

    const step = (timestamp: number) => {
      // Stop near page bottom
      const maxScrollY =
        document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScrollY - 20) {
        setIsAutoScrolling(false);
        return;
      }

      // Exact 1-pixel per frame V-SYNC step (rock-solid ~60px/sec at 60Hz)
      // Eliminates the 0px/1px alternating freeze/jump that causes high-frequency OLED stutter!
      if (!lastStepTime || timestamp - lastStepTime >= 15.5) {
        window.scrollBy(0, 1);
        lastStepTime = timestamp;
      }

      autoScrollRafRef.current = requestAnimationFrame(step);
    };

    autoScrollRafRef.current = requestAnimationFrame(step);
  }, [stopAutoScroll]);

  // Pause auto-scroll immediately on any user gesture (touch, wheel, drag, key)
  useEffect(() => {
    if (!isAutoScrolling) return;

    const handleUserInteraction = () => {
      stopAutoScroll();
    };

    window.addEventListener("wheel", handleUserInteraction, { passive: true });
    window.addEventListener("touchstart", handleUserInteraction, { passive: true });
    window.addEventListener("touchmove", handleUserInteraction, { passive: true });
    window.addEventListener("pointerdown", handleUserInteraction, { passive: true });
    window.addEventListener("mousedown", handleUserInteraction, { passive: true });
    window.addEventListener("keydown", handleUserInteraction, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleUserInteraction);
      window.removeEventListener("touchstart", handleUserInteraction);
      window.removeEventListener("touchmove", handleUserInteraction);
      window.removeEventListener("pointerdown", handleUserInteraction);
      window.removeEventListener("mousedown", handleUserInteraction);
      window.removeEventListener("keydown", handleUserInteraction);
    };
  }, [isAutoScrolling, stopAutoScroll]);

  // --------------------------------------------------------------------------
  // Handlers: Snappy Door Open & Music Toggle (HTML5 Audio)
  // --------------------------------------------------------------------------
  const handleOpenInvitation = () => {
    setIsDoorOpen(true);
    // Unmount door completely after sliding animation finishes (750ms) to free CPU/GPU memory
    setTimeout(() => {
      setIsDoorMounted(false);
    }, 750);

    // Staggered reveal for Hero typography
    setTimeout(() => {
      setHeroRevealed(true);
    }, 150);

    // Start auto move after 1.0s (as requested: 1 second is enough)
    autoScrollTimeoutRef.current = setTimeout(() => {
      startAutoScroll();
    }, 1000);

    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsMusicPlaying(true);
        })
        .catch((err) => {
          console.warn("Audio autoplay blocked by browser policy:", err);
          setIsMusicPlaying(false);
        });
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isMusicPlaying) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsMusicPlaying(true);
        })
        .catch((err) => {
          console.warn("Audio play failed:", err);
        });
    }
  };

  // Re-close door to preview opening cover again
  const handleRecloseDoor = () => {
    stopAutoScroll();
    setHeroRevealed(false);
    setIsDoorMounted(true);
    // Trigger re-mount before removing isDoorOpen on next frame
    requestAnimationFrame(() => {
      setIsDoorOpen(false);
    });
    if (audioRef.current) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
    }
  };

  // --------------------------------------------------------------------------
  // Handlers: Copy Venue Address & Download .ICS Calendar File
  // --------------------------------------------------------------------------
  const handleCopyAddress = () => {
    const fullText = `${weddingConfig.venueName}, ${weddingConfig.venueAddress}`;
    navigator.clipboard.writeText(fullText);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  const googleCalendarUrl = useMemo(() => {
    const title = encodeURIComponent(
      `Walimatulurus ${weddingConfig.groomShort} & ${weddingConfig.brideShort}`
    );
    const details = encodeURIComponent(
      `Majlis Perkahwinan ${weddingConfig.groomFull} & ${weddingConfig.brideFull} (Tuan Rumah: ${weddingConfig.parentsHost.father} & ${weddingConfig.parentsHost.mother})`
    );
    const location = encodeURIComponent(
      `${weddingConfig.venueName}, ${weddingConfig.venueAddress}`
    );
    // 2027-01-23 11:00 AM MYT (UTC+8) is 03:00 UTC to 08:00 UTC
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20270123T030000Z/20270123T080000Z&details=${details}&location=${location}`;
  }, []);

  const handleDownloadIcs = () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//E-Kad Kahwin//MY",
      "BEGIN:VEVENT",
      "DTSTART:20270123T030000Z",
      "DTEND:20270123T080000Z",
      `SUMMARY:Walimatulurus ${weddingConfig.groomShort} & ${weddingConfig.brideShort}`,
      `DESCRIPTION:Majlis Perkahwinan ${weddingConfig.groomFull} & ${weddingConfig.brideFull}`,
      `LOCATION:${weddingConfig.venueName}, ${weddingConfig.venueAddress}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `Walimatulurus-${weddingConfig.groomShort}-${weddingConfig.brideShort}.ics`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // --------------------------------------------------------------------------
  // Handler: Submit RSVP & Wish to Firestore with Automated Moderation
  // --------------------------------------------------------------------------
  const handleRsvpSubmit = async (e?: React.FormEvent, bypassWishCheck = false) => {
    if (e) e.preventDefault();
    setValidationError(null);

    // If wish is empty and user hasn't explicitly confirmed "submit without wish":
    if (!bypassWishCheck && !rsvpForm.wish.trim() && !isRsvpClosed && !isEditingRsvp) {
      setShowWishPrompt(true);
      return;
    }

    setShowWishPrompt(false);

    // 1. Run Automated Anti-Spam & Profanity Verification
    const verification = verifyRsvpSubmission({
      name: rsvpForm.name,
      wish: rsvpForm.wish,
      honeypot,
      phone: rsvpForm.phone,
    });

    // Silent Honeypot Trap: Bot thinks it succeeded, but we drop it instantly
    if (verification.isBotTrap) {
      console.warn("Spam bot trapped by honeypot field. Discarding submission.");
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setActiveDrawer(null);
      }, 1500);
      return;
    }

    // Block profanity, vulgarity, fake name, or rapid flood spam
    if (!verification.allowed) {
      setValidationError(
        verification.errorMessage || "Maklumat yang dimasukkan tidak sah."
      );
      return;
    }

    setIsSubmitting(true);
    const sanitizedName = rsvpForm.name.replace(/<[^>]*>/g, "").trim();
    const sanitizedWish = rsvpForm.wish.replace(/<[^>]*>/g, "").trim();
    const adults =
      rsvpForm.status === "hadir"
        ? Math.min(20, Math.max(1, Math.trunc(Number(rsvpForm.adults) || 1)))
        : 0;
    const children =
      rsvpForm.status === "hadir"
        ? Math.min(20, Math.max(0, Math.trunc(Number(rsvpForm.children) || 0)))
        : 0;
    const totalPax = rsvpForm.status === "hadir" ? adults + children : 0;

    let activeUid = user?.uid || auth?.currentUser?.uid || "";
    if (!activeUid && auth) {
      try {
        const cred = await signInAnonymously(auth);
        activeUid = cred.user.uid;
      } catch (authErr) {
        console.warn("Anonymous sign-in fallback:", authErr);
      }
    }

    const newEntry: WishItem = {
      id: savedRsvp?.docId || `local-${Date.now()}`,
      name: sanitizedName,
      phone: "",
      status: rsvpForm.status,
      adults,
      children,
      pax: totalPax,
      wish: sanitizedWish, // Genuine user wish only (empty string if removed)
      createdAtMs: Date.now(),
      userId: activeUid || "guest",
    };

    try {
      let finalDocId = savedRsvp?.docId;

      if (db && activeUid) {
        const rsvpsCol = collection(db, RSVPS_COLLECTION);

        // Find existing doc by activeUid if docId is not yet in savedRsvp
        if (!finalDocId) {
          const userDoc = wishes.find((w) => w.userId === activeUid);
          if (userDoc) finalDocId = userDoc.id;
        }

        const firestorePayload = {
          name: newEntry.name,
          status: newEntry.status,
          adults: newEntry.adults ?? 0,
          children: newEntry.children ?? 0,
          pax: newEntry.pax ?? 0,
          wish: newEntry.wish,
          createdAtMs: Date.now(),
          userId: activeUid,
        };

        if (finalDocId) {
          // UPDATE existing document owned by this anonymous user
          const docRef = doc(db, RSVPS_COLLECTION, finalDocId);
          await setDoc(docRef, firestorePayload);
          newEntry.id = finalDocId;
        } else {
          // CREATE new document
          const docRef = await addDoc(rsvpsCol, firestorePayload);
          newEntry.id = docRef.id;
          finalDocId = docRef.id;
        }

        // Clean up any stray duplicate documents for this user (e.g. from previous tests)
        if (finalDocId) {
          const duplicates = wishes.filter(
            (w) => w.userId === activeUid && w.id !== finalDocId
          );
          for (const dup of duplicates) {
            try {
              await deleteDoc(doc(db, RSVPS_COLLECTION, dup.id));
            } catch (delErr) {
              console.warn("Could not clean up duplicate RSVP:", delErr);
            }
          }
        }
      } else {
        setWishes((prev) => [newEntry, ...prev.filter((w) => w.id !== newEntry.id)]);
      }

      // Save to localStorage for smart device recognition
      const localRecord = {
        docId: finalDocId || newEntry.id,
        name: newEntry.name,
        phone: newEntry.phone || "",
        status: newEntry.status,
        adults: newEntry.adults || 0,
        children: newEntry.children || 0,
        pax: newEntry.pax || 0,
        wish: newEntry.wish,
        submittedAt: Date.now(),
      };
      try {
        localStorage.setItem(
          "wedding_rsvp_demo_ahmad_izzah",
          JSON.stringify(localRecord)
        );
      } catch (err) {
        console.warn("Could not write to localStorage:", err);
      }
      setSavedRsvp(localRecord);
      setIsEditingRsvp(false);

      // Record successful submission for 60-second rate-limiting
      recordSubmissionTime();

      setSubmitSuccess(true);
      setHoneypot("");
      setTimeout(() => {
        setSubmitSuccess(false);
        setActiveDrawer(null);
      }, 1600);
    } catch (error) {
      console.warn("Saving RSVP fallback to local memory:", error);
      setWishes((prev) => [newEntry, ...prev.filter((w) => w.id !== newEntry.id)]);

      const localRecord = {
        docId: newEntry.id,
        name: newEntry.name,
        phone: newEntry.phone || "",
        status: newEntry.status,
        adults: newEntry.adults || 0,
        children: newEntry.children || 0,
        pax: newEntry.pax || 0,
        wish: newEntry.wish,
        submittedAt: Date.now(),
      };
      try {
        localStorage.setItem(
          "wedding_rsvp_demo_ahmad_izzah",
          JSON.stringify(localRecord)
        );
      } catch (err) {
        console.warn("Could not write to localStorage:", err);
      }
      setSavedRsvp(localRecord);
      setIsEditingRsvp(false);

      recordSubmissionTime();
      setSubmitSuccess(true);
      setHoneypot("");
      setTimeout(() => {
        setSubmitSuccess(false);
        setActiveDrawer(null);
      }, 1600);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Start editing existing RSVP
  const handleStartEditRsvp = () => {
    if (!savedRsvp) return;
    setRsvpForm({
      name: savedRsvp.name,
      phone: savedRsvp.phone,
      status: savedRsvp.status,
      adults: savedRsvp.adults ?? (savedRsvp.pax || 2),
      children: savedRsvp.children ?? 0,
      pax: savedRsvp.pax || 2,
      wish: savedRsvp.wish || "",
    });
    setIsEditingRsvp(true);
  };

  // Handler: Submit Wish Only (When RSVP Attendance is closed)
  const handleWishOnlySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const verification = verifyRsvpSubmission({
      name: rsvpForm.name,
      wish: rsvpForm.wish,
      honeypot,
    });

    if (verification.isBotTrap) {
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setActiveDrawer(null);
      }, 1500);
      return;
    }

    if (!verification.allowed) {
      setValidationError(
        verification.errorMessage || "Maklumat yang dimasukkan tidak sah."
      );
      return;
    }

    setIsSubmitting(true);
    let activeUid = user?.uid || auth?.currentUser?.uid || "";
    if (!activeUid && auth) {
      try {
        const cred = await signInAnonymously(auth);
        activeUid = cred.user.uid;
      } catch (authErr) {
        console.warn("Anonymous sign-in fallback:", authErr);
      }
    }

    const sanitizedName = rsvpForm.name.replace(/<[^>]*>/g, "").trim();
    const sanitizedWish = rsvpForm.wish.replace(/<[^>]*>/g, "").trim();

    const newEntry: WishItem = {
      id: `local-${Date.now()}`,
      name: sanitizedName,
      phone: "",
      status: "tidak_hadir",
      adults: 0,
      children: 0,
      pax: 0,
      wish: sanitizedWish,
      createdAtMs: Date.now(),
      userId: activeUid || "guest",
    };

    try {
      if (db && activeUid) {
        const rsvpsCol = collection(db, RSVPS_COLLECTION);
        const docRef = await addDoc(rsvpsCol, {
          name: newEntry.name,
          status: newEntry.status,
          adults: 0,
          children: 0,
          pax: 0,
          wish: newEntry.wish,
          createdAtMs: newEntry.createdAtMs,
          userId: activeUid,
        });
        newEntry.id = docRef.id;
      } else {
        setWishes((prev) => [newEntry, ...prev]);
      }
      recordSubmissionTime();
      setSubmitSuccess(true);
      setRsvpForm({
        name: "",
        phone: "",
        status: "hadir",
        adults: 2,
        children: 0,
        pax: 2,
        wish: "",
      });
      setHoneypot("");
      setTimeout(() => {
        setSubmitSuccess(false);
        setActiveDrawer(null);
      }, 1600);
    } catch (err) {
      console.warn("Fallback saving wish:", err);
      setWishes((prev) => [newEntry, ...prev]);
      recordSubmissionTime();
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setActiveDrawer(null);
      }, 1600);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Computed Attendance Stats (from all valid RSVPs, even without wishes)
  const attendanceStats = useMemo(() => {
    let totalAdults = 0;
    let totalChildren = 0;
    let totalPax = 0;

    validRsvps.forEach((item) => {
      if (item.status === "hadir") {
        const rawA =
          item.adults !== undefined
            ? Number(item.adults)
            : Number(item.pax) || 1;
        const a = Math.min(20, Math.max(0, Math.trunc(rawA) || 0));
        const c = Math.min(20, Math.max(0, Math.trunc(Number(item.children || 0)) || 0));
        totalAdults += a;
        totalChildren += c;
        totalPax += a + c;
      }
    });

    return {
      totalAdults,
      totalChildren,
      totalPax,
      totalWishes: cleanWishes.length,
    };
  }, [validRsvps, cleanWishes]);

  return (
    <div
      className={`w-full bg-[#F5F2EB] font-body text-[#2C3322] selection:bg-[#495A24]/20 ${
        !isDoorOpen ? "h-screen overflow-hidden" : "min-h-screen"
      }`}
    >
      {/* Hidden HTML5 Audio Player */}
      <audio
        ref={audioRef}
        src={weddingConfig.audioUrl}
        loop
        preload="auto"
      />

      {/* Desktop Ambient Soft Sunlit Backdrop (Zero-lag Gradient, No Blur) */}
      <div
        className="fixed inset-0 hidden opacity-40 md:block pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(73,90,36,0.12) 0%, rgba(245,242,235,0.95) 75%)",
        }}
      />

      {/* ====================================================================
          MOBILE 430PX CARD CONTAINER (Signature Curvy Frame)
         ==================================================================== */}
      <div
        className={`relative mx-auto w-full max-w-[430px] bg-[#FAF8F5] shadow-[0_0_40px_rgba(73,90,36,0.1)] ${
          !isDoorOpen
            ? "h-screen overflow-hidden"
            : "min-h-screen overflow-x-hidden pb-24"
        }`}
      >
        {/* Soft Sunlit Greenhouse Watermark Layer */}
        <div
          className="pointer-events-none fixed inset-0 mx-auto max-w-[430px] bg-cover bg-center opacity-[0.05]"
          style={{ backgroundImage: `url(${weddingConfig.backgroundImageUrl})` }}
        />

        {/* ====================================================================
            FLOATING TOP CONTROLS (BM|EN Toggle, Music Disc, Replay Door)
           ==================================================================== */}
        <div className="fixed top-4 right-1/2 z-60 flex translate-x-[195px] flex-col items-end gap-2 max-[430px]:right-4 max-[430px]:translate-x-0">
          {/* One-Tap BM | EN Language Toggle Pill */}
          <button
            onClick={() => setLang(lang === "bm" ? "en" : "bm")}
            title="Tukar Bahasa / Switch Language"
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#495A24]/25 bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wider text-[#35421A] shadow-sm transition-transform active:scale-95"
          >
            <Globe className="h-3 w-3 text-[#495A24]" />
            <span className={lang === "bm" ? "text-[#495A24] underline" : "opacity-50"}>
              BM
            </span>
            <span className="text-[#495A24]/30">|</span>
            <span className={lang === "en" ? "text-[#495A24] underline" : "opacity-50"}>
              EN
            </span>
          </button>

          {/* Floating Audio Play / Pause Disc Button */}
          {isDoorOpen && (
            <button
              onClick={toggleMusic}
              title={isMusicPlaying ? "Henti Muzik" : "Main Muzik"}
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border shadow-sm transition-all active:scale-90 ${
                isMusicPlaying
                  ? "animate-[spin_6s_linear_infinite] border-[#495A24]/40 bg-white text-[#495A24]"
                  : "border-stone-200 bg-white/90 text-stone-500"
              }`}
            >
              {isMusicPlaying ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>
          )}

          {/* Floating Auto-Scroll ("Auto Move") Toggle Button ala MyMawaddah */}
          {isDoorOpen && (
            <button
              onClick={isAutoScrolling ? stopAutoScroll : startAutoScroll}
              title={
                isAutoScrolling
                  ? "Hentikan Skrol Automatik"
                  : "Mulakan Skrol Automatik"
              }
              className={`flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 shadow-xs transition-all active:scale-95 ${
                isAutoScrolling
                  ? "border-[#495A24]/40 bg-white text-[#495A24]"
                  : "border-stone-200 bg-white/90 text-stone-500"
              }`}
            >
              {isAutoScrolling ? (
                <>
                  <Pause className="h-3 w-3 fill-current" />
                  <span className="text-[10px] font-bold tracking-wider">AUTO</span>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#495A24] opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#495A24]"></span>
                  </span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 fill-current" />
                  <span className="text-[10px] font-semibold tracking-wider">AUTO</span>
                </>
              )}
            </button>
          )}

          {/* Re-seal / Re-close Door Preview Button */}
          {isDoorOpen && (
            <button
              onClick={handleRecloseDoor}
              title="Tutup & Lihat Muka Hadapan"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white/90 text-[#495A24] shadow-xs transition-transform active:scale-90"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* ====================================================================
            OPENING GATEFOLD WINDOW / SLIDING DOUBLE DOORS (Smooth 700ms Bezier)
            Unmounts from DOM after opening to guarantee 0% CPU & GPU overhead!
           ==================================================================== */}
        {isDoorMounted && (
          <div
            className={`fixed inset-0 z-50 mx-auto flex max-w-[430px] flex-col justify-center overflow-hidden ${
              isDoorOpen ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            {/* Left Door Panel - Slides Left */}
            <div
              className={`pointer-events-none absolute top-0 bottom-0 left-0 w-1/2 overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform shadow-[4px_0_24px_rgba(0,0,0,0.18)] ${
                isDoorOpen ? "-translate-x-full" : "translate-x-0"
              }`}
            >
              {/* Left Half of Background Image */}
              <div
                className="absolute top-0 left-0 h-full w-[200%] bg-cover bg-center brightness-105"
                style={{ backgroundImage: `url(${weddingConfig.doorBackgroundImageUrl})` }}
              />
              {/* Door Glass Bevel & Architectural Molding */}
              <div className="pointer-events-none absolute inset-0 border-r-2 border-[#495A24]/35 bg-gradient-to-b from-[#18220C]/55 via-transparent to-black/10" />
              <div className="pointer-events-none absolute inset-3 rounded-tr-[40px] border-2 border-white/60" />
            </div>

            {/* Right Door Panel - Slides Right */}
            <div
              className={`pointer-events-none absolute top-0 bottom-0 right-0 w-1/2 overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform shadow-[-4px_0_24px_rgba(0,0,0,0.18)] ${
                isDoorOpen ? "translate-x-full" : "translate-x-0"
              }`}
            >
              {/* Right Half of Background Image */}
              <div
                className="absolute top-0 right-0 h-full w-[200%] bg-cover bg-center brightness-105"
                style={{ backgroundImage: `url(${weddingConfig.doorBackgroundImageUrl})` }}
              />
              {/* Door Glass Bevel & Architectural Molding */}
              <div className="pointer-events-none absolute inset-0 border-l-2 border-[#495A24]/35 bg-gradient-to-b from-[#18220C]/55 via-transparent to-black/10" />
              <div className="pointer-events-none absolute inset-3 rounded-tl-[40px] border-2 border-white/60" />
            </div>

            {/* Header Title on Cover (Couple) */}
            <div
              className={`relative z-10 mx-6 mb-8 flex flex-col items-center text-center transition-all duration-400 ease-out ${
                isDoorOpen ? "-translate-y-6 opacity-0" : "translate-y-0 opacity-100"
              }`}
            >
              <span className="font-cinzel inline-block rounded-full border border-white/70 bg-white/95 px-4 py-1 text-[11px] font-semibold tracking-[0.25em] text-[#2F3C16] shadow-md">
                {t.headerTitle}
              </span>
              <h1 className="font-script mt-4 text-5xl text-[#FFFDF7] drop-shadow-[0_3px_12px_rgba(15,23,6,0.92)]">
                {weddingConfig.groomShort} & {weddingConfig.brideShort}
              </h1>
              <p className="font-cinzel mt-2.5 inline-block rounded-full border border-[#F6DE98]/45 bg-[#1B250D]/75 px-4 py-1 text-xs font-semibold tracking-widest text-[#FFFDF7] shadow-md backdrop-blur-sm">
                {weddingConfig.displayDay[lang].toUpperCase()} • {weddingConfig.displayDate[lang]}
              </p>
            </div>

            {/* Center Wax Seal Button (With Floral Monogram 'A & I') */}
            <div
              className={`relative z-30 flex flex-col items-center transition-all duration-400 ease-out ${
                isDoorOpen ? "scale-90 opacity-0 pointer-events-none" : "scale-100 opacity-100 pointer-events-auto"
              }`}
            >
              <button
                type="button"
                onClick={handleOpenInvitation}
                aria-label="Buka Jemputan Walimatulurus"
                className="seal-pulse group relative flex h-36 w-36 cursor-pointer items-center justify-center rounded-full border-4 border-white bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)] transition-transform duration-200 active:scale-95"
              >
                {/* Organic Wax Seal Edges & Monogram */}
                <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full p-1">
                  <Image
                    src={weddingConfig.monogramImageUrl}
                    alt={`Monogram ${weddingConfig.groomShort} & ${weddingConfig.brideShort}`}
                    width={112}
                    height={112}
                    className="h-full w-full scale-135 object-contain"
                    priority
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-full border border-[#495A24]/20" />
              </button>

              {/* Tap to Open Pill */}
              <button
                type="button"
                className="mt-5 flex cursor-pointer items-center gap-1.5 rounded-full border border-white/70 bg-white/95 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#35421A] shadow-md transition-transform hover:scale-105 active:scale-95"
                onClick={handleOpenInvitation}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
                <span>{t.openBtnTop} {t.openBtnSub}</span>
              </button>
            </div>

            {/* Bottom Venue Hint & Hashtag */}
            <div
              className={`relative z-10 mt-10 flex justify-center px-4 text-center transition-all duration-400 ease-out ${
                isDoorOpen ? "translate-y-6 opacity-0" : "translate-y-0 opacity-100"
              }`}
            >
              <div className="inline-flex flex-col items-center rounded-2xl border border-white/80 bg-white/90 px-5 py-2 shadow-md backdrop-blur-sm">
                <p className="font-cinzel text-[11px] font-semibold tracking-widest text-[#2F3C16]">
                  {weddingConfig.venueName} • {weddingConfig.venueCity}
                </p>
                <p className="mt-1 font-cinzel text-xs font-bold tracking-wider text-[#242F10]">
                  {weddingConfig.hashtag}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            GOLDEN FAIRY DUST & SUNLIT SPARKLES CANVAS (Silky 60fps ala MyMawaddah)
           ==================================================================== */}
        {isDoorOpen && <GoldenFairyDustCanvas />}

        {/* ====================================================================
            OPENED INVITATION CONTENT (Groom Side - Main Character)
           ==================================================================== */}
        <div className="relative z-10 flex flex-col">
          {/* ------------------------------------------------------------------
              SECTION 1: HERO COVER (Combined Intro Overlapped on Pelamin bg.jpg)
             ------------------------------------------------------------------ */}
          <section className="relative overflow-hidden pt-4 pb-2 text-center">
            <div className="relative mx-auto max-w-[390px] px-3">
              {/* Decorative Subtle Corner Accent */}
              <FloralCornerSVG className="pointer-events-none absolute -top-1 left-4 z-20 h-14 w-14 opacity-80" />
              <FloralCornerSVG className="pointer-events-none absolute -top-1 right-4 z-20 h-14 w-14 scale-x-[-1] opacity-80" />

              {/* CURVED GREENHOUSE ARCH WITH OVERLAPPED INTRO */}
              <div className="relative overflow-hidden rounded-t-[140px] rounded-b-[32px] border-[3px] border-white bg-[#FAF8F5] shadow-xl">
                {/* Pelamin Background Image */}
                <Image
                  src={weddingConfig.pelaminImageUrl}
                  alt={`Pelamin ${weddingConfig.groomShort} & ${weddingConfig.brideShort}`}
                  width={720}
                  height={1280}
                  className="block h-auto w-full object-cover"
                  priority
                />

                {/* Top Scrim Vignette for High-Contrast Readable Typography */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[58%] bg-gradient-to-b from-[#18220C]/85 via-[#18220C]/45 to-transparent"
                  aria-hidden="true"
                />

                {/* Overlapped Typographic Intro Layer (Staggered Zoom-In ala MyMawaddah) */}
                <div className="absolute inset-x-0 top-0 flex flex-col items-center px-4 pt-6 text-center">
                  {/* Curvy Pill Badge: WALIMATULURUS (Delay 100ms) */}
                  <div
                    style={{ transitionDelay: "100ms" }}
                    className={`inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/20 px-3.5 py-0.5 shadow-sm transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] transform-gpu ${
                      heroRevealed
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-8 scale-[0.85]"
                    }`}
                  >
                    <Sparkles className="h-3 w-3 text-[#F6DE98]" />
                    <span className="font-cinzel text-[10px] font-semibold tracking-[0.25em] text-[#FFFBF2]">
                      {t.headerTitle}
                    </span>
                  </div>

                  {/* Script Couple Names in radiant Champagne Gold / Ivory */}
                  <div className="mt-2.5">
                    {/* Groom Name (Delay 300ms) */}
                    <h1
                      style={{ transitionDelay: "300ms" }}
                      className={`font-script text-4xl leading-tight text-[#FFFDF7] drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] sm:text-5xl transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] transform-gpu ${
                        heroRevealed
                          ? "opacity-100 translate-y-0 scale-100"
                          : "opacity-0 translate-y-8 scale-[0.85]"
                      }`}
                    >
                      {weddingConfig.groomShort}
                    </h1>

                    {/* Ampersand: & (Delay 500ms) */}
                    <div
                      style={{ transitionDelay: "500ms" }}
                      className={`my-0.5 flex items-center justify-center gap-2.5 transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] transform-gpu ${
                        heroRevealed
                          ? "opacity-100 translate-y-0 scale-100"
                          : "opacity-0 translate-y-6 scale-[0.85]"
                      }`}
                    >
                      <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#F6DE98]/70" />
                      <span className="font-script text-xl text-[#F6DE98] drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">&</span>
                      <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#F6DE98]/70" />
                    </div>

                    {/* Bride Name (Delay 700ms) */}
                    <h1
                      style={{ transitionDelay: "700ms" }}
                      className={`font-script text-4xl leading-tight text-[#FFFDF7] drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] sm:text-5xl transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] transform-gpu ${
                        heroRevealed
                          ? "opacity-100 translate-y-0 scale-100"
                          : "opacity-0 translate-y-8 scale-[0.85]"
                      }`}
                    >
                      {weddingConfig.brideShort}
                    </h1>
                  </div>

                  {/* Date & Day Curvy Frosted Card (Delay 900ms) */}
                  <div
                    style={{ transitionDelay: "900ms" }}
                    className={`mt-2.5 inline-flex flex-col items-center rounded-2xl border border-white/40 bg-white/20 px-4 py-1.5 shadow-md transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] transform-gpu ${
                      heroRevealed
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-8 scale-[0.85]"
                    }`}
                  >
                    <p className="font-cinzel text-[10px] font-bold tracking-[0.22em] text-[#F6DE98]">
                      {weddingConfig.displayDay[lang].toUpperCase()}
                    </p>
                    <p className="font-serif-display text-base font-semibold tracking-widest text-[#FFFDF7] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                      {weddingConfig.displayDate[lang]}
                    </p>
                    <p className="font-serif-display text-[10px] italic text-[#E5ECCF]">
                      {weddingConfig.hijriDate[lang]}
                    </p>
                  </div>

                  {/* Venue Subline & Official Hashtag (Delay 1100ms & 1300ms) */}
                  <p
                    style={{ transitionDelay: "1100ms" }}
                    className={`font-cinzel mt-2 text-[10px] font-semibold tracking-wider text-[#FFFDF7] drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)] transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] transform-gpu ${
                      heroRevealed
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-8 scale-[0.85]"
                    }`}
                  >
                    {weddingConfig.venueName} • {weddingConfig.venueCity}
                  </p>
                  <div
                    style={{ transitionDelay: "1300ms" }}
                    className={`mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/95 px-3 py-0.5 shadow-md transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] transform-gpu ${
                      heroRevealed
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-8 scale-[0.85]"
                    }`}
                  >
                    <Sparkles className="h-2.5 w-2.5 text-[#C5A059]" />
                    <span className="font-cinzel text-[10px] font-bold tracking-wider text-[#35421A]">
                      {weddingConfig.hashtag}
                    </span>
                  </div>
                </div>

                {/* Bottom Soft Fade to White */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/40 to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Organic Curvy Wave transition to greeting */}
            <CurvyWaveDivider className="mt-4" fill="#FFFFFF" />
          </section>

          {/* ------------------------------------------------------------------
              SECTION 2: ISLAMIC GREETING & INVITATION (Parents Host)
             ------------------------------------------------------------------ */}
          <section className="relative -mt-1 bg-white px-5 pt-4 pb-8">
            <div className="mx-auto max-w-[380px] text-center">
              {/* Bismillah in Arabic calligraphy */}
              <ScrollReveal delayMs={0}>
                <p className="font-arabic text-2xl leading-relaxed text-[#364319]">
                  {weddingConfig.bismillahArabic}
                </p>

                <h2 className="font-serif-display mt-3 text-base font-medium tracking-wide text-[#495A24]">
                  {t.salamGreeting}
                </h2>
                <p className="font-serif-display text-xs italic text-stone-500">
                  {t.salamHeaderBismillah}
                </p>
              </ScrollReveal>

              {/* Tuan Rumah: Ibu Bapa Pengantin */}
              <ScrollReveal delayMs={150}>
                <div className="my-5 rounded-2xl border border-[#495A24]/15 bg-[#FAF8F5] p-4 text-center shadow-xs">
                  <p className="text-[11px] font-semibold tracking-wider text-[#495A24]/70 uppercase">
                    Tuan Rumah / Keluarga Pengantin Lelaki
                  </p>
                  <p className="font-serif-display mt-1 text-base font-semibold text-[#2F3C16]">
                    {weddingConfig.parentsHost.father}
                  </p>
                  <p className="font-serif-display text-sm font-semibold text-[#2F3C16]">
                    & {weddingConfig.parentsHost.mother}
                  </p>
                </div>
              </ScrollReveal>

              {/* Invitation wording (Groom's Side: Putera Kesayangan) */}
              <ScrollReveal delayMs={200}>
                <p className="font-body text-xs leading-relaxed text-stone-600">
                  {t.invitationCopy}
                </p>
              </ScrollReveal>

              {/* ============================================================
                  FULL COUPLE NAMES CARD (Requested in Item 1: Cursive Font!)
                 ============================================================ */}
              <ScrollReveal delayMs={250}>
                <div className="mt-6 rounded-3xl border border-[#495A24]/20 bg-gradient-to-b from-[#F7FAF2] to-[#FAF8F5] p-5 shadow-xs">
                  {/* Groom full name in Cursive */}
                  <div className="space-y-1">
                    <p className="font-cinzel text-[10px] font-bold tracking-widest text-[#495A24] uppercase">
                      Pengantin Lelaki / Putera Kesayangan
                    </p>
                    <p className="font-script text-3xl md:text-4xl font-normal text-[#2F3C16] leading-snug py-1">
                      <span className="block">{weddingConfig.groomFirstName}</span>
                      <span className="block text-2xl md:text-3xl text-[#2F3C16]/90 mt-0.5">
                        {weddingConfig.groomFatherName}
                      </span>
                    </p>
                    <p className="text-[11px] text-stone-500">
                      Putera kepada {weddingConfig.parentsHost.father} & {weddingConfig.parentsHost.mother}
                    </p>
                  </div>

                  {/* Romantic Divider */}
                  <div className="my-3 flex items-center justify-center gap-3">
                    <span className="h-[1px] w-14 bg-[#495A24]/20" />
                    <span className="font-script text-2xl text-[#C5A059]">&</span>
                    <span className="h-[1px] w-14 bg-[#495A24]/20" />
                  </div>

                  {/* Bride full name in Cursive */}
                  <div className="space-y-1">
                    <p className="font-cinzel text-[10px] font-bold tracking-widest text-[#495A24] uppercase">
                      Pengantin Perempuan / Pasangan Pilihan
                    </p>
                    <p className="font-script text-3xl md:text-4xl font-normal text-[#2F3C16] leading-snug py-1">
                      <span className="block">{weddingConfig.brideFirstName}</span>
                      <span className="block text-2xl md:text-3xl text-[#2F3C16]/90 mt-0.5">
                        {weddingConfig.brideFatherName}
                      </span>
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <CurvyWaveDivider className="mt-6 -mb-8" fill="#FAF8F5" />
          </section>

          {/* ------------------------------------------------------------------
              SECTION 3: ATURCARA / TENTATIF (Curvy Timeline)
             ------------------------------------------------------------------ */}
          <section className="relative px-5 pt-10 pb-8">
            <div className="mx-auto max-w-[380px]">
              {/* Section Header */}
              <ScrollReveal delayMs={0} className="text-center">
                <span className="font-cinzel inline-block rounded-full border border-[#495A24]/20 bg-white px-3.5 py-1 text-[10px] font-bold tracking-widest text-[#495A24] shadow-xs">
                  {t.itineraryBadge}
                </span>
                <h3 className="font-serif-display mt-2 text-2xl font-bold text-[#2F3C16]">
                  {t.itineraryTitle}
                </h3>
                <p className="font-serif-display text-xs text-stone-500">
                  {weddingConfig.timeRange[lang]}
                </p>
              </ScrollReveal>

              {/* Curvy Timeline Container */}
              <ScrollReveal delayMs={150}>
                <div className="relative mt-6 space-y-4 rounded-3xl border border-[#495A24]/15 bg-white p-6 shadow-xs">
                  {weddingConfig.itinerary.map((item, index) => (
                    <div key={index} className="relative flex items-start gap-4">
                      {/* Time Pill Badge */}
                      <div className="w-24 shrink-0">
                        <span className="font-cinzel inline-block rounded-full bg-[#495A24] px-2.5 py-1 text-center text-[10px] font-bold tracking-wider text-white shadow-xs">
                          {lang === "bm" ? item.timeBm : item.timeEn}
                        </span>
                      </div>

                      {/* Timeline vertical node */}
                      <div className="relative flex flex-col items-center self-stretch">
                        <div className="h-3 w-3 rounded-full border-2 border-[#495A24] bg-[#C5A059]" />
                        {index < weddingConfig.itinerary.length - 1 && (
                          <div className="my-1 w-[2px] grow bg-gradient-to-b from-[#495A24] to-[#495A24]/20" />
                        )}
                      </div>

                      {/* Activity Description */}
                      <div className="grow pb-3">
                        <p className="font-serif-display text-sm font-semibold text-[#2F3C16]">
                          {lang === "bm" ? item.activityBm : item.activityEn}
                        </p>
                      </div>
                    </div>
                  ))}

                  <div className="mt-4 border-t border-[#495A24]/10 pt-3 text-center">
                    <p className="text-[11px] text-stone-500">
                      Semoga majlis diberkati & berjalan dengan lancar.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* ------------------------------------------------------------------
              SECTION 4: EVENT DETAILS (Tarikh, Masa & Lokasi)
             ------------------------------------------------------------------ */}
          <section className="relative px-5 py-4">
            <div className="mx-auto max-w-[380px] rounded-3xl border border-[#495A24]/15 bg-white p-6 shadow-xs">
              <ScrollReveal delayMs={0} className="text-center">
                <span className="font-cinzel inline-block rounded-full border border-[#495A24]/20 bg-[#FAF8F5] px-3.5 py-1 text-[10px] font-bold tracking-widest text-[#495A24]">
                  {t.detailsBadge}
                </span>
                <h3 className="font-serif-display mt-2 text-2xl font-bold text-[#2F3C16]">
                  {t.detailsTitle}
                </h3>
              </ScrollReveal>

              <ScrollReveal delayMs={150} className="mt-5 space-y-4">
                {/* Date Box */}
                <div className="flex items-start gap-3 rounded-2xl bg-[#FAF8F5] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#495A24]/10 text-[#495A24]">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-cinzel text-[10px] font-bold tracking-wider text-stone-400">
                      {t.dateLabel}
                    </p>
                    <p className="font-serif-display text-base font-semibold text-[#2F3C16]">
                      {weddingConfig.displayDay[lang]}, {weddingConfig.displayDate[lang]}
                    </p>
                    <p className="text-xs text-stone-500">
                      {t.hijriPrefix} {weddingConfig.hijriDate[lang]}
                    </p>
                  </div>
                </div>

                {/* Time Box */}
                <div className="flex items-start gap-3 rounded-2xl bg-[#FAF8F5] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#495A24]/10 text-[#495A24]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-cinzel text-[10px] font-bold tracking-wider text-stone-400">
                      {t.timeLabel}
                    </p>
                    <p className="font-serif-display text-base font-semibold text-[#2F3C16]">
                      {weddingConfig.timeRange[lang]}
                    </p>
                  </div>
                </div>

                {/* Venue Box */}
                <div className="flex items-start gap-3 rounded-2xl bg-[#FAF8F5] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#495A24]/10 text-[#495A24]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="grow">
                    <p className="font-cinzel text-[10px] font-bold tracking-wider text-stone-400">
                      {t.venueLabel}
                    </p>
                    <p className="font-serif-display text-base font-semibold text-[#2F3C16]">
                      {weddingConfig.venueName}
                    </p>
                    <p className="text-xs text-stone-500">
                      {weddingConfig.venueAddress}
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Action Buttons for Venue */}
              <ScrollReveal delayMs={250}>
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <a
                    href={weddingConfig.wazeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full border border-[#495A24]/20 bg-[#FAF8F5] py-2.5 text-xs font-semibold text-[#364319] transition-colors hover:bg-stone-100 active:scale-98"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#495A24]" />
                    <span>{t.openWazeBtn}</span>
                  </a>

                  <a
                    href={weddingConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full bg-[#495A24] py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#364319] active:scale-98"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Google Maps</span>
                  </a>
                </div>

                <div className="mt-2.5">
                  <button
                    onClick={handleCopyAddress}
                    className="flex w-full items-center justify-center gap-1.5 rounded-full border border-dashed border-[#495A24]/30 bg-white py-2 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-50 active:scale-98"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">{t.copiedAddressMsg}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-stone-500" />
                        <span>{t.copyAddressBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* ------------------------------------------------------------------
              SECTION 5: COUNTDOWN TIMER (Curvy Rounded Boxes)
             ------------------------------------------------------------------ */}
          <section className="relative px-5 py-4">
            <ScrollReveal className="mx-auto max-w-[380px] rounded-3xl border border-[#495A24]/15 bg-white p-6 text-center shadow-xs">
              <span className="font-cinzel inline-block rounded-full border border-[#495A24]/20 bg-[#FAF8F5] px-3.5 py-1 text-[10px] font-bold tracking-widest text-[#495A24]">
                {t.countdownTitle}
              </span>

              {/* 4 Curvy Timer Boxes */}
              <div className="mt-4 grid grid-cols-4 gap-2">
                {[
                  { value: timeLeft.days, label: t.days },
                  { value: timeLeft.hours, label: t.hours },
                  { value: timeLeft.minutes, label: t.minutes },
                  { value: timeLeft.seconds, label: t.seconds },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-center rounded-2xl border border-[#495A24]/15 bg-[#FAF8F5] py-3 shadow-inner"
                  >
                    <span className="font-serif-display text-2xl font-bold text-[#2F3C16] md:text-3xl">
                      {String(item.value).padStart(2, "0")}
                    </span>
                    <span className="font-cinzel mt-0.5 text-[9px] font-semibold tracking-wider text-stone-500 uppercase">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Add to Calendar Shortcut */}
              <div className="mt-4 flex justify-center">
                <button
                  onClick={() => setActiveDrawer("calendar")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#495A24]/20 bg-white px-4 py-1.5 text-xs font-semibold text-[#495A24] shadow-xs transition-transform hover:scale-105 active:scale-95"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span>{t.drawerCalendarTitle}</span>
                </button>
              </div>
            </ScrollReveal>
          </section>

          {/* ------------------------------------------------------------------
              SECTION 6: DOA RESTU (Wedding Blessing)
             ------------------------------------------------------------------ */}
          <section className="relative px-5 py-4">
            <ScrollReveal className="mx-auto max-w-[380px] rounded-3xl border border-[#495A24]/15 bg-white p-6 text-center shadow-xs">
              <span className="font-cinzel inline-block rounded-full border border-[#495A24]/20 bg-[#FAF8F5] px-3.5 py-1 text-[10px] font-bold tracking-widest text-[#495A24]">
                {t.doaBadge}
              </span>

              {/* Arabic Doa */}
              <p className="font-arabic mt-4 text-xl leading-relaxed text-[#364319]">
                {weddingConfig.doaArabic}
              </p>

              {/* Translation */}
              <p className="font-serif-display mt-3 text-xs italic leading-relaxed text-stone-600">
                {lang === "bm"
                  ? weddingConfig.doaTranslation.bm
                  : weddingConfig.doaTranslation.en}
              </p>

              <div className="mt-4 flex items-center justify-center gap-2">
                <Heart className="h-3.5 w-3.5 fill-[#C5A059] text-[#C5A059]" />
                <span className="font-serif-display text-xs font-semibold text-[#495A24]">
                  {weddingConfig.groomShort} & {weddingConfig.brideShort}
                </span>
                <Heart className="h-3.5 w-3.5 fill-[#C5A059] text-[#C5A059]" />
              </div>
            </ScrollReveal>
          </section>

          {/* ------------------------------------------------------------------
              SECTION 7: GUESTBOOK & WISHES (Kehadiran & Titipan Doa)
              Target ID: #guestbook-section for smooth scroll from nav bar
             ------------------------------------------------------------------ */}
          <section id="guestbook-section" className="relative px-5 py-4 scroll-mt-6">
            <ScrollReveal className="mx-auto max-w-[380px] rounded-3xl border border-[#495A24]/15 bg-white p-6 shadow-xs">
              <div className="text-center">
                <span className="font-cinzel inline-block rounded-full border border-[#495A24]/20 bg-[#FAF8F5] px-3.5 py-1 text-[10px] font-bold tracking-widest text-[#495A24]">
                  {t.guestbookBadge}
                </span>
                <h3 className="font-serif-display mt-2 text-2xl font-bold text-[#2F3C16]">
                  {t.guestbookTitle}
                </h3>
              </div>

              {/* Attendance & Wish Counters */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                {/* Total Adults */}
                <div className="rounded-2xl border border-[#495A24]/10 bg-[#FAF8F5] p-2.5 text-center shadow-2xs">
                  <div className="mx-auto mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#495A24]/10 text-[#495A24]">
                    <Users className="h-3 w-3" />
                  </div>
                  <span className="font-serif-display text-lg font-bold text-[#2F3C16]">
                    {attendanceStats.totalAdults}
                  </span>
                  <p className="text-[9.5px] font-medium text-stone-500">
                    {t.totalAdultsLabel}
                  </p>
                </div>

                {/* Total Children */}
                <div className="rounded-2xl border border-[#495A24]/10 bg-[#FAF8F5] p-2.5 text-center shadow-2xs">
                  <div className="mx-auto mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#495A24]/10 text-[#495A24]">
                    <Baby className="h-3 w-3" />
                  </div>
                  <span className="font-serif-display text-lg font-bold text-[#2F3C16]">
                    {attendanceStats.totalChildren}
                  </span>
                  <p className="text-[9.5px] font-medium text-stone-500">
                    {t.totalChildrenLabel}
                  </p>
                </div>

                {/* Total Wishes */}
                <div className="rounded-2xl border border-[#495A24]/10 bg-[#FAF8F5] p-2.5 text-center shadow-2xs">
                  <div className="mx-auto mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#495A24]/10 text-[#495A24]">
                    <MessageSquareHeart className="h-3 w-3" />
                  </div>
                  <span className="font-serif-display text-lg font-bold text-[#2F3C16]">
                    {attendanceStats.totalWishes}
                  </span>
                  <p className="text-[9.5px] font-medium text-stone-500">
                    {t.totalWishesLabel}
                  </p>
                </div>
              </div>

              {/* Total Guests Overview Pill */}
              <div className="mt-2 text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#495A24]/5 px-3 py-0.5 text-[10px] font-medium text-[#495A24]">
                  <span>{t.totalGuestsBadge}:</span>
                  <strong className="font-bold">
                    {attendanceStats.totalPax} {t.peopleUnit}
                  </strong>
                </span>
              </div>

              {/* RSVP Call-to-action Button */}
              <div className="mt-4">
                <button
                  onClick={() => setActiveDrawer("rsvp")}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#5C0701] py-3 text-xs font-bold tracking-wider text-white shadow-xs transition-transform active:scale-95"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{t.rsvpMainCta}</span>
                </button>
                <p className="mt-2.5 text-center text-[10.5px] leading-relaxed font-medium text-stone-500 px-2">
                  <Clock className="inline h-3 w-3 text-[#C5A059] mr-1 -mt-0.5 align-middle" />
                  <span>{t.rsvpDeadlinePill}</span>
                </p>
              </div>

              {/* Recent Wishes List */}
              <div className="mt-5 border-t border-[#495A24]/10 pt-4">
                <p className="font-cinzel text-[11px] font-bold tracking-wider text-[#495A24] uppercase">
                  Titipan Ucapan Terkini
                </p>

                <div className="ucapan-scroll mt-3 max-h-60 space-y-2.5 overflow-y-auto pr-1">
                  {cleanWishes.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#495A24]/20 bg-[#FAF8F5]/80 p-5 text-center">
                      <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#495A24]/10 text-[#495A24]">
                        <MessageSquareHeart className="h-4 w-4 text-[#C5A059]" />
                      </div>
                      <p className="font-serif-display text-sm font-semibold text-[#2F3C16]">
                        {t.emptyWishesTitle}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-stone-500">
                        {t.emptyWishesSub}
                      </p>
                    </div>
                  ) : (
                    cleanWishes.map((w) => (
                      <div
                        key={w.id}
                        className="rounded-2xl border border-stone-100 bg-[#FAF8F5] p-3 text-left shadow-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif-display text-xs font-bold text-[#2F3C16]">
                            {w.name}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                              w.status === "hadir"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-stone-200 text-stone-700"
                            }`}
                          >
                            {w.status === "hadir" ? (
                              <>
                                {t.attendingBadge}{" "}
                                {w.adults !== undefined
                                  ? `(${w.adults} D${
                                      w.children ? `, ${w.children} K` : ""
                                    })`
                                  : w.pax
                                  ? `(${w.pax} ${t.paxUnit})`
                                  : ""}
                              </>
                            ) : (
                              t.notAttendingBadge
                            )}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-stone-600">
                          {w.wish}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </ScrollReveal>
          </section>

          {/* ------------------------------------------------------------------
              SECTION 8: FOOTER (Couple Credit & Hashtag)
             ------------------------------------------------------------------ */}
          <footer className="mt-6 px-4 pb-12 text-center">
            <ScrollReveal delayMs={0}>
              <p className="font-cinzel text-xs font-bold tracking-[0.25em] text-[#495A24]">
                {weddingConfig.hashtag}
              </p>
              <p className="font-script mt-2 text-3xl text-[#C5A059]">
                {weddingConfig.groomShort} & {weddingConfig.brideShort}
              </p>
              <p className="mt-2 text-[10px] text-stone-400">
                {t.footerCredit}
              </p>
              <div className="mt-4 flex flex-col items-center gap-2">
                <span className="mb-1 h-[1px] w-10 bg-[#495A24]/15" />
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-50/90 px-2.5 py-0.5 text-[9px] font-semibold tracking-wider text-amber-800 uppercase">
                  Public Showcase Demo • Sample Data
                </span>
                <a
                  href="https://thisguysolve.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-[#495A24]/15 bg-white/75 px-3.5 py-1.5 text-[10px] tracking-wide text-stone-500 shadow-2xs backdrop-blur-xs transition-all hover:border-[#495A24]/35 hover:bg-white hover:text-[#2F3C16] active:scale-95"
                >
                  <span>{t.craftedByLabel}</span>
                  <span className="font-semibold text-[#495A24] underline decoration-[#C5A059]/60 underline-offset-2 group-hover:text-[#2F3C16]">
                    thisguysolve.com
                  </span>
                  <ExternalLink className="h-2.5 w-2.5 text-[#C5A059] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </ScrollReveal>
          </footer>
        </div>

        {/* ====================================================================
            CURVY 5-COLUMN BALANCED BOTTOM DOCK (RSVP DEAD CENTER AT 50%!)
            [ Hubungi (20%) | Kalendar (20%) | RSVP (20% CENTER) | Ucapan (20%) | Lokasi (20%) ]
           ==================================================================== */}
        <div className="fixed bottom-0 left-0 right-0 z-30 mx-auto max-w-[430px] px-3 pb-3">
          <nav
            aria-label="Navigasi Pantas Jemputan"
            className="grid grid-cols-5 items-center rounded-2xl border border-white/10 bg-[#5C0701] py-2 shadow-[0_8px_25px_rgba(92,7,1,0.35)]"
          >
            {/* Col 1: Hubungi */}
            <button
              onClick={() => setActiveDrawer("call")}
              className="flex flex-col items-center justify-center gap-1 text-white/90 active:scale-95"
            >
              <Phone className="h-4 w-4" />
              <span className="text-[10px] font-medium tracking-tight">
                {t.navCall}
              </span>
            </button>

            {/* Col 2: Kalendar */}
            <button
              onClick={() => setActiveDrawer("calendar")}
              className="flex flex-col items-center justify-center gap-1 text-white/90 active:scale-95"
            >
              <Calendar className="h-4 w-4" />
              <span className="text-[10px] font-medium tracking-tight">
                {t.navCalendar}
              </span>
            </button>

            {/* Col 3: RSVP (EXACT 50% CENTER FAB) */}
            <button
              onClick={() => setActiveDrawer("rsvp")}
              className="relative -mt-4 flex flex-col items-center justify-center gap-1 active:scale-95"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#495A24] text-white shadow-md">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <span className="text-[10px] font-bold tracking-tight text-white">
                RSVP
              </span>
            </button>

            {/* Col 4: Ucapan (Guestbook Shortcut) */}
            <button
              onClick={() => {
                const el = document.getElementById("guestbook-section");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                } else {
                  setActiveDrawer("rsvp");
                }
              }}
              className="flex flex-col items-center justify-center gap-1 text-white/90 active:scale-95"
            >
              <MessageSquareHeart className="h-4 w-4" />
              <span className="text-[10px] font-medium tracking-tight">
                {t.navWishes}
              </span>
            </button>

            {/* Col 5: Lokasi */}
            <button
              onClick={() => setActiveDrawer("location")}
              className="flex flex-col items-center justify-center gap-1 text-white/90 active:scale-95"
            >
              <MapPin className="h-4 w-4" />
              <span className="text-[10px] font-medium tracking-tight">
                {t.navLocation}
              </span>
            </button>
          </nav>
        </div>

        {/* ====================================================================
            CURVY BOTTOM DRAWERS (Snappy 200ms, Zero-Lag, Hardware-Accelerated)
           ==================================================================== */}

        {/* Backdrop for open drawer */}
        {activeDrawer && (
          <div
            className="fixed inset-0 z-40 bg-black/40 transition-opacity duration-200"
            onClick={() => setActiveDrawer(null)}
          />
        )}

        {/* DRAWER 1: HUBUNGI (Contacts) */}
        <div
          className={`fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-[430px] rounded-t-[32px] border-t border-stone-200 bg-white p-6 shadow-2xl transition-transform duration-200 ease-out will-change-transform ${
            activeDrawer === "call" ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-stone-300" />
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div>
              <p className="text-[10px] font-bold tracking-wider text-[#495A24] uppercase">
                {t.drawerCallSub}
              </p>
              <h4 className="font-serif-display text-xl font-bold text-[#2F3C16]">
                {t.drawerCallTitle}
              </h4>
            </div>
            <button
              onClick={() => setActiveDrawer(null)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 active:scale-90"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            <p className="rounded-xl border border-amber-200/70 bg-amber-50 px-3 py-2 text-[11px] text-amber-800">
              {lang === "bm"
                ? "Mod Demo: Nombor telefon di bawah adalah nombor contoh sahaja."
                : "Demo Mode: Contact numbers below are sample placeholders only."}
            </p>
            {weddingConfig.contacts.map((contact, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-2xl border border-stone-100 bg-[#FAF8F5] p-3.5 shadow-xs"
              >
                <div>
                  <p className="font-serif-display text-sm font-bold text-[#2F3C16]">
                    {contact.name}
                  </p>
                  <p className="text-xs text-stone-500">
                    {lang === "bm" ? contact.roleBm : contact.roleEn}
                  </p>
                  <p className="font-mono text-xs font-semibold text-[#495A24]">
                    {contact.displayPhone}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/${contact.phone}?text=${encodeURIComponent(
                      `${t.waPreText}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xs transition-transform active:scale-95"
                  >
                    <MessageSquareHeart className="h-4 w-4" />
                  </a>
                  <a
                    href={`tel:${contact.phone}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#495A24] text-white shadow-xs transition-transform active:scale-95"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DRAWER 2: KALENDAR (Save the date) */}
        <div
          className={`fixed bottom-0 left-0 right-0 z-50 mx-auto max-h-[85vh] max-w-[430px] overflow-y-auto rounded-t-[32px] border-t border-stone-200 bg-white p-6 shadow-2xl transition-transform duration-200 ease-out will-change-transform ${
            activeDrawer === "calendar" ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-stone-300" />
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div>
              <p className="text-[10px] font-bold tracking-wider text-[#495A24] uppercase">
                {t.drawerCalendarSub}
              </p>
              <h4 className="font-serif-display text-xl font-bold text-[#2F3C16]">
                {t.drawerCalendarTitle}
              </h4>
            </div>
            <button
              onClick={() => setActiveDrawer(null)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 active:scale-90"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {/* Wedding Invitation Official Poster */}
            <div className="relative overflow-hidden rounded-2xl border border-[#495A24]/15 bg-[#FAF8F5] shadow-xs">
              <Image
                src={weddingConfig.posterImageUrl}
                alt={`Poster Jemputan Walimatulurus ${weddingConfig.groomShort} & ${weddingConfig.brideShort}`}
                width={960}
                height={960}
                className="h-auto w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] p-4 text-center">
              <p className="font-serif-display text-base font-bold text-[#2F3C16]">
                {weddingConfig.displayDay[lang]}, {weddingConfig.displayDate[lang]}
              </p>
              <p className="text-xs text-stone-500">
                {weddingConfig.timeRange[lang]}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#495A24]">
                {weddingConfig.venueName}, {weddingConfig.venueCity}
              </p>
            </div>

            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#495A24] py-3 text-xs font-semibold text-white shadow-xs transition-transform active:scale-98"
            >
              <ExternalLink className="h-4 w-4" />
              <span>{t.saveGoogleCal}</span>
            </a>

            <button
              onClick={handleDownloadIcs}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#495A24]/30 bg-white py-3 text-xs font-semibold text-[#364319] transition-transform active:scale-98"
            >
              <Calendar className="h-4 w-4 text-[#495A24]" />
              <span>{t.saveAppleCal}</span>
            </button>
          </div>
        </div>

        {/* DRAWER 3: RSVP & WISHES */}
        <div
          className={`fixed bottom-0 left-0 right-0 z-50 mx-auto max-h-[85vh] max-w-[430px] overflow-y-auto rounded-t-[32px] border-t border-stone-200 bg-white p-6 shadow-2xl transition-transform duration-200 ease-out will-change-transform ${
            activeDrawer === "rsvp" ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-stone-300" />
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div>
              <p className="text-[10px] font-bold tracking-wider text-[#495A24] uppercase">
                {t.drawerRsvpSub}
              </p>
              <h4 className="font-serif-display text-xl font-bold text-[#2F3C16]">
                {t.drawerRsvpTitle}
              </h4>
            </div>
            <button
              onClick={() => setActiveDrawer(null)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 active:scale-90"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {submitSuccess ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h5 className="font-serif-display mt-3 text-lg font-bold text-[#2F3C16]">
                {t.thankYouTitle}
              </h5>
              <p className="mt-1 text-xs text-stone-500">{t.thankYouSub}</p>
            </div>
          ) : showWishPrompt ? (
            /* Prompt: Submit without wish confirmation modal */
            <div className="py-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#495A24]/20 bg-[#FAF8F5] text-[#495A24]">
                <MessageSquare className="h-6 w-6 text-[#C5A059]" />
              </div>
              <h5 className="font-serif-display mt-3 text-lg font-bold text-[#2F3C16]">
                {t.rsvpConfirmModalTitle}
              </h5>
              <p className="mt-1.5 px-3 text-xs leading-relaxed text-stone-600">
                {t.rsvpConfirmModalMsg}
              </p>
              <div className="mt-5 space-y-2">
                <button
                  type="button"
                  onClick={() => handleRsvpSubmit(undefined, true)}
                  disabled={isSubmitting}
                  className="w-full cursor-pointer rounded-full bg-[#495A24] py-3 text-xs font-bold text-white shadow-xs transition-transform active:scale-98"
                >
                  {t.rsvpConfirmYes}
                </button>
                <button
                  type="button"
                  onClick={() => setShowWishPrompt(false)}
                  className="w-full cursor-pointer rounded-full border border-stone-200 bg-white py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 active:scale-98"
                >
                  {t.rsvpConfirmNo}
                </button>
              </div>
            </div>
          ) : isRsvpClosed ? (
            /* Mode B: RSVP attendance closed (Event Concluded) - Wishes stay open! */
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-center">
                <Clock className="mx-auto mb-1.5 h-6 w-6 text-amber-700" />
                <p className="text-xs font-semibold leading-relaxed text-amber-900">
                  {t.rsvpClosedNotice}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-amber-800/80">
                  {t.rsvpClosedSub}
                </p>
              </div>

              {/* Wish Only Form */}
              <form onSubmit={handleWishOnlySubmit} className="space-y-4">
                {validationError && (
                  <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 animate-in fade-in">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                    <span className="leading-relaxed">{validationError}</span>
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-[#2F3C16]">
                    {t.guestNameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={t.guestNamePlaceholder}
                    value={rsvpForm.name}
                    onChange={(e) => {
                      setRsvpForm({ ...rsvpForm, name: e.target.value });
                      if (validationError) setValidationError(null);
                    }}
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FAF8F5] px-3.5 py-2.5 text-xs text-stone-800 focus:border-[#495A24] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2F3C16]">
                    {t.wishLabel}
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder={t.wishPlaceholder}
                    value={rsvpForm.wish}
                    onChange={(e) => {
                      setRsvpForm({ ...rsvpForm, wish: e.target.value });
                      if (validationError) setValidationError(null);
                    }}
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FAF8F5] px-3.5 py-2 text-xs text-stone-800 focus:border-[#495A24] focus:outline-hidden"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cursor-pointer rounded-full bg-[#495A24] py-3 text-xs font-bold tracking-wider text-white shadow-xs transition-transform active:scale-98 disabled:opacity-50"
                >
                  {isSubmitting ? t.submittingBtn : t.submitWishOnlyBtn}
                </button>
              </form>
            </div>
          ) : savedRsvp && !isEditingRsvp ? (
            /* Mode C: Recognized Guest (Smart Lock with Edit option) */
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl border border-[#495A24]/20 bg-gradient-to-b from-[#F7FAF2] to-[#FAF8F5] p-5 text-center shadow-xs">
                <span className="font-cinzel text-[10px] font-bold tracking-widest text-[#495A24] uppercase">
                  {t.rsvpRecognizedTitle}
                </span>

                <div className="mt-3 flex justify-center">
                  {savedRsvp.status === "hadir" ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-4 py-1 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      <span>
                        {t.rsvpStatusAttending} (
                        {savedRsvp.adults !== undefined
                          ? `${savedRsvp.adults} ${t.totalAdultsLabel}${
                              savedRsvp.children
                                ? `, ${savedRsvp.children} ${t.totalChildrenLabel}`
                                : ""
                            }`
                          : `${savedRsvp.pax} ${t.peopleUnit}`}
                        )
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-4 py-1 text-xs font-bold text-stone-700">
                      <span>{t.rsvpStatusNotAttending}</span>
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-1.5 border-t border-stone-200/60 pt-3 text-left text-xs text-stone-700">
                  <p>
                    <strong className="text-[#2F3C16]">Nama:</strong>{" "}
                    {savedRsvp.name}
                  </p>
                  {savedRsvp.phone && (
                    <p>
                      <strong className="text-[#2F3C16]">Telefon:</strong>{" "}
                      {savedRsvp.phone}
                    </p>
                  )}
                  {savedRsvp.wish ? (
                    <p className="pt-1 italic text-stone-600">
                      <strong className="not-italic text-[#2F3C16]">Ucapan:</strong>{" "}
                      &ldquo;{savedRsvp.wish}&rdquo;
                    </p>
                  ) : (
                    <p className="pt-1 italic text-stone-400">
                      Tiada ucapan disertakan.
                    </p>
                  )}
                </div>
              </div>

              {!isRsvpClosed && (
                <div className="space-y-2">
                  <p className="text-center text-[11px] leading-relaxed text-stone-500 px-2">
                    <Clock className="inline h-3.5 w-3.5 text-[#C5A059] mr-1 -mt-0.5 align-middle" />
                    <span>{t.rsvpRecognizedEditNotice}</span>
                  </p>
                  <button
                    type="button"
                    onClick={handleStartEditRsvp}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#495A24]/30 bg-white py-3 text-xs font-semibold text-[#364319] shadow-xs transition-transform active:scale-98"
                  >
                    <Edit3 className="h-4 w-4 text-[#495A24]" />
                    <span>{t.rsvpEditBtn}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Mode D: Normal Interactive RSVP Form (or Editing Mode) */
            <form onSubmit={(e) => handleRsvpSubmit(e, false)} className="mt-4 space-y-4">
              {/* RSVP Cutoff & Wishes Reminder Notice */}
              <div className="flex items-start gap-2.5 rounded-2xl border border-[#C5A059]/30 bg-[#FAF8F5] p-3 text-xs text-stone-600 shadow-2xs">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
                <p className="text-[11px] leading-relaxed">
                  {t.rsvpDrawerNotice}
                </p>
              </div>

              {isEditingRsvp && (
                <div className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-900">
                  <span>Sedang mengemaskini maklumat kehadiran</span>
                  <button
                    type="button"
                    onClick={() => setIsEditingRsvp(false)}
                    className="cursor-pointer font-semibold text-amber-700 underline"
                  >
                    Batal
                  </button>
                </div>
              )}

              {/* Automated Validation & Anti-Spam Notice */}
              {validationError && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 animate-in fade-in">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <span className="leading-relaxed">{validationError}</span>
                </div>
              )}

              {/* Invisible Honeypot Trap (Traps Automated Bots) */}
              <div
                className="absolute -z-10 h-0 w-0 overflow-hidden opacity-0 pointer-events-none"
                aria-hidden="true"
              >
                <label htmlFor="website_url">Website</label>
                <input
                  type="text"
                  id="website_url"
                  name="website_url"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2F3C16]">
                  {t.guestNameLabel}
                </label>
                <input
                  type="text"
                  required
                  placeholder={t.guestNamePlaceholder}
                  value={rsvpForm.name}
                  onChange={(e) => {
                    setRsvpForm({ ...rsvpForm, name: e.target.value });
                    if (validationError) setValidationError(null);
                  }}
                  className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FAF8F5] px-3.5 py-2.5 text-xs text-stone-800 focus:border-[#495A24] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2F3C16]">
                  {t.attendanceStatusLabel}
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRsvpForm({ ...rsvpForm, status: "hadir" })}
                    className={`cursor-pointer rounded-xl py-2 text-xs font-semibold transition-all ${
                      rsvpForm.status === "hadir"
                        ? "bg-[#495A24] text-white shadow-xs"
                        : "border border-stone-200 bg-[#FAF8F5] text-stone-600"
                    }`}
                  >
                    {t.optionAttending}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setRsvpForm({ ...rsvpForm, status: "tidak_hadir" })
                    }
                    className={`cursor-pointer rounded-xl py-2 text-xs font-semibold transition-all ${
                      rsvpForm.status === "tidak_hadir"
                        ? "bg-[#5C0701] text-white shadow-xs"
                        : "border border-stone-200 bg-[#FAF8F5] text-stone-600"
                    }`}
                  >
                    {t.optionNotAttending}
                  </button>
                </div>
              </div>

              {rsvpForm.status === "hadir" && (
                <div className="rounded-2xl border border-stone-200/90 bg-[#FAF8F5] p-3.5 shadow-2xs">
                  {/* Row 1: Adults */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#2F3C16]">
                        {t.adultsLabel}
                      </p>
                      <p className="text-[10.5px] text-stone-500">
                        {t.adultsSubLabel}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setRsvpForm((prev) => {
                            const newAdults = Math.max(1, prev.adults - 1);
                            return {
                              ...prev,
                              adults: newAdults,
                              pax: newAdults + prev.children,
                            };
                          })
                        }
                        disabled={rsvpForm.adults <= 1}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 shadow-2xs transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
                        aria-label="Kurangkan dewasa"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>

                      <span className="w-5 text-center text-sm font-bold text-[#2F3C16]">
                        {rsvpForm.adults}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setRsvpForm((prev) => {
                            const newAdults = Math.min(20, prev.adults + 1);
                            return {
                              ...prev,
                              adults: newAdults,
                              pax: newAdults + prev.children,
                            };
                          })
                        }
                        disabled={rsvpForm.adults >= 20}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 shadow-2xs transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
                        aria-label="Tambah dewasa"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Elegant Divider */}
                  <div className="my-3 border-t border-stone-200/60" />

                  {/* Row 2: Children */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#2F3C16]">
                        {t.childrenLabel}
                      </p>
                      <p className="text-[10.5px] text-stone-500">
                        {t.childrenSubLabel}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setRsvpForm((prev) => {
                            const newChildren = Math.max(0, prev.children - 1);
                            return {
                              ...prev,
                              children: newChildren,
                              pax: prev.adults + newChildren,
                            };
                          })
                        }
                        disabled={rsvpForm.children <= 0}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 shadow-2xs transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
                        aria-label="Kurangkan kanak-kanak"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>

                      <span className="w-5 text-center text-sm font-bold text-[#2F3C16]">
                        {rsvpForm.children}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setRsvpForm((prev) => {
                            const newChildren = Math.min(20, prev.children + 1);
                            return {
                              ...prev,
                              children: newChildren,
                              pax: prev.adults + newChildren,
                            };
                          })
                        }
                        disabled={rsvpForm.children >= 20}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 shadow-2xs transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
                        aria-label="Tambah kanak-kanak"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Summary Subtitle */}
                  <div className="mt-2.5 pt-2 border-t border-dashed border-stone-200/80 flex items-center justify-between text-[11px] text-stone-500">
                    <span>{t.totalGuestsBadge}:</span>
                    <span className="font-semibold text-[#495A24]">
                      {rsvpForm.adults + rsvpForm.children} {t.peopleUnit}
                    </span>
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-[#2F3C16]">
                    {t.wishLabel}
                  </label>
                  <span className="text-[10px] text-stone-400">Pilihan</span>
                </div>
                <textarea
                  rows={3}
                  placeholder={t.wishPlaceholder}
                  value={rsvpForm.wish}
                  onChange={(e) => {
                    setRsvpForm({ ...rsvpForm, wish: e.target.value });
                    if (validationError) setValidationError(null);
                  }}
                  className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FAF8F5] px-3.5 py-2 text-xs text-stone-800 focus:border-[#495A24] focus:outline-hidden"
                />
                <p className="mt-1 text-[10px] text-stone-500">
                  {t.rsvpOptionalWishHint}
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer rounded-full bg-[#5C0701] py-3 text-xs font-bold tracking-wider text-white shadow-xs transition-transform active:scale-98 disabled:opacity-50"
              >
                {isSubmitting
                  ? t.submittingBtn
                  : isEditingRsvp
                  ? "Simpan Perubahan"
                  : t.submitBtn}
              </button>
            </form>
          )}
        </div>

        {/* DRAWER 4: LOKASI */}
        <div
          className={`fixed bottom-0 left-0 right-0 z-50 mx-auto max-h-[85vh] max-w-[430px] overflow-y-auto rounded-t-[32px] border-t border-stone-200 bg-white p-6 shadow-2xl transition-transform duration-200 ease-out will-change-transform ${
            activeDrawer === "location" ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-stone-300" />
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div>
              <p className="text-[10px] font-bold tracking-wider text-[#495A24] uppercase">
                {t.drawerLocationSub}
              </p>
              <h4 className="font-serif-display text-xl font-bold text-[#2F3C16]">
                {t.drawerLocationTitle}
              </h4>
            </div>
            <button
              onClick={() => setActiveDrawer(null)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 active:scale-90"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {/* Hall Photo Card */}
            <div className="relative overflow-hidden rounded-2xl border border-[#495A24]/15 bg-stone-50 shadow-xs">
              <Image
                src={weddingConfig.hallImageUrl}
                alt={`${weddingConfig.venueName}, ${weddingConfig.venueCity}`}
                width={960}
                height={536}
                className="h-auto w-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-2 left-2 rounded-md bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-xs">
                {weddingConfig.venueName} • {weddingConfig.venueCity}
              </div>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] p-4 text-center">
              <p className="font-serif-display text-base font-bold text-[#2F3C16]">
                {weddingConfig.venueName}
              </p>
              <p className="mt-1 text-xs text-stone-500">
                {weddingConfig.venueAddress}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={weddingConfig.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-[#495A24]/30 bg-white py-3 text-xs font-semibold text-[#364319] shadow-xs transition-transform active:scale-98"
              >
                <Navigation className="h-4 w-4 text-[#495A24]" />
                <span>{t.openWazeBtn}</span>
              </a>

              <a
                href={weddingConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#495A24] py-3 text-xs font-semibold text-white shadow-xs transition-transform active:scale-98"
              >
                <MapPin className="h-4 w-4" />
                <span>Google Maps</span>
              </a>
            </div>

            <button
              onClick={handleCopyAddress}
              className="flex w-full items-center justify-center gap-1.5 rounded-full border border-dashed border-[#495A24]/30 bg-[#FAF8F5] py-2.5 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-100 active:scale-98"
            >
              {copiedAddress ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">{t.copiedAddressMsg}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-stone-500" />
                  <span>{t.copyAddressBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
