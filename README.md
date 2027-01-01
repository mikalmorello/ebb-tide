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
Pushing to `main` runs `.github/workflows/deploy.yml`, which publishes to GitHub Pages at https://ebbtide.app.
https://mikalmorello.github.io/ebb-tide/ redirects there. The custom domain is set in repo Settings → Pages.

The domain moved from Firebase Hosting (project `ebb-tide-app`) on 31 December 2026. To go back, restore these records
in the [Squarespace account](https://account.squarespace.com/domains) and remove the custom domain in Settings → Pages:
`A` `@` `151.101.1.195` and `151.101.65.195` (1 hour); `CNAME` `www` `ebbtide.app` (3 hours).
Firebase still holds the 29 December build.

## Going back
The branch `pre-ai` holds `master` as it was before this revival. To go back, ask for `master` to be restored
from it, and leave `pre-ai` itself untouched. That restores the code only: the old app has no deploy workflow,
so GitHub Pages keeps the last published build until you choose **Unpublish site** in repo Settings → Pages.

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
| Firebase Hosting | Nothing. Kept as the fallback for `ebbtide.app` | Free **Spark** plan (checked 31 December 2026), which [cannot bill](https://firebase.google.com/docs/hosting/usage-quotas-pricing). |
| `ebbtide.app` domain | The address | **$14 a year**, through Squarespace Domains, auto-renew on. Details: `DOMAINS.md` in the `standards` repo. |

Google Analytics (free) counts visits, from `public/analytics.js`. The cdnjs weather icons and Roboto font the old version loaded were unused and are removed.
The app uses no Firebase SDK, database or storage.
