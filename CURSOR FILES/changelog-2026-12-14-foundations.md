# Changelog — 14 Dec 2026 · Foundations + client-first start

## Why
Start personal-site development with established tokens, site theme (four hours), and unslop craft — not a Savvia process clone.

## Changed
- Design tokens in `globals.css`: color roles, type scale (display ≤72px, body 18px), 4px spacing scale, motion easings/durations, container/gutter.
- Four-hour theme system (`midnight` default, `dawn`, `daylight`, `dusk`) via `data-hour` + `ThemeProvider`; control in quick-link header beside EN/ES; persisted in `localStorage`.
- Fonts: Syne (display) + Manrope (body) loaded correctly (was referencing unloaded families).
- Copy repositioned client-first: offer, hero CTAs (See SSC / Start a project), About, skills, contact, metadata/OG.
- About/CV remain in quick-link pills after scroll past hero actions.

## Unslop notes
- Max 2 typefaces; body 18px; tracking on display.
- Theme respects reduced motion (no theme transition).
- Dead approach: formal Savvia skeleton rounds deferred; preview-led build continues with locked foundations.
