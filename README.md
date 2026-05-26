# Novella Preconstruction

Next.js marketing site for Novella preconstruction, with a lead registration form backed by Supabase.

## Local development

1. Install dependencies:

   ```bash
   npm install --legacy-peer-deps
   ```

2. Copy environment variables:

   ```bash
   cp .env.example .env.local
   ```

3. Add your Supabase project URL and **anon** key to `.env.local` (from [Supabase Dashboard](https://supabase.com/dashboard) → Project Settings → API).

4. Run the dev server:

   ```bash
   npm run dev
   ```

## Supabase setup

Run the SQL files in `supabase/` in the Supabase SQL Editor (start with `novella_leads.sql`, then the migration files). Row Level Security allows anonymous **inserts** only; reads are restricted to the service role.

## Deployment

The project is configured for [Vercel](https://vercel.com). Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the Vercel project environment variables—do not commit real keys to Git.

## Security

- **Never commit** `.env.local` or any file containing API keys.
- Only the Supabase **anon** key belongs in the browser; never use the service role key in this app.
- Keep RLS enabled on `novella_leads` as defined in `supabase/novella_leads.sql`.
