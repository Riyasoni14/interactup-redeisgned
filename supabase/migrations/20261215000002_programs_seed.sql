-- =====================================================================
-- InteractUp · Phase 1 · Programs and events
--
-- Run this AFTER 20261215000001_foundation.sql (see SETUP.md, step 4).
-- Safe to run again: names are refreshed, nothing is duplicated, and an
-- availability you changed later (e.g. closing a program) is kept.
--
-- Names, categories, availability and deadlines are copied from the
-- website (src/pages/Programs.jsx and the "Open for applications" tab in
-- src/pages/Events.jsx). Nothing here is an official eligibility rule.
--
-- form_fields is left EMPTY on purpose: the program-specific questions are
-- proposed separately for your confirmation in Phase 2.
-- `id` must match the ids the website uses (programs) or the slugs below (events).
-- =====================================================================

insert into public.programs (id, kind, name, category, availability, deadline_label, sort_order) values
  -- The 13 programs (Programs page)
  ('core',      'program', 'Core Student Community',      'speaking', 'open',        null, 10),
  ('pro',       'program', 'InteractUp Professionals',    'career',   'open',        null, 20),
  ('fluency',   'program', 'Fluency & Weekend Sessions',  'speaking', 'open',        null, 30),
  ('nutrients', 'program', 'Mind Nutrients',              'career',   'invite_only', null, 40),
  ('projects',  'program', 'Live Projects',               'career',   'open',        null, 50),
  ('inspire',   'program', 'InspireTalk (Leadership)',    'career',   'open',        null, 60),
  ('theatre',   'program', 'Theatre Group',               'speaking', 'open',        null, 70),
  ('linkedin',  'program', 'LinkedIn Personal Branding',  'career',   'open',        null, 80),
  ('blueprint', 'program', 'Blueprint Syndicate',         'startup',  'open',        null, 90),
  ('startup',   'program', 'Start-Up Group',              'startup',  'open',        null, 100),
  ('connect',   'program', 'Connect Circle',              'wellness', 'open',        null, 110),
  ('social',    'program', 'InteractUp Social',           'wellness', 'open',        null, 120),
  ('intl',      'program', 'InteractUp International',    'career',   'open',        null, 130),
  -- The 7 events under "Open for applications" (Events page)
  ('cofounder',          'event', 'Be a Co-Founder: social experiences brand',       'VENTURE',   'open', 'Till 30 Jan', 210),
  ('nexus-hackathon',    'event', 'InteractUp NEXUS National Hackathon',             'HACKATHON', 'open', 'Till 30 Dec', 220),
  ('great-debate',       'event', 'The Great Debate: delimitation & representation', 'DEBATE',    'open', 'Till 23 Dec', 230),
  ('valuation-vanguard', 'event', 'Valuation Vanguard 2026',                         'FINANCE',   'open', 'Till 9 Mar',  240),
  ('impromptu-debates',  'event', 'Impromptu Debates & Stage Presence',              'SPEAKING',  'open', 'Rolling',     250),
  ('wellness-mixer',     'event', 'Connect Circle Wellness Mixer',                   'WORKSHOP',  'open', 'Rolling',     260),
  ('casing-challenge',   'event', 'Collaborative Soft Skills Casing Challenge',      'CHALLENGE', 'open', 'Ongoing',     270)
on conflict (id) do update set
  kind           = excluded.kind,
  name           = excluded.name,
  category       = excluded.category,
  deadline_label = excluded.deadline_label,
  sort_order     = excluded.sort_order;
