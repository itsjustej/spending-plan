# Spending plan

A one-page monthly spending planner: split your pool across categories with sliders,
lock it in, log spending, and see pace and what's left in each category. Whatever is
left to give each month shows at the top as your trip fund.

- `index.html` — the whole app
- `api/data.js` — optional cloud save (a Vercel function that stores your data in Redis)

## Saving

The app saves on the device you're using and, once cloud save is connected, online too.
Cloud save turns on by itself on every device, with nothing to enter, so your phone and
computer always show the same numbers. Clearing Safari can't erase your data either.

There's no passcode, so anyone who has your site's link could see and change your data.
Keep the link to yourself. Vercel names the site after the project (for example
spending-plan.vercel.app), which is easy to guess, so rename the project to something
unusual under Settings → General.

## Set up cloud save on Vercel (one time, ~3 minutes)

1. In your Vercel project, open **Storage** (or the Marketplace) and add **Upstash for
   Redis** (the free plan is plenty). Connect it to this project. This adds
   `KV_REST_API_URL` and `KV_REST_API_TOKEN` for you.
2. **Redeploy** (Deployments → ⋯ → Redeploy) so the new settings take effect.
3. Open your site. The line under the trip fund says "Saved to the cloud" when it's working.

A device that has never synced (new, or with Safari cleared) loads the cloud copy first,
so it can't overwrite what's saved.

Optional: to require a passcode after all, add `SYNC_PASSCODE` in Settings → Environment
Variables and redeploy. Each device then asks for it once.

## On your iPhone

Open the site in Safari → Share → Add to Home Screen, and open it from that icon.
