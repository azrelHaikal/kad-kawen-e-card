// ============================================================================
// AUTOMATED ANTI-SPAM & PROFANITY MODERATION ENGINE
// For Wedding E-Card Invitations (BM, Dialek Negeri, Indo & English)
// ============================================================================

// 1. Standard Malay Profanities, Slurs & Insults
export const MALAY_STANDARD_BLACKLIST = [
  "babi",
  "bab1",
  "anjing",
  "4njing",
  "sial",
  "si4l",
  "celaka",
  "cilaka",
  "keparat",
  "bangsat",
  "bodoh",
  "b0d0h",
  "gampang",
  "barua",
  "mampus",
  "m4mpus",
  "sundal",
  "sund4l",
  "haramjadah",
  "anakharam",
  "jadah",
  "bangkai",
];

// 2. Malay Anatomy & Vulgar Sexual Terms
export const MALAY_ANATOMY_SEXUAL = [
  "puki",
  "puk1",
  "pukimak",
  "pukima",
  "kimak",
  "k1mak",
  "pantat",
  "pant4t",
  "kote",
  "k0te",
  "konek",
  "k0nek",
  "pelir",
  "p3lir",
  "butoh",
  "butuh",
  "bvt0h",
  "pepek",
  "p3p3k",
  "cipap",
  "c1pap",
  "burit",
  "bur1t",
  "jubur",
  "tetek",
  "tet3k",
  "kopek",
  "k0pek",
  "kelentit",
  "klentit",
  "kelent1t",
  "bontot",
  "b0nt0t",
  "melancap",
  "lancap",
  "onani",
  "rogol",
  "r0gol",
  "pelacur",
  "sontot",
  "s0ntot",
  "bogel",
  "telanjang",
];

// 3. Regional Dialect Slangs Across Malaysian States (Negeri)
export const MALAYSIAN_NEGERI_SLANGS = [
  // Utara (Kedah / Penang / Perlis / Perak Utara)
  "punqoq",
  "pungkoq",
  "pungkok",
  "palat",
  "lahabau",
  "hanam",
  "kawaq",

  // Pantai Timur (Kelantan / Terengganu / Pahang)
  "natang",
  "natangberuk",
  "nate",
  "pokpepek",
  "toqoi",
  "toqoq",

  // Selatan (Melaka / Johor / N.Sembilan)
  "hawau",

  // Sabah & Sarawak
  "palui",
  "bengap",
  "bengong",

  // Chinese & Indian Malaysian Vulgar Slangs
  "cibai",
  "c1ba1",
  "cheebai",
  "cb",
  "sohai",
  "s0hai",
  "lancau",
  "lanjiau",
  "lanjao",
  "lanjiao",
  "pundek",
  "pund3k",
  "punde",
];

// 4. Famous Indonesian Vulgar Slangs & Profanities
export const INDONESIAN_BLACKLIST = [
  "kontol",
  "k0ntol",
  "kntl",
  "memek",
  "m3m3k",
  "jembut",
  "j3mbut",
  "ngentot",
  "ngent0t",
  "entot",
  "ngewe",
  "pantek",
  "pant3k",
  "goblok",
  "g0blok",
  "tolol",
  "t0lol",
  "bego",
  "bajingan",
  "b4jingan",
  "lonte",
  "l0nte",
  "jablay",
  "itil",
  "toket",
  "t0ket",
  "cukimai",
  "perek",
  "bispak",
  "kampret",
  "asu",
];

// 5. Prohibited English Profanities, Slurs & Vulgar Terms
export const ENGLISH_BLACKLIST = [
  "fuck",
  "fucker",
  "fucking",
  "fck",
  "fuk",
  "sex",
  "seks",
  "condom",
  "kondom",
  "porn",
  "porno",
  "bitch",
  "dick",
  "pussy",
  "vagina",
  "penis",
  "cunt",
  "asshole",
  "bastard",
  "shit",
  "nude",
  "nudes",
  "dildo",
  "boobs",
  "whore",
  "slut",
  "blowjob",
  "masturbate",
  "tit",
  "tits",
];

