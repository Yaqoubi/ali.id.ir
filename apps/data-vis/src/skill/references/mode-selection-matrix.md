# Adaptive Mode & Chart Selection Matrix

## 1. Visual Mode Decision Matrix

Select the template mode (`meta.mode`) based on the structure of the data you analyzed and the user's goal:

| Mode (`meta.mode`) | Starter Template | Best Input Profile | Core Employee Experience |
| :--- | :--- | :--- | :--- |
| **`story`** | `templates/story-template.html` | Narrative briefings, policy/audit summaries, or compact tables (`<= 12` rows) with 3–8 clear insights | Guided editorial scrollytelling cards + plain-language explanations + Auto-Play chapter toggle |
| **`player`** | `templates/player-template.html` | Chronological / time-series tables (`>= 4` periods), regional progressions, category rankings over time | Video-like 16:9 briefing stage with Play/Pause, timeline scrubber, speed control (`0.75x–2x`), and synchronized animations |
| **`dashboard`** | `templates/dashboard-template.html` | Multi-dimensional tabular datasets (`>= 14` rows with `>= 2` categorical or `>= 3` numeric columns) | Interactive filter dropdowns, search box, KPI strip with sparklines, responsive charts, and sortable table |

## 2. Chart Type Selection Rules

- **Time Series (Dates, Months, Quarters, Years):** Use `area` (for volumes/allocations) or `line` (for rates/multi-series targets vs actuals). Keep active lines `<= 4`.
- **Category Ranking (`> 5` items or long labels):** Always use `hbar` (horizontal bar) so Persian/English agency or program names read cleanly without overlap.
- **Category Comparison (`<= 6` short categories):** Use `bar` (vertical bar).
- **Part-to-Whole Shares (`<= 5` positive slices):** Use `donut`. If `> 5` categories exist, group smaller tail items into "سایر / Other" or switch to `hbar`.
- **Budget / Resource / Workforce Variance Bridge:** Use `waterfall` with `{ label, value, isTotal }` items (`+` allocations/additions, `-` deductions/costs, `isTotal: true` for start/end totals).
- **Service / Permit / Application Pipeline Stages:** Use `funnel`.
- **Rank Changes Across Multiple Periods (especially in `player` mode):** Use `bar-race` with `frames: [{ period, items: [{ label, value }] }]`.

## 3. Employee Comprehension Principles

1. **One Insight Per Scene:** Avoid cramming unrelated indicators onto one chart. Give each insight its own scene title and plain-language takeaway.
2. **Plain-Language First (`plainExplanation` + `takeaway`):** Translate statistical findings into direct operational meaning (e.g., *"در سه‌ماهه سوم، پیشرفت طرح‌های آبرسانی روستایی در استان خراسان رضوی و اصفهان بیشترین جهش را داشته است"*).
3. **Preserve Transparency Notes:** Record source documents, reporting boundaries, missing cells, or caveats in `#report-audit-data` so viewers can inspect them in the Data Provenance drawer.
