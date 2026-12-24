# Ebb Tide

Simple tide app using NOAA CO-OPS data.

```bash
npm install
npm run dev
npm test
```

## Deploying
Pushing to `master` runs `.github/workflows/deploy.yml`, which publishes to GitHub Pages at
https://mikalmorello.github.io/ebb-tide/. Set up once: Settings → Pages → Source: **GitHub Actions**.

https://ebbtide.app is not updated by this. It is still served by Firebase Hosting (project `ebb-tide-app`)
until its DNS is moved.

## Moving ebbtide.app to GitHub Pages
Afterwards https://mikalmorello.github.io/ebb-tide/ redirects to the domain.

1. GitHub account Settings → Pages → verify `ebbtide.app` (adds a TXT record). This stops others claiming it.
2. Repo Settings → Pages → Custom domain: `ebbtide.app`. No `CNAME` file is needed with an Actions deploy.
3. Actions → Deploy to GitHub Pages → Run workflow. The build picks up the new base path (`/`) by itself.
4. At the DNS provider, replace the Firebase records for `ebbtide.app`:
   - `A`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` (optional): `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www` (optional) `CNAME`: `mikalmorello.github.io`
5. Repo Settings → Pages → **Enforce HTTPS** once the certificate is issued.

`.app` domains only work over HTTPS, so expect the site to be unreachable between the DNS change and the
certificate being issued. To go back, restore the old DNS records (note them first).

## External services
Checked December 2026.

| Service | Used by | Cost |
|---|---|---|
| NOAA CO-OPS API (`api.tidesandcurrents.noaa.gov`) | The app, for stations and tides | No key or account, so nothing to bill. The [API page](https://api.tidesandcurrents.noaa.gov/api/prod/) states no price and says heavy use is throttled. |
| Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`) | The app, for the Karla font | [Free](https://developers.google.com/fonts/faq), no key or account. Google receives visitors' IP addresses. |
| GitHub Pages | Hosting | [Free for public repos](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), soft limit 100 GB a month. |
| GitHub Actions | Build and deploy | [Standard runners are free for public repos](https://docs.github.com/en/billing/concepts/product-billing/github-actions). |
| npm registry | Build only | Public packages, no account. |
| Firebase Hosting | Serves the old `ebbtide.app` | **Unverified: plan unknown.** On Spark it [cannot bill](https://firebase.google.com/docs/hosting/usage-quotas-pricing) (the site is disabled past 10 GB a month); on Blaze it can. Check the plan in the Firebase console under Usage and billing. |
| `ebbtide.app` domain | The address | **Yearly renewal fee.** Registrar, price and renewal date are unverified. |

No analytics. The cdnjs weather icons and Roboto font the old version loaded were unused and are removed.
The app uses no Firebase SDK, database or storage.
