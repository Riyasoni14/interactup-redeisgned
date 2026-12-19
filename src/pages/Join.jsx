import React from 'react';
import PageStyle from '../components/PageStyle.jsx';
import SmartLink from '../components/SmartLink.jsx';
import PhoneInput from '../components/PhoneInput.jsx';
import BackLink from '../components/BackLink.jsx';
import { phoneDigits, phoneError, emailError, toE164 } from '../lib/phone.js';
import { resolveReturn } from '../lib/returnPath.js';
import { withAuth, checkRegistration, sendEmailCode, verifyEmailCode, saveProfile } from '../lib/auth.jsx';
import { NOT_CONNECTED_MESSAGE } from '../lib/supabase.js';
import { CITIES } from '../data/indianCities.js';
import { nameError, cleanName, collegeError, cleanCollege, cityError, CITY_OTHER } from '../lib/joinValidation.js';
import css from '../styles/Join.css?inline';

export const title = "InteractUp – Join";

/** Chevron for the City dropdown, in the site's #D8CFBC. */
const SELECT_ARROW = `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1.5l5 5 5-5' fill='none' stroke='%23D8CFBC' stroke-width='1.8' stroke-linecap='round'/></svg>")`;

const EMAIL_TAKEN = 'This email already has an account.';
const PHONE_TAKEN = 'This WhatsApp number is already registered with another account.';

class Join extends React.Component {
  state = {};

