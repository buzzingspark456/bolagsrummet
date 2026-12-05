# Bolagsrummet Supabase setup

This project is intentionally linked to the separate Supabase project `jfcmefgoxnsitsvcshch`. Do not reuse Bokix credentials, database URLs, or service-role keys here.

## Runtime configuration

Set these variables in local `.env.local` and in the Bolagsrummet Vercel project only:

- `NEXT_PUBLIC_SUPABASE_URL=https://jfcmefgoxnsitsvcshch.supabase.co`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<the publishable key from this project>`

Never add a database password, secret key, or service-role key to client code or Git.

## Redirect URLs while using the Vercel subdomain

In Supabase Authentication → URL Configuration, use `https://bolagsrummet.vercel.app` as the Site URL. Add these Redirect URLs:

- `https://bolagsrummet.vercel.app/auth/callback`
- `http://localhost:3000/auth/callback`
- `http://localhost:3006/auth/callback`

The app's signup and password recovery links return through `/auth/callback` on the current host.

## Email confirmation templates

Paste `email-templates/confirm-signup.html` into the signup confirmation template and `email-templates/reset-password.html` into the password recovery template in Supabase Auth. Keep `{{ .ConfirmationURL }}` unchanged. These templates brand the email content; without a sending domain, the sender address itself remains Supabase's shared sender.

Supabase's built-in mailer is for testing: it only sends to addresses belonging to the project's organization and is rate-limited. Public signups need a custom SMTP provider. A custom sender address branded as Bolagsrummet additionally needs a domain verified with that provider.

## Database migration and editor access

`migrations/20261205000100_bolagsrummet_core.sql` creates the article, editor-access, and advertiser-inquiry tables with row-level security. Apply it only to project `jfcmefgoxnsitsvcshch`.

After creating and confirming the owner's Supabase Auth user, add that user's UUID to `public.editorial_admins` in the Supabase SQL editor. Only users listed there can open `/admin` or `/skriv`. New signups do not receive editorial access automatically.
