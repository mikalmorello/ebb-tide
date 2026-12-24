# Ebb Tide

Simple tide app using NOAA CO-OPS data.

```bash
npm install
npm run dev
npm test
```

## Deploying
Pushing to `master` runs `.github/workflows/deploy.yml`:

- https://ebbtide.app — Firebase Hosting (project `ebb-tide-app`)
- https://mikalmorello.github.io/ebb-tide/ — GitHub Pages

Set up once:

1. Settings → Pages → Source: **GitHub Actions**. Leave the custom domain empty.
2. Settings → Secrets and variables → Actions: add `FIREBASE_SERVICE_ACCOUNT_EBB_TIDE_APP`, the JSON key of a service account with the Firebase Hosting Admin role.
