# Spending plan

A one-page monthly spending planner: split your pool across categories with sliders,
lock it in, log spending, and see pace and what's left in each category. Whatever is
left to give each month shows at the top as your trip fund.

- `index.html` — the whole app
- `api/data.js` — optional cloud save (a Vercel function that stores your data in Redis)

## Saving

The app always saves on the device you're using. Turn on **Cloud save** so a copy also
lives online: then clearing Safari can't erase your data, and your phone and computer
share the same plan.

## Set up cloud save on Vercel (one time, ~5 minutes)

1. In your Vercel project, open **Storage** (or the Marketplace) and add **Upstash for
   Redis** (the free plan is plenty). Connect it to this project. This adds
   `KV_REST_API_URL` and `KV_REST_API_TOKEN` for you.
2. Go to **Settings → Environment Variables** and add `SYNC_PASSCODE` with a passcode
   you choose. Anyone with your site link and this passcode can see and change your data,
   so make it something only you know.
3. **Redeploy** (Deployments → ⋯ → Redeploy) so the new settings take effect.
4. Open your site, go to **Plan → Cloud save**, enter the same passcode, and tap **Turn on**.
   Do the same on each device. The status line at the top says "Saved to the cloud" when
   it's working.

When you turn cloud save on, the app loads the cloud copy first, so a fresh or wiped
device can't overwrite what's saved.

## On your iPhone

Open the site in Safari → Share → Add to Home Screen, and open it from that icon.
