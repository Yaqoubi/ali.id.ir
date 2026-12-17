# Minimal Neutral Design System (Single Unified Palette)

All outputs share **one minimal, distraction-free template per mode** (`story`, `player`, `dashboard`) built on a single neutral modern palette—never switch themes or invent decorative multi-color templates.

## Color Tokens (Zinc / Slate Monochrome)
- **Page Canvas (`--bg-page`):** `#FAFAFA`
- **Card Surface (`--bg-surface`):** `#FFFFFF` with `1px solid #E4E4E7` hairline borders
- **Subtle Panel (`--bg-subtle`):** `#F4F4F5`
- **Primary Text (`--text-primary`):** `#09090B`
- **Secondary Text (`--text-secondary`):** `#52525B`
- **Muted Text (`--text-muted`):** `#71717A`
- **Primary UI Accent (`--brand-primary`):** `#18181B`
- **Neutral Chart Palette (`--chart-1..6`):** `#18181B`, `#475569`, `#64748B`, `#94A3B8`, `#334155`, `#CBD5E1`
- **Restrained Semantic Signals (deltas & waterfall only):** Positive `#15803D`, Negative `#B91C1C`, Warning `#B45309`

## Visual Restraint Rules
- No decorative background gradients, glowing neon cards, theme pickers, or color swatches.
- Rely on crisp whitespace, `Vazirmatn` typography, subtle `1px` borders, and clean motion.
- Optional organization name / minimal monochrome SVG mark may appear in the header (`meta.branding.orgName` / `logoSvg`), without overriding the neutral palette.
