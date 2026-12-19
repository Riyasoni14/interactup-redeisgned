# Connecting InteractUp to Supabase (Phase 1)

This guide connects the website to **Supabase**, the service that stores student
accounts and profiles and sends the 6-digit login codes. You don't need to know any
programming. Follow the steps in order; each one says exactly where to click.

It takes about 20 minutes. Supabase's dashboard changes now and then, so if a button
has a slightly different name, look for the closest match.

---

## What you'll end up with

| Where | What |
|---|---|
| Supabase website | A free project holding the database and the login system |
| `.env.local` file on your computer | Two values that tell the website which Supabase project to use |
| Vercel / Netlify (when you publish) | The same two values |

> **Two keys, two rules**
> Supabase gives you a **public** key and a **secret** key.
> - The **public** key ("Publishable key", starting `sb_publishable_`, or the older "anon public" key) goes in the website. That's safe: the database's security rules decide what each person can see.
> - The **secret** key ("Secret key" / "service_role") must **never** go in this project, in a chat, or anywhere public. Phase 1 doesn't need it at all.

---

## Step 1 · Create a Supabase account

1. Go to **https://supabase.com** and click **Start your project** (top right).
2. Sign up with GitHub or with your email. If you use email, confirm it from the email Supabase sends you.

## Step 2 · Create the project

1. In the dashboard, click **New project**.
2. Choose your organization (Supabase creates a personal one for you).
3. Fill in:
   - **Project name:** `interactup`
   - **Database password:** click **Generate a password**, then save it in your password manager. You won't need it for these steps, but keep it.
   - **Region:** **South Asia (Mumbai)**. It's closest to your students, so the site is faster.
   - **Plan:** Free is fine.
4. Click **Create new project** and wait 1–2 minutes until the dashboard says the project is ready.

## Step 3 · Copy the two values into the website

1. In your project, click the **gear icon (Project Settings)** at the bottom of the left sidebar.
2. Open **Data API** (or **API**). Copy the **Project URL**. It looks like `https://abcdefghijkl.supabase.co`.
3. Open **API Keys**. Copy the **Publishable key** (starts `sb_publishable_`).
   If you only see "Legacy API keys", copy the one labelled **anon public**. **Don't** copy `service_role` or any "secret" key.
4. On your computer, open the project folder in VS Code. Find the file **`.env.example`**, make a copy of it in the same folder, and name the copy **`.env.local`**.
5. Paste the values after the `=` signs, with no spaces or quotes:

   ```
   VITE_SUPABASE_URL=https://abcdefghijkl.supabase.co
   VITE_SUPABASE_ANON_KEY=sb_publishable_xxxxxxxxxxxxxxxx
   ```

6. Save the file. **Stop and restart** the website (`npm run dev`), because the values are read only at start-up.

`.env.local` is listed in `.gitignore`, so it won't be uploaded to GitHub.

## Step 4 · Create the database tables

1. In Supabase, click **SQL Editor** in the left sidebar.
2. Click **+ New query** (or the **+** tab).
3. In VS Code, open `supabase/migrations/20261215000001_foundation.sql`. Select everything (Cmd+A), copy it, and paste it into the Supabase editor.
4. Click **Run** (bottom right, or Cmd+Enter). You should see **"Success. No rows returned."**
5. Open a **new query** again, then copy and paste `supabase/migrations/20261215000002_programs_seed.sql` and click **Run**.
6. Check it worked: click **Table Editor** in the left sidebar. You should see `profiles`, `programs`, `applications`, `application_status_history` and `user_roles`. Open **programs**: it should have 20 rows (13 programs and 7 events).

> If step 3 shows an error like `type "program_kind" already exists`, the first file has already been run. Don't run it twice. The second file *is* safe to run again.

## Step 5 · Switch on 6-digit email codes

