# Xenova Academia — Deployment

## Platform
- Frontend: Vite + React (static build → `dist/`)
- Hosting: Netlify
- Source control: GitHub (`xenova-studios`)
- Auth + Database: Firebase (Spark plan)

## Environment variables
- Public (`VITE_*`): Firebase web config — safe in browser
- Server-only: none required at launch (client-driven deletion)

## Netlify settings
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 26.x (already installed locally as v26.15.1)

## Free-tier awareness
- Netlify credits: 300/month, hard limit (no surprise bill)
- Firebase Spark: daily quotas for reads/writes/deletes; monthly egress
- No Blaze plan required at launch
- No paid services required

## Deployment procedure
(To be completed in Phase 15)