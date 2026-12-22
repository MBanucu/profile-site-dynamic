# Dynamic profile-site prototype (SvelteKit on the phone)

Prototype proving a fully dynamic version of Michael's profile website
builds and runs in Termux on the Blackview XPLORE 2.

- SvelteKit 3 + Svelte 5 + TypeScript + Tailwind CSS v4, adapter-node
- SQLite via Node's built-in `node:sqlite` (no native npm DB module)
- SSR page from DB entries (DE/EN), DB page-view counter, contact form
  action writing to the DB, `/api/status` and `/health` endpoints
- Runs on 127.0.0.1:18082 on the phone (live static site stays on 18080),
  exposed tailnet-only via Tailscale Serve HTTPS 8444 for visual inspection

## Run on the phone

```sh
cd ~/profile-site-prototype
npm install
npm run build
HOST=127.0.0.1 PORT=18082 node build/index.js
```