1. Click **Authentication** in the left sidebar.
2. Go to **Sign In / Providers** (or **Providers**) and open **Email**. Make sure:
   - **Enable Email provider** is **on**.
   - **Confirm email** is **on**.
   - **Email OTP Length** is **6** (the website's code box takes 6 digits).
   - **Email OTP Expiration** is **600** seconds (10 minutes) or less.
3. Click **Save**.

## Step 6 · Make the emails show the code

By default, Supabase's emails contain a link, not a code. Change two templates:

1. **Authentication → Emails** (or **Email Templates**).
2. Open **Confirm signup**. Replace the **Subject** and **Body** with:

   Subject: `Your InteractUp code: {{ .Token }}`

   ```html
   <div style="font-family:Inter,Arial,sans-serif;background:#11120D;color:#FAF4F0;padding:32px;border-radius:16px;max-width:480px">
     <h2 style="margin:0 0 8px;font-size:24px">Welcome to InteractUp</h2>
     <p style="margin:0 0 20px;color:#D8CFBC">Enter this code on the website to verify your email:</p>
     <p style="margin:0 0 20px;font:800 34px Menlo,monospace;letter-spacing:10px;color:#FAF4F0">{{ .Token }}</p>
     <p style="margin:0;color:#8F8B7C;font-size:13px">The code expires in 10 minutes. If you didn't ask for it, you can ignore this email.</p>
   </div>
   ```

3. Click **Save**. Open **Magic Link** (used for logging in) and do the same, with the subject `Your InteractUp login code: {{ .Token }}` and the heading `Log in to InteractUp`.

## Step 7 · Try it yourself

1. Open the website (`npm run dev`, then http://localhost:5173/join).
2. Fill in Step 1 **with your own email** and press **Continue**.
3. Enter the 6-digit code from your inbox. You're registered, and the header now shows **My applications** and **Log out**.
4. In Supabase, **Table Editor → profiles** now shows your row.
5. Click **Log out**, then go to **Log in** and log in with the same email.

> **Important: who can receive codes right now?** Supabase's built-in email sender is only for testing. It sends to the email addresses of your Supabase team members, and only a few emails per hour. So **you** can test, but students won't get codes until Step 9 is done.

## Step 8 · Make yourself an admin (for Phase 4)

Do this after you've registered (Step 7). In **SQL Editor → New query**, paste this, change the email to yours, and click **Run**:

```sql
insert into public.user_roles (user_id, role)
select id, 'admin' from auth.users where email = 'you@example.com'
on conflict do nothing;
```

It should say **"Success. 1 row affected"** (0 means that email hasn't registered yet). Only someone with access to your Supabase dashboard can do this. The website can't.

## Step 9 · Send real emails to students (before launch)

So that every student receives their code, connect a proper email sender. We'll use **Resend**, which also sends the application emails in Phase 5.

1. Create an account at **https://resend.com**.
2. **Domains → Add Domain**: enter a domain you own (e.g. `interactup.in`). Resend shows a few **DNS records**. Add them where you bought the domain (GoDaddy, Hostinger, Cloudflare…), then click **Verify** in Resend. This can take from a few minutes to a few hours.
3. **API Keys → Create API Key** (permission: *Sending access*). Copy it. It's a **secret**: don't put it in the project or share it.
4. In Supabase: **Authentication → Emails → SMTP Settings** → turn on **Enable Custom SMTP**, then fill in:
   - Sender email: `no-reply@interactup.in` (your verified domain)
   - Sender name: `InteractUp`
   - Host: `smtp.resend.com` · Port: `465`
   - Username: `resend` · Password: *the Resend API key*
5. **Save**. Then, under **Authentication → Rate Limits**, raise **emails sent per hour** to what you need (e.g. 100).

No domain yet? You can finish Phases 2–4 and test with your own email. Students need Step 9 before you announce the site.

## Step 10 · When you publish (Vercel or Netlify)

Add the same two values to your hosting:
- **Vercel:** Project → **Settings → Environment Variables**. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, then **Redeploy**.
- **Netlify:** Site → **Site configuration → Environment variables**. Add both, then **Trigger deploy**.

Then, in Supabase, **Authentication → URL Configuration**: set **Site URL** to your live address (e.g. `https://interactup.vercel.app`).

---

## If something goes wrong

| You see | What it means / what to do |
|---|---|
| "Accounts are not connected yet" | `.env.local` is missing, misnamed, or the site wasn't restarted (Step 3). |
| "We couldn't send the email just now" | The built-in sender's hourly limit was hit, or Step 9's SMTP details are wrong. |
| No email arrives | Check spam. Without Step 9, only Supabase team members' addresses receive emails. |
| "Please wait N seconds…" | Supabase allows one code per email per minute. Wait, then use **Send a new code**. |
| The code is 8 digits | Set **Email OTP Length** to 6 (Step 5). |
| "This email already has an account" | Use **Log in instead**. Each email and WhatsApp number can have only one account. |
