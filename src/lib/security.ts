/**
 * Dependency-free input validation helpers shared by the client store,
 * the admin panel and the WhatsApp link builder.
 */

const MAX_URL_LENGTH = 2048;
const MAX_DATA_URL_LENGTH = 2_400_000;

// Raster only: SVG can carry script and is never accepted as an image source.
const DATA_IMAGE_RE = /^data:image\/(?:png|jpe?g|webp|gif|avif);base64,[A-Za-z0-9+/=]+$/i;

export function isSafeImageUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const src = value.trim();
  if (!src) return false;
  if (src.length > MAX_DATA_URL_LENGTH) return false;
  if (src.startsWith("data:")) return DATA_IMAGE_RE.test(src);
  if (src.length > MAX_URL_LENGTH) return false;
  if (!/^https:\/\//i.test(src)) return false;
  try {
    const url = new URL(src);
    return url.protocol === "https:" && Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function sanitizeImageUrl(value: unknown): string {
  return isSafeImageUrl(value) ? value.trim() : "";
}

export function sanitizeText(value: unknown, maxLength = 120): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function sanitizePhoneDigits(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/\D/g, "").slice(0, 15);
}

export function isValidWhatsAppNumber(value: string): boolean {
  return /^[1-9]\d{7,14}$/.test(value);
}

export function safeJsonParse(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}