  constructor(props) {
    super(props);
    this.state = { step: 1, role: '', picks: [], name: '', college: '', city: '', email: '', phone: '', from: null, touched: {}, tried: false, busy: false, formError: '', taken: { email: false, phone: false }, code: '', codeError: '', codeInfo: '', sentTo: '', intent: null };
    const saved = this.load();
    if (saved && saved.stage === 'review') Object.assign(this.state, this.fromSaved(saved));
    this.list = [['core', 'Core Student Community', 'Free'], ['pro', 'InteractUp Professionals', 'Free'], ['fluency', 'Fluency & Weekend Sessions', 'Free'], ['nutrients', 'Mind Nutrients', 'Invite-only'], ['projects', 'Live Projects', 'Free'], ['inspire', 'InspireTalk', 'Free'], ['theatre', 'Theatre Group', 'Free'], ['linkedin', 'LinkedIn Personal Branding', 'Free'], ['blueprint', 'Blueprint Syndicate', 'Free'], ['startup', 'Start-Up Group', 'Free'], ['connect', 'Connect Circle', 'Free'], ['social', 'InteractUp Social', 'Free'], ['intl', 'InteractUp International', 'Free']];
  }
  load() { try { return JSON.parse(window.localStorage.getItem('iu-apply') || 'null'); } catch (e) { return null; } }
  save(o) { try { window.localStorage.setItem('iu-apply', JSON.stringify(o)); } catch (e) {} }
  fromSaved(v) { const name = v.name || ''; return { picks: v.picks || [], name, college: v.college || '', city: v.city || '', role: v.role || '', email: v.email || '', phone: phoneDigits(v.phone || ''), from: v.from || null, step: name.trim() ? 3 : 1 }; }
  /** All Step 1 problems, field by field ('' = valid). */
  fieldErrors() {
    const { name, email, phone, college, city } = this.state;
    return { name: nameError(name), email: emailError(email), phone: phoneError(phone), college: collegeError(college), city: cityError(city) };
  }
  /** Called by Continue: show every error at once and only let valid details through. */
  validate() {
    const errs = this.fieldErrors();
    const ok = Object.values(errs).every((e) => !e);
    this.setState((st) => ({ tried: true, name: cleanName(st.name), email: st.email.trim(), college: cleanCollege(st.college) }));
    return ok;
  }
  /** A field counts as "interacted with" once the user leaves it (or picks a city). */
  touch(key) { this.setState((st) => ({ touched: { ...st.touched, [key]: true } })); }
  /** The page this application started from (for "← Back to …"), or null. */
  origin() { const r = resolveReturn(window.history.state && window.history.state.usr, this.state.from); return r.path === '/' && r.label.startsWith('← Return') ? null : r.path; }
  /** Clean data for sending to a backend or form service: phone as plain digits. */
  registration() {
    const { name, email, phone, college, city, role, picks } = this.state;
    return { name: cleanName(name), email: email.trim(), phone, phoneE164: toE164(phone), college: cleanCollege(college), city, role, programs: picks };
  }
  /** Step 1 values, cleaned, ready for the database. */
  fields() {
    const { name, email, phone, college, city, role } = this.state;
    return { name: cleanName(name), email: email.trim(), phone, college: cleanCollege(college), city, role };
  }
  /** Logged in: fill the form from the saved profile (the login email can't be edited here). */
  prefill() {
    const { auth } = this.props;
    if (!auth || !auth.session || this.prefilledFor === auth.user.id + ':' + !!auth.profile) return;
    this.prefilledFor = auth.user.id + ':' + !!auth.profile;
    const p = auth.profile;
    this.setState((st) => (p
      ? { name: p.full_name, email: auth.user.email, phone: p.whatsapp, college: p.college, city: p.city, role: st.role || p.persona || '' }
      : { email: auth.user.email || st.email }));
  }
  /**
   * Continue / Send: check the details, then make sure the student has a verified account
   * before going on. `intent` is where to go afterwards: 'programs', 'review' or 'submit'.
   */
  async proceed(intent) {
    if (this.state.busy) return;
    if (!this.validate()) { if (this.state.step !== 1) this.setState({ step: 1 }); return; }
    const { auth } = this.props;
    if (!auth.configured) { this.setState({ step: 1, formError: NOT_CONNECTED_MESSAGE }); return; }
    const f = this.fields();
    this.setState({ busy: true, formError: '' });
    try {
      if (auth.session) {
        // Already logged in: create or update their profile, then carry on.
        await saveProfile(auth.user.id, f);
        await auth.refresh();
        this.setState({ busy: false });
        this.finish(intent);
        return;
      }
      const taken = await checkRegistration(f.email, f.phone);
      if (taken.emailTaken || taken.whatsappTaken) {
        this.setState({ busy: false, step: 1, taken: { email: taken.emailTaken, phone: taken.whatsappTaken } });
        return;
      }
      await sendEmailCode(f.email, { createAccount: true });
      this.setState({ busy: false, step: 5, intent, sentTo: f.email, code: '', codeError: '', codeInfo: '' });
    } catch (e) {
      if (e.field === 'phone') this.setState({ busy: false, step: 1, taken: { ...this.state.taken, phone: true } });
      else this.setState({ busy: false, step: 1, formError: e.message });
    }
  }
  /** Code screen: verify, create the profile, then continue where the student was heading. */
  async verify() {
    const { code, sentTo, intent, busy } = this.state;
    if (busy) return;
    if (!/^\d{6}$/.test(code)) { this.setState({ codeError: 'Enter the 6-digit code from the email.' }); return; }
    this.setState({ busy: true, codeError: '', codeInfo: '' });
    try {
      const session = await verifyEmailCode(sentTo, code);
      await saveProfile(session.user.id, this.fields());
      await this.props.auth.refresh();
      this.setState({ busy: false });
      this.finish(intent);
    } catch (e) {
      // Verified, but the number was taken meanwhile: they're logged in, so fixing it on Step 1 finishes registration.
      if (e.field === 'phone') this.setState({ busy: false, step: 1, taken: { email: false, phone: true } });
      else this.setState({ busy: false, codeError: e.message });
    }
  }
  async resend() {
    if (this.state.busy) return;
    this.setState({ busy: true, codeError: '', codeInfo: '' });
    try {
      await sendEmailCode(this.state.sentTo, { createAccount: true });
      this.setState({ busy: false, codeInfo: 'We sent a new code. Check your inbox (and spam folder).' });
    } catch (e) { this.setState({ busy: false, codeError: e.message }); }
  }
  finish(intent) {
    const { picks, role, city } = this.state;
    const f = this.fields();
    if (intent === 'programs') {
      this.save({ stage: 'pick', picks, name: f.name, college: f.college, city, role, email: f.email, phone: f.phone, from: this.origin() });
      this.props.navigate('/programs');
    } else if (intent === 'review') {
      this.setState({ step: 3 });
    } else if (intent === 'submit') {
      // NOTE (Phase 2): applications are not saved to the database yet.
      this.lastRegistration = this.registration();
      try { window.localStorage.removeItem('iu-apply'); } catch (e) {}
      this.setState({ step: 4 });
    }
  }
  /** "Log in instead": keep the picked programs so the student comes back to them after logging in. */
  keepDraft() {
    const { picks, role, city } = this.state;
    if (!picks.length) return;
    const f = this.fields();
    this.save({ stage: 'review', picks, name: f.name, college: f.college, city, role, email: f.email, phone: f.phone, from: this.state.from });
  }
  componentDidUpdate() { this.prefill(); }
  componentDidMount() {
    this.prefill();
    this.onStore = (e) => { if (e.key === 'iu-apply') { const v = this.load(); if (v && v.stage === 'review') this.setState(this.fromSaved(v)); } };
    window.addEventListener('storage', this.onStore);
  }
  componentWillUnmount() { window.removeEventListener('storage', this.onStore); }
  renderVals() {
    const { step, role, picks, name, college, city, email, phone, touched, tried } = this.state;
    const fe = this.fieldErrors();
    // Errors appear after the user leaves a field or presses Continue, and disappear as soon as the value is fixed.
    const errors = Object.fromEntries(Object.entries(fe).map(([k, v]) => [k, tried || touched[k] ? v : '']));
    const { taken, busy, formError, code, codeError, codeInfo, sentTo } = this.state;
    if (!errors.email && taken.email) errors.email = EMAIL_TAKEN;
    if (!errors.phone && taken.phone) errors.phone = PHONE_TAKEN;
    const signedIn = !!(this.props.auth && this.props.auth.session);
    const seed = (name || 'x').split('').reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 9000, 7);
    const on = (b) => ({ bg: b ? '#FAF4F0' : 'transparent', fg: b ? '#11120D' : '#FAF4F0', line: b ? '#FAF4F0' : '#565449' });
    const colors = ['#FAF4F0', '#D8CFBC', '#8F8B7C', '#565449'];
    return {
      s1: step === 1, s2: step === 2, s3: step === 3, s4: step === 4, s5: step === 5,
      busy, formError, signedIn, emailTaken: !errors.email || errors.email === EMAIL_TAKEN ? taken.email : false, keepDraft: () => this.keepDraft(),
      code, codeError, codeInfo, sentTo, setCode: (e) => this.setState({ code: e.target.value.replace(/\D/g, '').slice(0, 6), codeError: '' }),
      verify: () => this.verify(), resend: () => this.resend(), changeDetails: () => this.setState({ step: 1, code: '', codeError: '', codeInfo: '' }),
      progress: (step === 4 ? 100 : step === 3 ? 80 : 33) + '%',
      stepLabel: step === 1 ? (picks.length ? 'Step 1 of 2 · Your details' : 'Step 1 of 3 · Your details') : step === 5 ? 'Step 1 · Verify your email' : step === 3 ? 'Last step · Review and send' : (step === 4 ? 'Done' : 'Step 2 of 3'),
      hasPicks: picks.length > 0, email, phone, setEmail: (e) => this.setState({ email: e.target.value, taken: { ...taken, email: false }, formError: '' }), setPhone: (digits) => this.setState({ phone: digits, taken: { ...taken, phone: false }, formError: '' }),
      blurName: () => this.setState((st) => ({ name: cleanName(st.name), touched: { ...st.touched, name: true } })), blurEmail: () => this.setState((st) => ({ email: st.email.trim(), touched: { ...st.touched, email: true } })), blurPhone: () => this.touch('phone'), blurCollege: () => this.setState((st) => ({ college: cleanCollege(st.college), touched: { ...st.touched, college: true } })),
      errors, college, setCollege: (e) => this.setState({ college: e.target.value }), cities: CITIES, cityOther: CITY_OTHER, from: this.state.from,
      toReview: () => this.proceed('review'),
      // Edit programs (step 3) or Continue (step 1): needs a verified account first.
      toPrograms: (e) => { e.preventDefault(); this.proceed('programs'); },
      roles: ['Student', 'Postgrad / MBA', 'Professional', 'Founder', 'Creative'].map((label) => ({ label, on: String(role === label), pick: () => this.setState({ role: label }), ...on(role === label) })),
      programs: this.list.map(([id, name, cost]) => { const b = picks.includes(id); return { name: name + (cost === 'Paid' ? ' · paid' : ''), mark: b ? '✓' : '+', on: String(b), pick: () => this.setState({ picks: b ? picks.filter((p) => p !== id) : picks.concat(id) }), ...on(b) }; }),
      chosen: this.list.filter(([id]) => picks.includes(id)).map(([id, name, cost]) => ({ name, cost })),
      none: picks.length === 0, count: picks.length,
      name, city, setName: (e) => this.setState({ name: e.target.value }), setCity: (e) => this.setState((st) => ({ city: e.target.value, touched: { ...st.touched, city: true } })), blurCity: () => this.touch('city'),
      passName: name.trim() || 'Your name', nameColor: name.trim() ? '#11120D' : '#8A8576',
      passRole: [role || 'Pick who you are', city.trim()].filter(Boolean).join(' · '),
      memberNo: 'IU-' + String(1000 + seed).padStart(4, '0'),
      next: () => this.setState({ step: step + 1 }), back: () => this.setState({ step: 1 }),
      submit: () => { if (!picks.length) return; this.proceed('submit'); },
      confetti: Array.from({ length: 14 }, (_, i) => ({ x: ((i - 7) * 38) + 'px', c: colors[i % 4], d: (i % 5) * 0.05 + 's' }))
    };
  }

  render() {
    const vals = this.renderVals();
    return (
      <>
        <PageStyle id="Join" css={css} fonts={["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&display=swap","https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap"]} />
        <div className="[background:#11120D] text-[#FAF4F0] [font-family:Inter,_system-ui,_sans-serif] min-h-[100vh]">
          <header className="max-w-[1240px] m-[0_auto] p-[22px_48px] flex items-center justify-between max-md:px-[20px]">
            <SmartLink className="flex items-center no-underline" href="/" aria-label="InteractUp home">
              <svg className="block h-[32px] w-auto overflow-visible" viewBox="10 -82 600 116" role="img" aria-label="InteractUp">
                <text className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3.5px]" x="446" y="0" textAnchor="end" fontSize="100" fill="#FAF4F0">
                  Interact
                </text>
                <g transform="translate(458 0)">
                  <clipPath id="hd-mic">
                    <ellipse cx="33" cy="-42" rx="13" ry="20" />
                  </clipPath>
                  <path d="M6.5 -63 V-29 a26.5 26.5 0 0 0 53 0 V-63" fill="none" stroke="#5B7CFF" strokeWidth="13" strokeLinecap="round" />
                  <line x1="33" y1="4" x2="33" y2="24" stroke="#5B7CFF" strokeWidth="10" strokeLinecap="round" />
                  <line x1="19" y1="28" x2="47" y2="28" stroke="#5B7CFF" strokeWidth="7" strokeLinecap="round" />
                  <ellipse cx="33" cy="-42" rx="17" ry="24" fill="#FAF4F0" />
                  <g clipPath="url(#hd-mic)" stroke="#11120D" strokeWidth="2.6">
                    <line x1="12" y1="-58" x2="54" y2="-58" />
                    <line x1="12" y1="-50" x2="54" y2="-50" />
                    <line x1="12" y1="-42" x2="54" y2="-42" />
                    <line x1="12" y1="-34" x2="54" y2="-34" />
                    <line x1="12" y1="-26" x2="54" y2="-26" />
                    <line x1="21" y1="-66" x2="21" y2="-16" />
                    <line x1="29" y1="-66" x2="29" y2="-16" />
                    <line x1="37" y1="-66" x2="37" y2="-16" />
                    <line x1="45" y1="-66" x2="45" y2="-16" />
                  </g>
                </g>
                <text className="[font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold tracking-[-3.5px]" x="530" y="0" fontSize="100" fill="#FAF4F0">
                  p
                </text>
              </svg>
            </SmartLink>
            <BackLink className="text-[14px] font-semibold text-[#D8CFBC] no-underline max-md:py-[12px]" savedFrom={vals.from} />
          </header>
          <main className="max-w-[640px] m-[0_auto] p-[32px_24px_80px]">
            <div className="min-w-[0] max-w-[640px]">
              <div className="h-[4px] rounded-[99px] [background:#24251E] overflow-hidden">
                <div className="bar h-full [background:#FAF4F0]" style={{ width: vals.progress }} />
              </div>
              <p className="m-[12px_0_0] text-[13px] text-[#8F8B7C] text-center">
                {vals.stepLabel}
              </p>
              {vals.s1 ? (
                <>
                  <div className="s-a mt-[32px] text-center">
                    <h1 className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[46px] leading-[1.05] tracking-[-1.5px] text-[#faf4f0] max-md:text-[32px]">
                      Hi! What should we call you?
                    </h1>
                    <p className="m-[12px_0_28px] text-[16px] text-[#5b7cff]">
                      One profile for every program. Takes about a minute.
                    </p>
                    <div className="flex flex-col gap-[14px] text-left">
                      <label className="flex flex-col gap-[8px] text-[13px] font-semibold text-[#D8CFBC]">
                        Full name
                        <input className="min-h-[54px] p-[0_16px] rounded-[14px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type="text" autoComplete="name" placeholder="e.g. Priya Sharma" value={vals.name} onChange={vals.setName} onBlur={vals.blurName} aria-invalid={!!vals.errors.name} aria-describedby={vals.errors.name ? 'join-name-err' : undefined} style={vals.errors.name ? { borderColor: '#FF6B6B' } : undefined} />
                      </label>
                      {vals.errors.name ? <p id="join-name-err" className="text-[13px] leading-[1.4] font-semibold text-[#FF6B6B] m-[-6px_0_0]" role="alert">{vals.errors.name}</p> : null}
                      <label className="flex flex-col gap-[8px] text-[13px] font-semibold text-[#D8CFBC]">
                        Email
                        <input className="min-h-[54px] p-[0_16px] rounded-[14px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type="email" autoComplete="email" placeholder="e.g. name@gmail.com" value={vals.email} onChange={vals.setEmail} readOnly={vals.signedIn} title={vals.signedIn ? "This is the email you log in with" : undefined} onBlur={vals.blurEmail} aria-invalid={!!vals.errors.email} aria-describedby={vals.errors.email ? 'join-email-err' : undefined} style={vals.errors.email ? { borderColor: '#FF6B6B' } : undefined} />
                      </label>
                      {vals.errors.email ? <p id="join-email-err" className="text-[13px] leading-[1.4] font-semibold text-[#FF6B6B] m-[-6px_0_0]" role="alert">{vals.errors.email}{vals.emailTaken ? <>{" "}<SmartLink className="text-[#FF6B6B] underline" href="/login" onClick={vals.keepDraft}>Log in instead</SmartLink></> : null}</p> : null}
                      <label className="flex flex-col gap-[8px] text-[13px] font-semibold text-[#D8CFBC]">
                        WhatsApp number
                        <PhoneInput className="min-h-[54px] p-[0_16px] rounded-[14px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" digits={vals.phone} onDigits={vals.setPhone} onBlur={vals.blurPhone} aria-invalid={!!vals.errors.phone} aria-describedby={vals.errors.phone ? 'join-phone-err' : undefined} style={vals.errors.phone ? { borderColor: '#FF6B6B' } : undefined} />
                      </label>
                      {vals.errors.phone ? <p id="join-phone-err" className="text-[13px] leading-[1.4] font-semibold text-[#FF6B6B] m-[-6px_0_0]" role="alert">{vals.errors.phone}</p> : null}
                      <label className="flex flex-col gap-[8px] text-[13px] font-semibold text-[#D8CFBC]">
                        College / organisation
                        <input className="min-h-[54px] p-[0_16px] rounded-[14px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0]" type="text" autoComplete="organization" placeholder="Enter your college or organisation name" value={vals.college} onChange={vals.setCollege} onBlur={vals.blurCollege} aria-invalid={!!vals.errors.college} aria-describedby={vals.errors.college ? 'join-college-err' : undefined} style={vals.errors.college ? { borderColor: '#FF6B6B' } : undefined} />
                      </label>
                      {vals.errors.college ? <p id="join-college-err" className="text-[13px] leading-[1.4] font-semibold text-[#FF6B6B] m-[-6px_0_0]" role="alert">{vals.errors.college}</p> : null}
                      <label className="flex flex-col gap-[8px] text-[13px] font-semibold text-[#D8CFBC]">
                        City
                        <select className="min-h-[54px] p-[0_16px] rounded-[14px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0] [appearance:none] pr-[44px] cursor-pointer [font:500_16px_Inter,_sans-serif]" value={vals.city} onChange={vals.setCity} onBlur={vals.blurCity} aria-invalid={!!vals.errors.city} aria-describedby={vals.errors.city ? 'join-city-err' : undefined} style={{ color: vals.city ? '#FAF4F0' : '#8F8B7C', backgroundImage: SELECT_ARROW, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 18px center', ...(vals.errors.city ? { borderColor: '#FF6B6B' } : {}) }}>
                          <option value="" disabled style={{ color: '#8F8B7C', background: '#1C1D17' }}>
                            Select your city
                          </option>
                          {vals.cities.map((c) => (
                            <option key={c} value={c} style={{ color: '#FAF4F0', background: '#1C1D17' }}>
                              {c}
                            </option>
                          ))}
                          <option value={vals.cityOther} style={{ color: '#FAF4F0', background: '#1C1D17' }}>
                            {vals.cityOther}
                          </option>
                        </select>
                      </label>
                      {vals.errors.city ? <p id="join-city-err" className="text-[13px] leading-[1.4] font-semibold text-[#FF6B6B] m-[-6px_0_0]" role="alert">{vals.errors.city}</p> : null}
                    </div>
                    <p className="m-[22px_0_10px] text-[13px] font-semibold text-[#D8CFBC]">
                      I'm a…
                    </p>
                    <div className="flex flex-wrap justify-center gap-[8px]">
                      {(vals.roles || []).map((r, $index) => (
                        <React.Fragment key={$index}>
                          <button className="chip min-h-[44px] p-[0_16px] rounded-[999px] [font:600_14px_Inter,_sans-serif] cursor-pointer" type="button" aria-pressed={r.on} onClick={r.pick} style={{ border: `1px solid ${r.line ?? ''}`, background: r.bg, color: r.fg }}>
                            {r.label}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                    {vals.formError ? <p className="m-[22px_0_0] text-[13px] leading-[1.4] font-semibold text-[#FF6B6B]" role="alert">{vals.formError}</p> : null}
                    {vals.hasPicks ? (
                      <>
                        <button className="tint mt-[30px] w-full min-h-[58px] [border:0] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] inline-flex items-center justify-center gap-[6px] [font:800_17px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.toReview} disabled={vals.busy}>
                          {vals.busy ? 'Please wait…' : 'Continue to review'}
                        </button>
                      </>
                    ) : null}
                    {vals.none ? (
                      <>
                        <SmartLink className="tint mt-[30px] w-full box-border min-h-[58px] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] inline-flex items-center justify-center gap-[6px] no-underline [font:800_17px_Inter,_sans-serif]" href="/programs" onClick={vals.toPrograms} aria-disabled={vals.busy}>
                          {vals.busy ? 'Please wait…' : 'Continue to pick programs'}
                        </SmartLink>
                      </>
                    ) : null}
                  </div>
                </>
              ) : null}
              {vals.s2 ? (
                <>
                  <div className="s-b mt-[32px] text-center">
                    <h1 className="m-0 [font-family:DM_Sans,_sans-serif] font-extrabold text-[46px] leading-[1.05] tracking-[-1.5px] text-[#faf4f0] max-md:text-[32px]">
                      What do you want to j
                      <span>
                        oin?
                      </span>
                      <br />
                    </h1>
                    <p className="m-[12px_0_26px] text-[16px] text-[#D8CFBC]">
                      Tap as many as you like.{" "}
                      <SmartLink className="text-[#FAF4F0]" href="/find-your-circle">
                        Not sure? Take the 1-minute quiz.
                      </SmartLink>
                    </p>
                    <div className="flex flex-wrap justify-center gap-[10px]">
                      {(vals.programs || []).map((p, $index) => (
                        <React.Fragment key={$index}>
                          <button className="chip min-h-[48px] p-[0_18px] rounded-[999px] [font:600_15px_Inter,_sans-serif] cursor-pointer" type="button" aria-pressed={p.on} onClick={p.pick} style={{ border: `1px solid ${p.line ?? ''}`, background: p.bg, color: p.fg }}>
                            {p.mark}{" "}{p.name}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                    <SmartLink className="inline-block mt-[18px] text-[15px] font-bold text-[#A3B4FF]" href="/programs">
                      View all 13 initiatives with details
                    </SmartLink>
                    <div className="flex gap-[12px] mt-[30px]">
                      <button className="[flex:1] min-h-[58px] [border:0] [background:transparent] text-[#FAF4F0] [font:700_16px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.back}>
                        <span className="tl p-[6px_0]">
                          Back
                        </span>
                      </button>
                      <button className="tint [flex:2] min-h-[58px] [border:0] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] inline-flex items-center justify-center gap-[6px] [font:800_17px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.next}>
                        Review{" "}{vals.count}{" "}pick(s)
                      </button>
                    </div>
                  </div>
                </>
              ) : null}
              {vals.s3 ? (
                <>
                  <div className="s-a mt-[32px] text-center">
                    <h1 className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[46px] leading-[1.05] tracking-[-1.5px] text-[#faf4f0] max-md:text-[32px]">
                      All good?
                    </h1>
                    <p className="m-[12px_0_24px] text-[16px] text-[#D8CFBC]">
                      You're applying to:
                    </p>
                    <div className="flex flex-col gap-[10px] text-left">
                      {(vals.chosen || []).map((c, $index) => (
                        <React.Fragment key={$index}>
                          <div className="flex justify-between gap-[12px] p-[16px_18px] rounded-[14px] [background:#1C1D17] [border:1px_solid_#2E2F27] text-[15px]">
                            <span>
                              {c.name}
                            </span>
                            <span className="text-[#D8CFBC] font-semibold">
                              {c.cost}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    {vals.none ? (
                      <>
                        <p className="m-0 text-[15px] text-[#D8CFBC]">
                          Nothing picked yet. Go back and tap at least one.
                        </p>
                      </>
                    ) : null}
                    <div className="flex gap-[12px] mt-[30px]">
                      <SmartLink className="[flex:1] min-h-[58px] inline-flex items-center justify-center text-[#FAF4F0] no-underline [font:700_16px_Inter,_sans-serif]" href="/programs" onClick={vals.toPrograms}>
                        <span className="tl p-[6px_0]">
                          Edit programs
                        </span>
                      </SmartLink>
                      <button className="min-h-[58px] p-[0_6px] [border:0] [background:transparent] text-[#8F8B7C] [font:700_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.back}>
                        <span className="tl p-[6px_0]">
                          Edit details
                        </span>
                      </button>
                      <button className="tint [flex:2] min-h-[58px] [border:0] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] inline-flex items-center justify-center gap-[6px] [font:800_17px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.submit} disabled={vals.busy}>
                        {vals.busy ? 'Please wait…' : 'Send my application'}
                      </button>
                    </div>
                  </div>
                </>
              ) : null}
              {vals.s4 ? (
                <>
                  <div className="relative mt-[40px] text-center">
                    <div className="absolute left-[0] right-[0] top-[0] h-[0]" aria-hidden="true">
                      {(vals.confetti || []).map((k, $index) => (
                        <React.Fragment key={$index}>
                          <span className="cf" style={{ "--x": k.x, background: k.c, animationDelay: k.d }} />
                        </React.Fragment>
                      ))}
                    </div>
                    <div className="absolute left-[50%] top-[-110px] w-[420px] h-[320px] [transform:translateX(-50%)] pointer-events-none [background:radial-gradient(closest-side,_rgba(91,124,255,0.22),_rgba(91,124,255,0)_75%)]" aria-hidden="true" />
                    <div className="pop relative w-[96px] h-[96px] m-[0_auto] rounded-[50%] [background:#FAF4F0] text-[#11120D] flex items-center justify-center text-[46px] font-black max-md:text-[32px]">
                      ✓
                    </div>
                    <h1 className="m-[24px_0_8px] [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[50px] tracking-[-1.5px] max-md:text-[38px]">
                      You're in.
                    </h1>
                    <p className="m-[0_auto] max-w-[440px] text-[16px] leading-[1.55] text-[#D8CFBC]">
                      We've got your application for{" "}{vals.count}{" "}program(s). Next steps arrive on WhatsApp and email.
                    </p>
                    <div className="mt-[30px] p-[24px] rounded-[20px] [background:#1C1D17] [border:1px_solid_#2E2F27] text-left flex flex-wrap items-center gap-[16px]">
                      <div className="[flex:1_1_260px]">
                        <p className="m-0 font-extrabold text-[17px]">
                          Last step: say hi on WhatsApp
                        </p>
                        <p className="m-[4px_0_0] text-[14px] text-[#D8CFBC]">
                          Weekend debates, new openings and your batch details live there.
                        </p>
                      </div>
                      <a className="tint inline-flex items-center gap-[6px] p-[14px_22px] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] no-underline font-extrabold text-[15px]" href="#">
                        Join the WhatsApp
                      </a>
                    </div>
                    <SmartLink className="inline-block mt-[20px] text-[15px] font-bold text-[#5b7cff]" href="/speaker-booth">
                      Warm up in the Speaker Booth
                    </SmartLink>
                  </div>
                </>
              ) : null}
              {vals.s5 ? (
                <>
                  <div className="s-a mt-[32px] text-center">
                    <h1 className="m-0 [font-family:'Bricolage_Grotesque',_sans-serif] font-extrabold text-[46px] leading-[1.05] tracking-[-1.5px] text-[#faf4f0] max-md:text-[32px]">
                      Check your email
                    </h1>
                    <p className="m-[12px_0_28px] text-[16px] text-[#D8CFBC] [overflow-wrap:anywhere]">
                      Enter the 6-digit code we just sent to{" "}<strong className="text-[#FAF4F0]">{vals.sentTo}</strong>.
                    </p>
                    <label className="block text-left text-[13px] font-semibold text-[#D8CFBC]">
                      One-time code{" "}
                      <input className="block w-full box-border mt-[8px] min-h-[72px] p-[0_20px] rounded-[16px] [border:1px_solid_#33342C] [background:#1C1D17] text-[#FAF4F0] [font:800_34px_ui-monospace,_Menlo,_monospace] tracking-[18px] text-center" type="text" inputMode="numeric" maxLength="6" autoComplete="one-time-code" placeholder="••••••" value={vals.code} onChange={vals.setCode} onKeyDown={(e) => { if (e.key === 'Enter') vals.verify(); }} aria-invalid={!!vals.codeError} aria-describedby={vals.codeError ? 'join-code-err' : undefined} style={vals.codeError ? { borderColor: '#FF6B6B' } : undefined} />
                    </label>
                    {vals.codeError ? <p id="join-code-err" className="m-[8px_0_0] text-left text-[13px] leading-[1.4] font-semibold text-[#FF6B6B]" role="alert">{vals.codeError}</p> : null}
                    {vals.codeInfo ? <p className="m-[8px_0_0] text-left text-[13px] leading-[1.4] font-semibold text-[#A3B4FF]" role="status">{vals.codeInfo}</p> : null}
                    <button className="tint mt-[30px] w-full min-h-[58px] [border:0] rounded-[999px] [background:rgba(91,124,255,0.18)] text-[#A3B4FF] inline-flex items-center justify-center gap-[6px] [font:800_17px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.verify} disabled={vals.busy}>
                      {vals.busy ? 'Please wait…' : 'Verify and continue'}
                    </button>
                    <div className="flex gap-[12px] mt-[10px]">
                      <button className="[flex:1] min-h-[48px] [border:0] [background:transparent] text-[#D8CFBC] [font:600_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.changeDetails}>
                        ← Change details
                      </button>
                      <button className="[flex:1] min-h-[48px] [border:0] [background:transparent] text-[#D8CFBC] [font:600_14px_Inter,_sans-serif] cursor-pointer" type="button" onClick={vals.resend} disabled={vals.busy}>
                        Send a new code
                      </button>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </main>
        </div>
      </>
    );
  }
}

export default withAuth(Join);
