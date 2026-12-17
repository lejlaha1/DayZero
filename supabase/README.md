# Setting up accounts

DayZero uses [Supabase](https://supabase.com) for email accounts. Without it, the app still works and keeps everything in the browser.

1. **Create a project** at supabase.com (the free plan is enough). Pick an EU region, for example Frankfurt, so data stays close to Sarajevo and under GDPR.
2. **Create the table.** Go to SQL Editor → New query, paste in [schema.sql](schema.sql) and click Run.
3. **Add the keys.** Copy `.env.example` to `.env` in the project folder. Fill in the Project URL and the `anon` public key from Project Settings → API. Then restart `npm run dev`.
4. **Set the website address.** Go to Authentication → URL Configuration:
   - Site URL: `http://localhost:5173` while developing (later, your real address).
   - Redirect URLs: add `http://localhost:5173/reset-password` (and the same path on your real address).
5. **Community.** The Community forum uses the tables in the second half of [schema.sql](schema.sql) (from "Community" down). You can paste the whole file into a new query and run it again at any time: it never deletes data. Reports people send land in the `forum_reports` table (Table Editor); delete a post or reply there to remove it.
6. **Optional: friendlier emails.** In Authentication → Email Templates you can change the confirmation and password-reset emails. Supabase's built-in email service only sends a few emails per hour. Before real people use DayZero, connect your own email provider under Authentication → SMTP Settings.

The `anon` key is meant to be public: it's safe in the browser. What keeps each person's data private is the Row Level Security in `schema.sql`. Never put the `service_role` key in `.env` or anywhere in this project.
