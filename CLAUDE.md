# Iowa AI Education website

Public website for **Iowa AI Education**, served at https://iowaaieducation.com.

## Status
Placeholder "coming soon" page only. The site's purpose and content have **not been decided yet**.
Do not invent programs, people, events, prices, contact details, or claims. Ask Joe when content is needed.

## Who works on this and how
- Owner: Joe (GitHub `thamnophis123`). Joe works almost entirely from an **iPhone**, using the Claude app.
- Most changes are made by AI (Claude). Joe reviews and merges.

### The PR workflow (always follow it)
1. Joe asks Claude for a change in the Claude iPhone app.
2. Claude creates a branch, makes the change, runs `npm run build` to be sure it builds, and opens a **pull request** against `main`.
3. Vercel automatically comments on the PR with a **preview link**. Joe checks it on his phone.
4. Joe merges the PR in the GitHub app. Merging to `main` deploys to production on Vercel.

Rules for AI sessions:
- Never push directly to `main`. Always use a branch and a PR.
- Keep PRs small and focused, with a plain-English description of what changed and what to look at in the preview.
- Write PR descriptions for someone reading on a phone: short, no jargon.
- Make sure every page looks good on a phone screen first (mobile-first CSS).

## Tech
- [Astro](https://astro.build) static site. No backend, no database.
- Pages live in `src/pages/` (each `.astro` file is a route). Shared page shell is `src/layouts/Base.astro`.
- Static files (images, favicon) go in `public/`.
- Commands: `npm install`, `npm run dev` (local server), `npm run build` (outputs to `dist/`).

## Hosting
- Vercel project imported from this GitHub repo; framework preset Astro, defaults otherwise.
- Domain `iowaaieducation.com` registered at Cloudflare; DNS points to Vercel (records set in Cloudflare, proxy off / "DNS only").
