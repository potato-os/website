# Potato OS Website

Marketing site for Potato OS, built with Next.js and exported as a static site for GitHub Pages.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Preview

```bash
npm run build
npm run start
```

`npm run start` serves the generated `out/` directory.

## Deployment

GitHub Pages deployment is handled by [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml), which builds the site and publishes `out/`.

The repository Pages source must be set to `GitHub Actions`.
