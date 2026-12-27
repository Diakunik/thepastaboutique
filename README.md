# The Pasta Boutique

Production static site for [thepastaboutique.com](https://thepastaboutique.com).

## Build

```bash
npm ci
npm run build
```

The static export is written to `out/` for GitHub Pages. Pushes to `main` deploy automatically through `.github/workflows/deploy.yml`.

## Routes

- `/` homepage
- `/articles/[slug]/` all 28 buying, comparison and care guides
- `/category/pasta/`, `/category/knives/`, `/category/ovens/`, `/category/boards/`, `/category/care/`
- `/finder/`, `/comparisons/`
- `/about/`, `/editorial-standards/`, `/affiliate-disclosure/`, `/privacy-policy/`, `/cookie-policy/`, `/contact/`
