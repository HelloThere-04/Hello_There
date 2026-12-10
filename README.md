# Sleep A/B Logger

A small, offline-first web app (PWA) for running personal sleep experiments — e.g. *magnesium vs. nothing*, *mouth tape vs. none* — and exporting everything in a form you can hand straight to an AI for analysis.

**Live:** https://sleep-ab.pages.dev — open in Safari → Share → **Add to Home Screen**.

## Features
- **Reusable experiments**: pick a template or start blank; set the first night, testing period (any length, presets 1–8 weeks), 2–3 conditions, and the assignment scheme (balanced random, alternating, blocks, manual). "Reuse current setup" clones an experiment.
- **Toggle data sources & fields**: Polar H10 (RMSSD, resting HR, SDNN…), Apple Health (Sleep Score, stages, HRV, RHR, resp. rate, wrist temp, SpO₂), subjective ratings, evening confounders (caffeine, alcohol, workout, stress…), plus your own custom metrics.
- **Fast nightly logging**: evening + morning check-ins, autosave, condition reveal for tonight, per-night overrides and adherence, "Same as last night" fill, live time-in-bed.
- **Protocol tools**: target lights-out time (and deviation), editable pre-bed checklist, "Captured" chips per device (H10 / Watch / time-lapse video), condition-only and conditional custom fields (e.g. *Tape integrity* → *Time tape came off* only on taped nights), skip a night (shifts the rest), add extra nights, 1–5 or 1–10 rating scale.
- **Mouth tape template** reproduces the original 8-night UU TT UU TT logger (airway & room, dry mouth, wake type, alertness 30 min after waking, tape integrity…).
- **Insights**: per-condition means/SD, difference, Cohen's d, strip plots, timeline of the primary outcome and a confounder balance check.
- **Export for AI**: one tap shares a Markdown file (analysis prompt + design + metric dictionary + nightly CSV + summary) and a CSV. The prompt explains how to merge your Polar H10 and Apple Health exports by date. Also Copy / .md / CSV / JSON.
- **Private, with optional sync**: data lives in the browser's local storage. Optional cloud sync (Cloudflare KV, free tier) mirrors it under a random private code you can enter on other devices; merge is last-write-wins per night. Back up / restore via JSON in Experiments.

## Develop / deploy
Plain HTML/CSS/JS, no build step.

```sh
npm run dev      # http://localhost:8080
CLOUDFLARE_ACCOUNT_ID=... CLOUDFLARE_API_TOKEN=... python3 scripts/deploy.py
```
`scripts/deploy.py` bundles `public/` into a Pages advanced-mode `_worker.js` (static files + the `/api/sync/<code>` endpoint) and uploads it as one deployment to the `sleep-ab` Pages project. Sync needs a KV namespace bound to the project as `SYNC` (Pages project → Settings → Bindings). Bump `VERSION` in `public/sw.js` when deploying so installed apps pick up the update.
