/**
 * Centralized business constants for Sattva Pak.
 * Update these values before publishing live.
 */
export const BRAND = {
  name: 'Sattva Pak',
  wordmark: 'SATTVA PAK',
  tagline: 'Nourishment Over Sweetness',
  origin: 'Kalol, Gujarat',
  kitchenNote: 'Dedicated 1–2 person home kitchen · Small numbered weekly batches',
  /** Replace with live WhatsApp number (country code + number, digits only) */
  whatsappNumber: '919876543210',
  /** Human-readable display number */
  whatsappDisplay: '+91 98765 43210',
  /** Placeholder FSSAI number — replace before going live */
  fssaiNumber: 'FSSAI Reg. Pending (Placeholder: 207XXXXXXXXXXX)',
  instagramHandle: '@sattvapak.kalol',
  instagramUrl: 'https://instagram.com/sattvapak.kalol',
  email: 'hello@sattvapak.in',
  currentBatchLabel: 'Winter Batch No. 04',
  deliveryAreas: ['Kalol', 'Gandhinagar', 'West Ahmedabad'],
  announcement:
    'Winter Batch Open: Orders Mon–Wed | Hand-cooked Thu–Fri | Dispatch Sat–Sun across Kalol & Ahmedabad.',
} as const;

/**
 * Repo-aware relative asset helper for localhost and GitHub Pages subpaths.
 * Pass paths like "images/trio-showcase.jpg" or "./images/trio-showcase.jpg".
 */
export function assetUrl(path: string): string {
  const cleaned = path.replace(/^\.?\//, '');
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : `${base}/`}${cleaned}`;
}

/**
 * Builds a pre-filled WhatsApp click-to-chat URL for Sattva Pak.
 */
export function buildWhatsAppUrl(message: string): string {
  const digits = BRAND.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats an integer INR amount with Indian digit grouping.
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
