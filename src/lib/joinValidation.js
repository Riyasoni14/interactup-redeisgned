/*
  Checks for Join → Step 1 (Your details).
  Phone and email rules live in phone.js because the Log in page shares them.
*/
import { CITIES } from '../data/indianCities.js';

/* ---------- full name ---------- */

export const NAME_ERROR = 'Please enter a valid full name (letters only).';

/** Trim and collapse repeated spaces: "  Priya   Sharma " -> "Priya Sharma". */
export function cleanName(value) {
  return String(value ?? '').trim().replace(/\s+/g, ' ');
}

/** Letters (any script, e.g. Devanagari) and single spaces between words. No digits or symbols. */
export function nameError(value) {
  const v = cleanName(value);
  return /^\p{L}[\p{L}\p{M}]*(?: \p{L}[\p{L}\p{M}]*)*$/u.test(v) ? '' : NAME_ERROR;
}

/* ---------- college / organisation ---------- */

export const COLLEGE_ERROR = 'Please enter your college or organisation name.';
export const COLLEGE_CHARS_ERROR = "Please use letters, numbers, spaces and . , ' - & ( ) / only.";

export function cleanCollege(value) {
  return String(value ?? '').trim().replace(/\s+/g, ' ');
}

/** e.g. "St. Xavier's College", "IIT-B", "Delhi Public School, Sector 45", "Tata Consultancy Services (TCS)". */
export function collegeError(value) {
  const v = cleanCollege(value);
  if (!v) return COLLEGE_ERROR;
  if (!/^[\p{L}\p{M}0-9 .,'’&()\/-]+$/u.test(v)) return COLLEGE_CHARS_ERROR;
  if ((v.match(/\p{L}/gu) || []).length < 2) return COLLEGE_ERROR;
  return '';
}

/* ---------- city ---------- */

export const CITY_ERROR = 'Please select your city.';
export const CITY_OTHER = 'Other';

export function cityError(value) {
  return value === CITY_OTHER || CITIES.includes(value) ? '' : CITY_ERROR;
}
