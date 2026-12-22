# tigor.dev

Static personal site for [tigor.dev](https://tigor.dev). Plain HTML/CSS, no framework, no build step. Terminal/TUI look, Commit Mono (SIL OFL, self-hosted in `public/fonts/`). One tiny `theme.js` persists the manual light/dark toggle; the site works without it.

## Deploy

Cloudflare Workers with Static Assets, connected to this repo through Workers Builds.

- Production branch: `main`
- Build command: *(empty)*
- Deploy command: `npx wrangler deploy`
- Config: [`wrangler.jsonc`](./wrangler.jsonc) — serves `./public`, clean HTML URLs (`/privacy` → `privacy.html`), custom `404.html`
- Custom domain: `tigor.dev`

Every push to `main` triggers a new deploy. No secrets live in this repo.

## Edit content

All editable copy lives between the `EDITABLE CONTENT START` and `EDITABLE CONTENT END` comments in [`public/index.html`](./public/index.html). The CV/experience block is marked `CV START` / `CV END` so a regenerated CV can be pasted in without touching markup elsewhere.

`public/privacy.html` is the URL registered with Google OAuth (`https://tigor.dev/privacy`). Keep it live and accurate.

## Local preview

```sh
python3 -m http.server --directory public 8080
```

Cloudflare serves `/privacy` from `privacy.html`; the plain Python server needs `/privacy.html`.
