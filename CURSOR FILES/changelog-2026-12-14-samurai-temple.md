# Changelog — Way of the Samurai hero

**Date:** 14 December 2026

## What changed

- Replaced SSC “Proof plane” hero with Daniel-first temple world (base plate + hour grades + falling leaves).
- Sitewide typography: Inter only (removed Syne / Manrope).
- Hour palettes retuned to Dawn vermilion / Daylight lacquer / Dusk ember / Midnight teal, with temple tokens (`--temple-sky`, `--temple-warm`, `--leaf`, filters, scrims).
- Shell: Savvia-inspired side rails, DA wordmark, morphing quicklink icons (Work / About / Path / Contact).
- Hero copy: “Discipline in the build…” / bilingual CTAs “See the work” + “Start a project”.
- SSC remains in Work only.

## Assets

- `public/hero/temple-base.jpg`
- `public/hero/leaf-01.svg` … `leaf-03.svg`

## Motion

- Leaf fall paused under `prefers-reduced-motion`.
- Soft intro on temple + copy; click/key skips intro.

## Files

- `CURSOR FILES/Daniel-Acuna-Portfolio-Brief.md`
- `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`
- `src/components/Hero.tsx`, `Header.tsx`, `NavIcon.tsx`
- `src/lib/content.ts`