// Combined Master Blacklist
export const ALL_PROHIBITED_WORDS = [
  ...MALAY_STANDARD_BLACKLIST,
  ...MALAY_ANATOMY_SEXUAL,
  ...MALAYSIAN_NEGERI_SLANGS,
  ...INDONESIAN_BLACKLIST,
  ...ENGLISH_BLACKLIST,
];

// 3. Known Keyboard Mash / Gibberish Patterns
const GIBBERISH_PATTERNS = [
  "asdf",
  "qwerty",
  "zxcv",
  "12345",
  "test123",
  "testing",
  "hahaha",
  "jajaja",
];

/**
 * Normalizes user text for robust profanity pattern matching:
 * - Lowers case
 * - Translates leetspeak digits & symbols to standard letters
 * - Collapses spaced-out words (e.g., 'b a b i' -> 'babi')
 * - Collapses repeated letters (e.g., 'baaaaabiiii' -> 'babi')
 */
export function normalizeText(text: string): { normalized: string; collapsed: string } {
  if (!text) return { normalized: "", collapsed: "" };

  let clean = text.toLowerCase();

  // Common leetspeak substitutions
  clean = clean
    .replace(/[@4]/g, "a")
    .replace(/[1!|]/g, "i")
    .replace(/[3]/g, "e")
    .replace(/[0]/g, "o")
    .replace(/[$5]/g, "s")
    .replace(/[7]/g, "t")
    .replace(/[8]/g, "b")
    .replace(/[+]/g, "t");

  // Remove spaces between single characters (e.g. "b a b i" -> "babi", "f u c k" -> "fuck")
  const noSpacedChars = clean.replace(/\b([a-z])\s+([a-z])\s+([a-z])\b/g, "$1$2$3");

  // Strip all non-alphanumeric except spaces for basic check
  const wordsOnly = clean.replace(/[^a-z0-9\s]/g, "");

  // Collapse consecutive repeated letters (e.g. "fuuuuck" -> "fuck", "baaaabbbiii" -> "babi")
  const collapsed = wordsOnly.replace(/(.)\1{2,}/g, "$1$1").replace(/(.)\1+/g, "$1");

  return {
    normalized: wordsOnly,
    collapsed,
  };
}

/**
 * Checks if a string contains any blacklisted words (exact or leetspeak).
 */
export function containsProfanity(text: string): { hasProfanity: boolean; matchedWord?: string } {
  if (!text || !text.trim()) return { hasProfanity: false };

  const { normalized, collapsed } = normalizeText(text);
  const words = normalized.split(/\s+/);
  const collapsedWords = collapsed.split(/\s+/);

  const combinedBlacklist = ALL_PROHIBITED_WORDS;

  for (const badWord of combinedBlacklist) {
    // 1. Direct word check in tokens
    if (words.includes(badWord) || collapsedWords.includes(badWord)) {
      return { hasProfanity: true, matchedWord: badWord };
    }

    // 2. Substring check if word is long enough (>= 4 chars) to prevent false positives
    // 'nate' is restricted to token/boundary check to avoid innocent substring matches (e.g. 'passionate')
    if (badWord.length >= 4 && badWord !== "nate") {
      if (normalized.includes(badWord) || collapsed.includes(badWord)) {
        return { hasProfanity: true, matchedWord: badWord };
      }
    }
  }

  // 3. Exact regex check with word boundaries on original text
  for (const badWord of combinedBlacklist) {
    const regex = new RegExp(`\\b${badWord}\\b`, "i");
    if (regex.test(text)) {
      return { hasProfanity: true, matchedWord: badWord };
    }
  }

  return { hasProfanity: false };
}

/**
 * Validates guest name to detect obvious fake names, single letters, or keyboard mashing.
 */
