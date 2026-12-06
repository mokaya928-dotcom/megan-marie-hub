# Creator Hub Platform (GitHub + Vercel)

Landing page, private analytics dashboard and creator admin, all on Vercel.

## Layout
- `public/` the website (landing page, `/admin` dashboard, legal pages, photos)
- `api/hub.js` serverless backend entry (tracking, admin API, uploads, link checker)
- `src/worker.js` backend logic
- `vercel.json` routing

## Deploy
1. Push this folder to a GitHub repository.
2. Vercel, Add New Project, import the repo, press Deploy. No build settings needed.
3. Project, Storage tab, Create Database, choose Upstash for Redis (free plan), connect it to the project.
4. Project, Settings, Environment Variables, add `ADMIN_KEY` with a long random value (24+ characters).
5. Deployments tab, Redeploy the latest deployment so the new variables load.
6. Open `https://YOUR-PROJECT.vercel.app/admin` and sign in with the `ADMIN_KEY` value.

## Add a new creator
Sign in to `/admin` with the master key, use "Agency Multi Creator Provisioning" to add a slug, creator passcode and optional custom domain. The creator's page lives at `/c/<slug>` or on their own domain (add the domain in Vercel, then enter it in the provisioning form).

## Edit defaults
Change `public/config.js` for the first creator. Anything saved in `/admin` overrides it live.
