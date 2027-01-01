# Ebb Tide

Simple tide app using NOAA CO-OPS data.

```bash
npm install
npm run dev
npm test
```

## Specs
Behavior is described in `openspec/` ([OpenSpec](https://github.com/Fission-AI/OpenSpec), being trialled).
`npm run spec -- list --specs` lists specs and `npm run spec -- validate --all --strict` checks them
(needs Node 22.20 or newer).

## Deploying
Pushing to `master` runs `.github/workflows/deploy.yml`, which publishes to GitHub Pages at
https://mikalmorello.github.io/ebb-tide/.

https://ebbtide.app is not updated by this. It is still served by Firebase Hosting (project `ebb-tide-app`)
until its DNS is moved.

## Going back
The branch `pre-ai` holds `master` as it was before this revival. To go back, ask for `master` to be restored
from it, and leave `pre-ai` itself untouched. That restores the code only: the old app has no deploy workflow,
so GitHub Pages keeps the last published build until you choose **Unpublish site** in repo Settings → Pages.

## Owner to-do
All of this works in a browser, including on a phone.

### Check costs
1. [Firebase console](https://console.firebase.google.com/project/ebb-tide-app/usage) → Usage and billing:
   note the plan. **Spark** cannot bill you. **Blaze** can; downgrading to Spark, or setting a budget alert,
   limits that. Don't upgrade if asked.
2. At your domain registrar, note the `ebbtide.app` renewal date and price, and whether auto-renew is on.

### Optional: move ebbtide.app to GitHub Pages
Until then `ebbtide.app` keeps showing the old, broken version. After the move,
https://mikalmorello.github.io/ebb-tide/ redirects to the domain. `.app` domains only work over HTTPS, so
expect the site to be unreachable between step 6 and the certificate being issued.

3. [Account Settings → Pages](https://github.com/settings/pages) → **Add a domain** → `ebbtide.app`. Add the TXT
   record it shows at your DNS provider, then **Verify**. This stops others claiming the domain.
4. Repo Settings → Pages → Custom domain: `ebbtide.app` → **Save**. No `CNAME` file is needed. A DNS warning
   is expected until step 6.
5. Actions → **Deploy to GitHub Pages** → **Run workflow** on `master`. The build picks up the new base path.
6. At your DNS provider, write down the current records for `ebbtide.app` (to go back, restore them), then
   replace the `A`/`AAAA` records with:
   - `A`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` (optional): `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www` (optional) `CNAME`: `mikalmorello.github.io`
7. Repo Settings → Pages: once the DNS check passes, tick **Enforce HTTPS** (it can take a while to become
    available).
8. Verify: https://ebbtide.app loads with a padlock and shows tide times, and
    https://mikalmorello.github.io/ebb-tide/ redirects to it.

## External services
Checked December 2026.

| Service | Used by | Cost |
|---|---|---|
| NOAA CO-OPS API (`api.tidesandcurrents.noaa.gov`) | The app, for stations and tides | No key or account, so nothing to bill. The [API page](https://api.tidesandcurrents.noaa.gov/api/prod/) states no price and says heavy use is throttled. |
| Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`) | The app, for the Karla font | [Free](https://developers.google.com/fonts/faq), no key or account. Google receives visitors' IP addresses. |
| GitHub Pages | Hosting | [Free for public repos](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), soft limit 100 GB a month. |
| GitHub Actions | Build and deploy | [Standard runners are free for public repos](https://docs.github.com/en/billing/concepts/product-billing/github-actions). |
| npm registry | Build and `npm run spec` | Public packages, no account. |
| OpenSpec | Writing specs; not part of the app | [MIT licensed](https://github.com/Fission-AI/OpenSpec/blob/main/LICENSE), no account. Its telemetry and update check are turned off by `npm run spec`. |
| Firebase Hosting | Serves the old `ebbtide.app` | **Unverified: plan unknown.** On Spark it [cannot bill](https://firebase.google.com/docs/hosting/usage-quotas-pricing) (the site is disabled past 10 GB a month); on Blaze it can. Check the plan in the Firebase console under Usage and billing. |
| `ebbtide.app` domain | The address | **Yearly renewal fee.** Registrar, price and renewal date are unverified. |

Google Analytics (free) counts visits, from `public/analytics.js`. The cdnjs weather icons and Roboto font the old version loaded were unused and are removed.
The app uses no Firebase SDK, database or storage.
