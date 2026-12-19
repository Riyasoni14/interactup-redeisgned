import { createClient } from '@supabase/supabase-js';

/*
  The one Supabase connection the whole site shares.

  Values come from `.env.local` (see .env.example and SETUP.md). Only the
  PUBLIC key belongs here: the database's Row Level Security rules decide
  what each visitor may read or change.

  If the values are missing, `supabase` is null and the account features
  show an honest "not connected yet" message instead of pretending to work.
*/
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && key);

export const supabase = supabaseConfigured
  ? createClient(url, key, {
      auth: {
        persistSession: true, // stay logged in between visits
        autoRefreshToken: true,
        detectSessionInUrl: false, // we use 6-digit codes, not magic links
      },
    })
  : null;

export const NOT_CONNECTED_MESSAGE = 'Accounts are not connected yet. Please try again later.';
