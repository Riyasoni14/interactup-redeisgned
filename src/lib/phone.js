/*
  Indian WhatsApp / mobile numbers, shared by the Join and Login forms.

  - Fixed prefix (not editable): "+91"
  - What the user types/sees:    "98765-43210"
  - What we store/send:          "9876543210"   (10 digits, no formatting)
  - For OTP services:            toE164("9876543210") -> "+919876543210"
*/

export const COUNTRY_CODE = '+91';
export const PHONE_PLACEHOLDER = 'XXXXX-XXXXX';

/** Pull the 10-digit national number out of whatever is in the field (typed or pasted). */
export function phoneDigits(value) {
  let v = String(value ?? '').trim();
  const hadPrefix = v.startsWith('+');
  // Remove our own "+91 " prefix, even if the user has partly deleted it ("+9 ", "+ ").
  if (hadPrefix) v = v.replace(/^\+\s*9?\s*1?\s*/, '');
  let d = v.replace(/\D/g, '');
  if (!hadPrefix) {
    // Pasted "919876543210" or "09876543210".
    if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
    else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  }
  return d;
}

/** "9876543210" -> "98765-43210" (partial numbers are formatted as they grow). */
export function formatPhone(digits) {
  const d = String(digits ?? '').replace(/\D/g, '').slice(0, 10);
  return d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
}

/** Valid Indian mobile: exactly 10 digits, starting with 6, 7, 8 or 9. */
export function isValidIndianMobile(digits) {
  return /^[6-9]\d{9}$/.test(String(digits ?? ''));
}

/** Clean international form for an OTP / auth service. */
export function toE164(digits) {
  return '+91' + String(digits ?? '').replace(/\D/g, '');
}

export const PHONE_ERROR = 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.';

export function phoneError(digits) {
  return isValidIndianMobile(digits) ? '' : PHONE_ERROR;
}

/** Index in the formatted text that sits just after the n-th digit (for keeping the caret in place). */
export function caretAfterDigits(display, n) {
  if (n <= 0) return 0;
  let seen = 0;
  for (let i = 0; i < display.length; i++) {
    if (/\d/.test(display[i]) && ++seen === n) return i + 1;
  }
  return display.length;
}

/* ---------- email ---------- */

export const EMAIL_ERROR = 'Please enter a valid email address (e.g. name@gmail.com).';

/**
 * username@domain.tld
 * - username: letters, digits and . _ % + -  (no leading/trailing/double dots)
 * - domain: labels of letters/digits/hyphens (not starting or ending with "-"),
 *   ending in a top-level domain of 2+ letters, e.g. gmail.com, college.ac.in
 */
export function isValidEmail(value) {
  const v = String(value ?? '').trim();
  if (v.length > 254) return false;
  const m = /^([A-Za-z0-9._%+-]+)@([A-Za-z0-9.-]+)$/.exec(v);
  if (!m) return false;
  const [, user, domain] = m;
  if (user.length > 64 || user.startsWith('.') || user.endsWith('.') || user.includes('..')) return false;
  const labels = domain.split('.');
  if (labels.length < 2) return false;
  if (!labels.every((l) => /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/.test(l))) return false;
  return /^[A-Za-z]{2,}$/.test(labels[labels.length - 1]);
}

export function emailError(value) {
  return isValidEmail(value) ? '' : EMAIL_ERROR;
}
