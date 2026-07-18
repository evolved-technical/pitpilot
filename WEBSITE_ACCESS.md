# PitPilot Website Access

## Current deployment

- Source: `website/`
- GitHub: `https://github.com/evolved-technical/pitpilot`
- Production branch: `main`
- Cloudflare Worker: `getpitpilot`
- Production route: `getpitpilot.com/*`
- Wrangler configuration: `wrangler.toml`
- Traffic logs: Cloudflare Workers Observability, sampling 100% of requests

## Deploy and verify

Run these commands from this workspace:

```powershell
npx wrangler deploy
npx wrangler deployments list
```

The Cloudflare Git integration is configured to run `npx wrangler deploy` when `main` changes. Codex can edit the files in `website/`, validate the bundle, commit reviewed changes, push `main`, and verify the production response.

## Traffic monitoring

For live request logs:

```powershell
npx wrangler tail getpitpilot
```

For deployment history, use `npx wrangler deployments list`. For charts and stored request logs, open the Worker in Cloudflare and choose **Observability**.

## Website files

- `website/index.html` - page content and structure
- `website/styles.css` - visual styling and responsive layout
- `website/app.js` - interactions and form behavior
- `website/config.js` - public links and non-secret configuration
- `website/assets/` - logo, product, and social-preview assets

## Remaining setup items

- `www.getpitpilot.com` does not currently resolve. Add it as a Cloudflare DNS hostname before attaching a second route or redirect.
- The early-access Formspree endpoint is still a placeholder in `website/config.js`.
- YouTube and TikTok profile URLs are blank until those accounts exist.

Never place Cloudflare, GitHub, Formspree, social-media, or other private tokens in source files or chat.
