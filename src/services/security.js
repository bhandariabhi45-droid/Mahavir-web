const ALLOWED_RASTER_DATA_URI = /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i;
const ALLOWED_MAP_HOSTS = new Set([
  'maps.google.com',
  'www.google.com',
  'google.com',
  'maps.app.goo.gl',
]);
const UNSAFE_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

const LOGIN_GUARD_KEY = 'mahavir_login_guard';
const SECURITY_LOG_KEY = 'mahavir_security_events';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 60 * 1000;

/**
 * Strip ASCII control characters and enforce maximum string length.
 */
export function sanitizeText(value, { maxLength = 500, allowNewlines = false } = {}) {
  const raw = String(value ?? '');
  const cleaned = allowNewlines
    ? raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : raw.replace(/[\u0000-\u001F\u007F]/g, ' ');
  return cleaned.trim().slice(0, maxLength);
}

/**
 * Validate and sanitize link URLs against javascript:/data:/backslash injection.
 */
export function sanitizeSafeUrl(
  rawUrl,
  { allowRelative = true, allowTelMail = false } = {}
) {
  const trimmed = sanitizeText(rawUrl, { maxLength: 2048 });
  if (!trimmed) return '';

  // Block protocol-relative or backslash-obfuscated URLs
  if (trimmed.startsWith('//') || trimmed.includes('\\')) {
    return '';
  }

  if (allowRelative && trimmed.startsWith('/')) {
    return trimmed;
  }

  if (allowTelMail && /^(tel|mailto):/i.test(trimmed)) {
    const scheme = trimmed.slice(0, trimmed.indexOf(':')).toLowerCase();
    const rest = trimmed.slice(trimmed.indexOf(':') + 1).trim();
    if (!rest) return '';
    if (scheme === 'tel') {
      const digits = rest.replace(/[^+\d]/g, '');
      return digits ? `tel:${digits}` : '';
    }
    if (scheme === 'mailto' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rest)) {
      return `mailto:${rest}`;
    }
    return '';
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

/**
 * Restrict embedded map iframes strictly to HTTPS Google Maps origins.
 */
export function sanitizeMapEmbedUrl(rawUrl) {
  const safe = sanitizeSafeUrl(rawUrl, { allowRelative: false });
  if (!safe) return '';
  try {
    const parsed = new URL(safe);
    if (parsed.protocol !== 'https:') return '';
    if (!ALLOWED_MAP_HOSTS.has(parsed.hostname.toLowerCase())) return '';
    return parsed.toString();
  } catch {
    return '';
  }
}

/**
 * Allow only local relative paths, HTTPS/HTTP URLs, or strict raster base64 data URIs (no SVG).
 */
export function sanitizeImageSrc(rawSrc) {
  const trimmed = String(rawSrc ?? '').trim();
  if (!trimmed) return '';
  if (ALLOWED_RASTER_DATA_URI.test(trimmed)) {
    return trimmed;
  }
  return sanitizeSafeUrl(trimmed, { allowRelative: true });
}

/**
 * Recursively strip prototype-pollution keys (__proto__, constructor, prototype) from parsed JSON.
 */
export function stripUnsafeKeys(value) {
  if (Array.isArray(value)) {
    return value.map((item) => stripUnsafeKeys(item));
  }
  if (value && typeof value === 'object') {
    const clean = {};
    for (const [key, val] of Object.entries(value)) {
      if (UNSAFE_OBJECT_KEYS.has(key)) continue;
      clean[key] = stripUnsafeKeys(val);
    }
    return clean;
  }
  return value;
}

/**
 * Constant-time string equality comparison to avoid timing side-channels.
 */
export function timingSafeEqual(a, b) {
  const strA = String(a ?? '');
  const strB = String(b ?? '');
  const len = Math.max(strA.length, strB.length);
  let mismatch = strA.length ^ strB.length;
  for (let i = 0; i < len; i += 1) {
    mismatch |= (strA.charCodeAt(i) || 0) ^ (strB.charCodeAt(i) || 0);
  }
  return mismatch === 0;
}

/**
 * Pure-JS SHA-256 fallback used only when Web Crypto subtle is unavailable on non-HTTPS LAN origins.
 */
function sha256FallbackHex(input) {
  const utf8 = unescape(encodeURIComponent(input));
  const words = [];
  for (let i = 0; i < utf8.length; i += 1) {
    words[i >> 2] |= (utf8.charCodeAt(i) & 0xff) << (24 - (i % 4) * 8);
  }
  const bitLen = utf8.length * 8;
  words[bitLen >> 5] |= 0x80 << (24 - (bitLen % 32));
  words[(((bitLen + 64) >> 9) << 4) + 15] = bitLen;

  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];
  const w = new Array(64);
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));

  for (let i = 0; i < words.length; i += 16) {
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t += 1) {
      if (t < 16) {
        w[t] = words[i + t] | 0;
      } else {
        const s0 = rotr(7, w[t - 15]) ^ rotr(18, w[t - 15]) ^ (w[t - 15] >>> 3);
        const s1 = rotr(17, w[t - 2]) ^ rotr(19, w[t - 2]) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      const ch = (e & f) ^ (~e & g);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const t1 = (h + S1 + ch + K[t] + w[t]) | 0;
      const t2 = (S0 + maj) | 0;
      h = g;
      g = f;
      f = e;
      e = (d + t1) | 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0;
    H[1] = (H[1] + b) | 0;
    H[2] = (H[2] + c) | 0;
    H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0;
    H[5] = (H[5] + f) | 0;
    H[6] = (H[6] + g) | 0;
    H[7] = (H[7] + h) | 0;
  }

  return H.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
}

