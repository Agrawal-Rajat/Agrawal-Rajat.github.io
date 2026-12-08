# rajatagrawal.me

Personal portfolio of Rajat Agrawal: a single-page site built with React and Vite.

## Develop

```bash
npm install
npm run dev
```

## Edit content

All text, projects, roles and links live in [`src/data.js`](src/data.js). Change them there; the sections read from it.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**. `public/CNAME` keeps the custom domain `rajatagrawal.me`.
