# Cloudflare (static Astro)

This repo builds a **static** site to `dist/`. Do **not** let Wrangler run `astro add cloudflare` or a second `npm run build` on deploy.

## Classic Pages (Git integration)

| Setting | Value |
|--------|--------|
| Framework preset | Astro (or None) |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Deploy command** | *(leave empty)* |
| **Node.js version** | `22.23.4` (`.nvmrc`) |

## Workers Builds (build + deploy commands)

Your failure log shows **`Executing user deploy command: npx wrangler deploy`**. That bare command triggers Wrangler’s Astro **auto-setup** (Worker adapter, second build, compatibility-date errors).

**Change the deploy command to:**

```bash
npm run deploy
```

This uses committed [`wrangler.toml`](wrangler.toml) (static **assets only** in `dist/`) and **does not** reinstall or reconfigure the project.

| Setting | Value |
|--------|--------|
| **Build command** | `npm run build` |
| **Deploy command** | `npm run deploy` |
| **Node.js version** | `22.23.4` |

Do **not** use `npx wrangler deploy` alone unless `wrangler.toml` is already in the repo (it is now).

## Optional manual CLI

```bash
npm run deploy:pages
```

Classic Pages-only upload; use when you deploy from your machine, not Workers Builds.