/**
 * Compute SHA-256 hex digest using Web Crypto API with non-secure-context fallback.
 */
export async function sha256Hex(text) {
  const value = String(text ?? '');
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const bytes = new TextEncoder().encode(value);
    const digest = await window.crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return sha256FallbackHex(value);
}

/**
 * Generate a cryptographically random hex token for session IDs.
 */
export function generateSessionToken() {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const buf = new Uint8Array(16);
    window.crypto.getRandomValues(buf);
    return Array.from(buf, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
}

/**
 * Check client-side login throttle state (5 attempts -> 60s cooldown).
 */
export function checkLoginThrottle() {
  try {
    const raw = window.sessionStorage.getItem(LOGIN_GUARD_KEY);
    if (!raw) return { blocked: false, remainingSeconds: 0, attempts: 0 };
    const state = JSON.parse(raw);
    if (state.lockedUntil && Date.now() < state.lockedUntil) {
      return {
        blocked: true,
        remainingSeconds: Math.ceil((state.lockedUntil - Date.now()) / 1000),
        attempts: state.attempts || MAX_FAILED_ATTEMPTS,
      };
    }
    return { blocked: false, remainingSeconds: 0, attempts: state.attempts || 0 };
  } catch {
    return { blocked: false, remainingSeconds: 0, attempts: 0 };
  }
}

export function recordLoginFailure() {
  try {
    const cur = checkLoginThrottle();
    const nextAttempts = (cur.attempts || 0) + 1;
    const lockedUntil = nextAttempts >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0;
    window.sessionStorage.setItem(
      LOGIN_GUARD_KEY,
      JSON.stringify({ attempts: lockedUntil ? 0 : nextAttempts, lockedUntil })
    );
    return {
      blocked: Boolean(lockedUntil),
      remainingSeconds: lockedUntil ? Math.ceil(LOCKOUT_MS / 1000) : 0,
      attemptsRemaining: Math.max(0, MAX_FAILED_ATTEMPTS - nextAttempts),
    };
  } catch {
    return { blocked: false, remainingSeconds: 0, attemptsRemaining: MAX_FAILED_ATTEMPTS };
  }
}

export function clearLoginThrottle() {
  try {
    window.sessionStorage.removeItem(LOGIN_GUARD_KEY);
  } catch {
    // Ignore storage block
  }
}

/**
 * Append browser-local security audit events (non-sensitive operational metadata).
 * Note: For CERT-In 180-day retention, production deployments must forward events to a centralized Indian-jurisdiction backend log sink.
 */
export function recordSecurityEvent(eventType, detail = '') {
  try {
    const raw = window.localStorage.getItem(SECURITY_LOG_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const next = [
      {
        id: `sec-${Date.now()}`,
        timestampUtc: new Date().toISOString(),
        eventType: sanitizeText(eventType, { maxLength: 80 }),
        detail: sanitizeText(detail, { maxLength: 160 }),
      },
      ...(Array.isArray(list) ? list : []),
    ].slice(0, 100);
    window.localStorage.setItem(SECURITY_LOG_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / privacy mode failures
  }
}
