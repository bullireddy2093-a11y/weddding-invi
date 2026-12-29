# Royal Indian Wedding Invitation (`it-wedding-project`)

Built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS v4** in 5 structured phases.  
**Firebase is intentionally not installed or configured.**

## Phase 1 (Completed)
- **Theme & Colors** (`src/app/globals.css`, `src/lib/design-tokens.ts`):
  - Royal Ivory Silk `#FAF6EE`
  - Kanjeevaram Maroon `#58111A`
  - Temple Gold `#C89B3C`
  - Marigold Glow `#F3C65F`
  - Charcoal Ink `#231815`
- **Google Fonts** (`src/app/layout.tsx`):
  - `Cormorant Garamond` (headings)
  - `Plus Jakarta Sans` (details)
  - `Great Vibes` (couple initials & monogram)
- **Reusable SVG Ornaments** (`src/components/ornaments/`):
  - `CornerFiligree.tsx` — Corner filigree mandala borders (all 4 corners)
  - `LotusDivider.tsx` — Horizontal lotus dividers (`default`, `maroon`, `gold`)
  - `ToranGarland.tsx` — Hanging marigold & jasmine toran garland with gentle sway
  - `JharokhaFrame.tsx` — Arched Mughal / temple jharokha card frame (`ivory`, `maroon`)
- **Preview Page** (`src/app/page.tsx` → `src/components/preview/PhaseOneShowcase.tsx`):
  - Interactive frame switcher, marigold confetti test button, color swatches, typography specimens, SVG library preview, and 5-phase roadmap.

## Commands
```bash
npm run dev
npm run build
npm run lint
```