export function validateGuestName(name: string): { isValid: boolean; message?: string } {
  const trimmed = name.trim();

  // Length checks
  if (trimmed.length < 3) {
    return {
      isValid: false,
      message: "Nama mestilah sekurang-kurangnya 3 huruf.",
    };
  }

  if (trimmed.length > 50) {
    return {
      isValid: false,
      message: "Nama terlalu panjang (maksimum 50 huruf).",
    };
  }

  // Must contain at least 2 alphabetic characters
  const alphaChars = (trimmed.match(/[a-zA-Z]/g) || []).length;
  if (alphaChars < 2) {
    return {
      isValid: false,
      message: "Sila masukkan nama tetamu yang sah.",
    };
  }

  // Check for repetitive single characters like "aaaaaa", "xxxxxxx"
  if (/^(.)\1{4,}$/i.test(trimmed)) {
    return {
      isValid: false,
      message: "Nama mengandungi huruf berulang yang tidak sah.",
    };
  }

  // Check for common keyboard mashing
  const lower = trimmed.toLowerCase();
  for (const mash of GIBBERISH_PATTERNS) {
    if (lower === mash || lower.startsWith(mash)) {
      return {
        isValid: false,
        message: "Sila masukkan nama tetamu yang sah.",
      };
    }
  }

  // Check for profanity in name
  const profanityCheck = containsProfanity(trimmed);
  if (profanityCheck.hasProfanity) {
    return {
      isValid: false,
      message: "Nama mengandungi perkataan yang tidak dibenarkan.",
    };
  }

  return { isValid: true };
}

/**
 * Rate Limiting Helper (Device Cooldown):
 * Prevents rapid-fire spamming by enforcing a 60-second cooldown per browser.
 */
const RATE_LIMIT_KEY = "ekad_last_rsvp_timestamp";
const COOLDOWN_SECONDS = 60;

export function checkRateLimit(): { isAllowed: boolean; remainingSeconds?: number } {
  if (typeof window === "undefined") return { isAllowed: true };

  const lastTimeStr = localStorage.getItem(RATE_LIMIT_KEY);
  if (!lastTimeStr) return { isAllowed: true };

  const lastTime = parseInt(lastTimeStr, 10);
  if (isNaN(lastTime)) return { isAllowed: true };

  const elapsedSeconds = Math.floor((Date.now() - lastTime) / 1000);
  if (elapsedSeconds < COOLDOWN_SECONDS) {
    return {
      isAllowed: false,
      remainingSeconds: COOLDOWN_SECONDS - elapsedSeconds,
    };
  };

  return { isAllowed: true };
}

export function recordSubmissionTime(): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(RATE_LIMIT_KEY, Date.now().toString());
}

/**
 * Master Verification Pipeline for RSVP & Wish Submissions:
 * Evaluates:
 * 1. Honeypot field (Detects automated spam bots)
 * 2. Rate limiting (Prevents flood spamming)
 * 3. Guest Name validation (Length, format, gibberish)
 * 4. Wish & Name profanity filter (BM & English)
 */
export interface SubmissionData {
  name: string;
  wish: string;
  honeypot?: string;
  phone?: string;
}

export interface VerificationOutcome {
  allowed: boolean;
  isBotTrap: boolean;
  errorMessage?: string;
}

export function verifyRsvpSubmission(data: SubmissionData): VerificationOutcome {
  // 1. Honeypot check: If an invisible bot-trap field has value, trap silently
  if (data.honeypot && data.honeypot.trim().length > 0) {
    return {
      allowed: false,
      isBotTrap: true, // Caller can simulate success so the bot leaves
      errorMessage: "Automated submission blocked.",
    };
  }

  // 2. Rate limit check
  const rateLimit = checkRateLimit();
  if (!rateLimit.isAllowed) {
    return {
      allowed: false,
      isBotTrap: false,
      errorMessage: `Sila tunggu ${rateLimit.remainingSeconds} saat sebelum menghantar pengesahan seterusnya.`,
    };
  }

  // 3. Name validation
  const nameCheck = validateGuestName(data.name);
  if (!nameCheck.isValid) {
    return {
      allowed: false,
      isBotTrap: false,
      errorMessage: nameCheck.message,
    };
  }

  // 4. Wish validation & profanity check
  if (data.wish && data.wish.trim()) {
    if (data.wish.trim().length > 500) {
      return {
        allowed: false,
        isBotTrap: false,
        errorMessage: "Ucapan terlalu panjang (maksimum 500 aksara).",
      };
    }

    const wishProfanity = containsProfanity(data.wish);
    if (wishProfanity.hasProfanity) {
      return {
        allowed: false,
        isBotTrap: false,
        errorMessage:
          "Ucapan mengandungi perkataan yang tidak sopan. Sila gunakan bahasa yang murni untuk doa pengantin.",
      };
    }
  }

  return {
    allowed: true,
    isBotTrap: false,
  };
}
