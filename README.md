# InteractUp website (React + Vite + Tailwind)

Coded from the "InteractUp Redesign Concept – The Stage" design. The look, copy, colours,
spacing, animations and interactions are kept exactly as designed.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/
npm run preview  # serve the production build
```

## Pages

| URL | File | Design artboard |
| --- | --- | --- |
| `/` | `src/pages/Home.jsx` | 1 · Homepage |
| `/programs` | `src/pages/Programs.jsx` | 2 · Programs |
| `/find-your-circle` | `src/pages/FindYourCircle.jsx` | 3 · Find your circle (quiz) |
| `/events` | `src/pages/Events.jsx` | 4 · Events & competitions |
| `/speaker-booth` | `src/pages/SpeakerBooth.jsx` | 5 · Speaker Booth |
| `/colleges` | `src/pages/Colleges.jsx` | 6 · For colleges |
| `/about` | `src/pages/About.jsx` | 7 · About |
| `/impact` | `src/pages/Impact.jsx` | 8 · Impact & stories |
| `/streak-ladder` | `src/pages/StreakLadder.jsx` | 9 · Streak ladder |
| `/partners` | `src/pages/Partners.jsx` | 10 · Partners & brands |
| `/join` | `src/pages/Join.jsx` | 11 · Join / apply |
| `/login` | `src/pages/Login.jsx` | 12 · Log in & dashboard |
| `/verify` | `src/pages/Verify.jsx` | 13 · Verify a certificate |
| `/faq` | `src/pages/FAQ.jsx` | 14 · FAQ |
| `/contact` | `src/pages/Contact.jsx` | 15 · Contact |
| `/privacy` | `src/pages/Privacy.jsx` | 16 · Privacy policy |
| `/terms` | `src/pages/Terms.jsx` | 17 · Terms of use |

## Project structure

```
index.html                 HTML shell
src/main.jsx               app entry (router)
src/App.jsx                routes + page titles
src/index.css              Tailwind setup (see "Styling" below)
src/pages/*.jsx            one component per page
src/components/Nav.jsx     shared top navigation (prop: active="programs" | "events" | …)
src/components/Footer.jsx  shared footer
src/components/PageStyle.jsx   loads a page's own CSS + fonts while it is open
src/components/SmartLink.jsx   internal links via React Router, external links as <a>
src/components/ScrollToTop.jsx new page starts at the top; /page#section scrolls to it
src/styles/*.css           each page's animations, hover effects and media queries
public/img/                all photos
```

## How a page is built

Each page is a React class component:

- `state` + methods hold the interactive behaviour (quiz steps, filters, timers, forms).
- `renderVals()` prepares the data the page shows (lists of cards, labels, colours).
- `render()` is the markup. Static styling is Tailwind classes; values that change with
  state (e.g. the selected tab's colour) are inline `style={{ … }}`.

To change text, edit it directly in the page's `render()` or in the lists inside `renderVals()`.

## Styling notes

- **Tailwind** utilities are used for all static styles, mostly with exact arbitrary
  values (`p-[20px_48px]`, `text-[#FAF4F0]`) so the result matches the design pixel for pixel.
- Tailwind's **preflight reset is turned off** on purpose: the design was made on the
  browser's default styles, and the reset would change headings, lists and buttons.
- Page CSS files in `src/styles/` sit in a lower cascade layer than Tailwind utilities,
  mirroring how the design's inline styles beat its page CSS.
- Fonts (Bricolage Grotesque, Inter, DM Sans) load from Google Fonts per page, as in the design.

## Responsive layout (phone, tablet, desktop)

The desktop design (1240px content width) is the base. Smaller screens are
handled only with "max-width" Tailwind variants, so desktop is never affected:

| Prefix        | Applies below | Used for                                   |
| ------------- | ------------- | ------------------------------------------ |
| `max-nav:`    | 1100px        | swap the header links for the hamburger menu |
| `max-lg:`     | 1024px        | tablets: 2-column grids, smaller headlines |
| `max-md:`     | 768px         | phones: single column, 20px side padding, tap-friendly buttons |
| `max-[1340px]:` / `max-[1200px]:` | those widths | a few wide desktop blocks that overflowed on small laptops |

- `src/components/MobileMenu.jsx` is the hamburger menu (dark and light
  themes). It is used by the shared `Nav` and by the homepage header.
- The `nav` breakpoint is defined in `src/index.css` (`--breakpoint-nav`).
- To tweak a page on phones, add a `max-md:` class next to the existing one,
  for example `text-[54px] max-md:text-[38px]`.

## Accounts and database (Supabase)

Student sign-up and log-in are real, using **Supabase Auth** (6-digit email codes) and a
**Supabase Postgres** database protected by Row Level Security. See **[SETUP.md](SETUP.md)**
for the step-by-step connection guide.

- `supabase/migrations/` holds the database. Run the files in order in Supabase's SQL Editor.
  - `…01_foundation.sql`: tables (profiles, user_roles, programs, applications, application_status_history) and security rules
  - `…02_programs_seed.sql`: the 13 programs and 7 open events
- `src/lib/supabase.js` is the connection (reads `.env.local`; see `.env.example`).
- `src/lib/auth.jsx` provides who is logged in (`AuthProvider`, `useAuth`, `withAuth`) and the account actions.
- Without `.env.local`, the site still works and account buttons say "Accounts are not connected yet".
- Never put a Supabase secret/service-role key or any email API key in this project.

Status: Phase 1 (registration, login, logout, profiles, database) is done. Applications are
still front-end only until Phase 2.

## Other forms

The Contact, Colleges, Partners and Verify forms are front-end only: they validate input and show a
confirmation, but don't send anything yet.

## Deploying

It is a single-page app, so the host must send every URL to `index.html`.
`vercel.json` (Vercel) and `public/_redirects` (Netlify) already do this.
