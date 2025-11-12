# Dark/Light Mode by Pathname (Next.js App Router)

This minimal Next.js project demonstrates applying **dark mode** styles when the current route is `/dark-mode`, and light mode elsewhere (e.g., `/light-mode` and `/`). It uses:

- `Link` for navigation
- `usePathname()` (from `next/navigation`) to inspect the current route
- `clsx` to conditionally apply CSS classes

## Quick Start

```bash
npm install
npm run dev
# open http://localhost:3000
```

## What to Try

- Click **Dark-Mode** and **Light-Mode** buttons on the home page.
- Visit `/dark-mode` to see dark styles.
- Visit `/light-mode` to see light styles.

## Files of Interest

- `app/page.js`: Home page using `usePathname` + `clsx` to toggle `.dark-mode`
- `app/dark-mode/page.js`: Static dark page
- `app/light-mode/page.js`: Static light page
- `app/layout.js`: Imports global styles
- `styles/globals.css`: Defines `.container`, `.dark-mode`, and basic buttons