# Product Catalog (React + Vite)

Demo project for the React Frontend Task.

## Features
- Homepage with product list (fetched from Fake Store API)
- Product details page
- Responsive design (CSS Modules)
- React functional components + hooks
- Ready to deploy to GitHub Pages (uses gh-pages)

## Local setup
```bash
npm install
npm run dev
# open http://localhost:5173
```

## Deploy (example)
1. Set `homepage` in package.json to `https://<USERNAME>.github.io/<REPO>/`
2. Set `base` in vite.config.js to `'/<REPO>/'`
3. Push to GitHub
4. `npm run deploy` (requires gh-pages installed — included in devDependencies)
