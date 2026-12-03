# CARAT EFX portfolio

React + Vite + GSAP site with a working admin dashboard.

## Run in VS Code
1. Install Node.js 18+. Open this folder in VS Code, then open the terminal.
2. `npm install`
3. Copy `.env.example` to `.env` and set `VITE_ADMIN_PASSWORD`.
4. `npm run dev` and open the address it prints.
5. Admin: `http://localhost:5173/#/admin`

## Customise content
Sign in at `/#/admin`. Projects (add, edit, delete, reorder, feature, thumbnails, video URLs), Pricing (all prices, features, delivery, revisions, visibility) and Website (hero, logo, profile, showreel, socials, WhatsApp, email, availability) all save instantly and show on the public site.
Video URLs can be direct MP4 links, YouTube or Vimeo. Sample data lives in `src/data/seed.js`.

## Important: how persistence works in this version
Content is saved in the **browser's localStorage** on the device you edit from. It survives refresh, but visitors on other devices see the sample data, not your edits. Use **Website > Download backup** to keep a copy.
The admin password is checked in the browser, so it is a convenience lock, not real security. Do not rely on it for a public site.

## Cloud persistence (so edits show for every visitor)
`supabase/schema.sql` contains the tables, Row Level Security policies, storage policies and the owner-admin step. To enable it:
1. Create a Supabase project, run `schema.sql` in the SQL editor, create the public `media` bucket.
2. Create your user in Authentication, then run the final `insert into public.admins` line with your email.
3. `npm i @supabase/supabase-js`, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (anon key only, never the service-role key), and replace the storage functions in `src/lib/store.js` and the login in `src/admin/Admin.jsx` with Supabase calls. This wiring is **not included** yet.

## Deploy
`npm run build` creates `dist/`. Upload it to Netlify, Vercel or Cloudflare Pages (build command `npm run build`, output `dist`). Hash routing means no redirect rules are needed.
