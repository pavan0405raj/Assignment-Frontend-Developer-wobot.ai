# Wobot Camera Dashboard

A lightweight React + Vite dashboard for viewing and managing camera data fetched from Wobot's hiring-assignment API.

**Tech stack**
- React
- Vite
- Tailwind CSS (project references `src/index.css`)
- Axios for API calls

**Quick start**
1. Install dependencies

```bash
cd wobot-camera-dashboard
npm install
```

2. Run dev server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
npm run preview
```

**Available npm scripts**
- `dev` — start Vite dev server
- `build` — bundle for production
- `preview` — preview production build locally

**Important files**
- `src/main.jsx` — application entry
- `src/App.jsx` — main dashboard and layout
- `src/api/cameraApi.js` — Axios instance and API helpers
- `src/components/` — UI components (table, pagination, health cell, status chip)

**Notes & security**
- The API token used for the assignment is present in `src/api/cameraApi.js`. Remove or rotate it for any real deployment.
- Some unused example files were removed during cleanup. If you need them back, restore from Git history.

If you'd like, I can:
- Commit these changes for you (`git add` + `git commit`)
- Run the dev server and fix any runtime warnings
- Add a CONTRIBUTING or testing scaffold
