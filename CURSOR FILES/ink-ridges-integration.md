# ink-ridges integration

## Stack check
- TypeScript: yes (`tsconfig.json`)
- Tailwind CSS v4: yes (`@import "tailwindcss"` in `src/app/globals.css`)
- React 19 / Next.js App Router: yes
- shadcn CLI: not initialized (no `components.json`)

## Why `src/components/ui`
shadcn and 21st.dev expect UI primitives at `@/components/ui/*`. This project uses a `src/` root, so the path is `src/components/ui/` (import `@/components/ui/ink-ridges`). Keeping that folder lets future CLI adds land in the same place without path rewrites.

## Optional full shadcn init (not required for ink-ridges)
```bash
npx shadcn@latest init
```
Accept the detected Tailwind v4 + `src/` defaults. ink-ridges itself needs no shadcn primitives — only React 19 and a few Tailwind utilities (`relative`, `absolute`, `inset-0`, `h-full`, `w-full`, `bg-background`, `text-foreground`).

## Hero usage
`src/components/Hero.tsx` wraps existing hero copy in `<InkRidges>`. Paper/ink follow `--background` / `--foreground`. On this dark site, `moon="auto"` paints a pale moon.
