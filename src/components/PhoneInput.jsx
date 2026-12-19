import { useLayoutEffect, useRef } from 'react';
import { caretAfterDigits, COUNTRY_CODE, formatPhone, phoneDigits, PHONE_PLACEHOLDER } from '../lib/phone.js';

/**
 * WhatsApp number field.
 * - "+91" is a fixed prefix shown inside the field (it is not part of the value and cannot be deleted).
 * - Starts empty with a grey "XXXXX-XXXXX" placeholder; nothing is ever pre-filled.
 * - Formats as "98765-43210" while typing, but hands the parent only the clean
 *   10 digits through `onDigits`.
 * The input keeps the page's own `className`, so it looks like the page's other fields.
 */
export default function PhoneInput({ digits, onDigits, placeholder = PHONE_PLACEHOLDER, style, ...rest }) {
  const ref = useRef(null);
  const caret = useRef(null);
  const display = formatPhone(digits);

  // After React re-renders the formatted value, put the caret back after the same digit.
  useLayoutEffect(() => {
    const el = ref.current;
    if (caret.current == null || !el || el !== document.activeElement) return;
    const pos = caretAfterDigits(display, caret.current);
    el.setSelectionRange(pos, pos);
    caret.current = null;
  });

  const onChange = (e) => {
    const raw = e.target.value;
    const sel = e.target.selectionStart ?? raw.length;
    // A single typed key (multi-character inserts such as autofill are treated like a paste).
    const ne = e.nativeEvent || {};
    const typing = ne.inputType === 'insertText' && typeof ne.data === 'string' && ne.data.length === 1;
    let next = phoneDigits(raw);
    let before = phoneDigits(raw.slice(0, sel)).length;

    // Typing an 11th digit (or a letter/symbol): ignore the keystroke.
    if (typing && (next.length > 10 || next === digits)) {
      caret.current = Math.min(next === digits ? before : before - 1, digits.length);
      onDigits(digits);
      return;
    }
    // Backspace over the "-" only removed formatting: remove the digit before it instead.
    if (next === digits && raw.length < display.length && before > 0) {
      next = next.slice(0, before - 1) + next.slice(before);
      before -= 1;
    }
    next = next.slice(0, 10);
    caret.current = Math.min(before, next.length);
    onDigits(next);
  };

  return (
    <span className="relative flex flex-col">
      <span
        className="absolute left-[16px] top-0 bottom-0 flex items-center pointer-events-none text-[#D8CFBC] [font:500_16px_Inter,_sans-serif]"
        aria-hidden="true"
      >
        {COUNTRY_CODE}
      </span>
      <input
        ref={ref}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        placeholder={placeholder}
        value={display}
        onChange={onChange}
        style={{ paddingLeft: '54px', ...(style || {}) }}
        {...rest}
      />
    </span>
  );
}
