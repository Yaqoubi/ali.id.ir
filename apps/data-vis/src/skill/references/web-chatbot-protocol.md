# Web Chatbot Protocol (No Local Filesystem Access)

When operating inside a web chat interface (ChatGPT, Gemini, Claude.ai) without direct access to local `assets/` files:

## 1. Choose the Right Asset Pattern (Sandbox Preview vs. Self-Hosted Download)

### Pattern A — Sandboxed Preview Safe (`Claude Artifacts` / `ChatGPT Canvas` / Offline-Resilient)
Sandboxed chat previews enforce strict CSP rules that often block custom third-party domains (`YOUR_SERVER`) and cannot access local files.
When outputting directly into an interactive Artifact/Canvas preview:
- Load `Vazirmatn`, `GSAP`, `ECharts`, and optional `ECharts-GL` from CSP-whitelisted **`cdn.jsdelivr.net`**:
  - Font: `https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-Variable-font-face.css`
  - GSAP: `https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js`
  - ECharts: `https://cdn.jsdelivr.net/npm/echarts@6.1.0/dist/echarts.min.js`
  - ECharts-GL (only when using `3d-*` charts): `https://cdn.jsdelivr.net/npm/echarts-gl@2.1.0/dist/echarts-gl.min.js`
  - VizMotion Runtime (or host inline lightweight fallback): `https://YOUR_SERVER/assets/vizmotion-core.js?v=2.2.0`
- **Always include an inline safety fallback `<script>`** that checks `if (!window.VizMotion)` on `DOMContentLoaded` (e.g., if offline or CSP-blocked) and renders the clean KPI strip + simple SVG horizontal bars + provenance drawer inside `#viz-main` using minimal inline CSS (`#FAFAFA`/`#FFFFFF`/`#18181B`) so the page never stays blank and produces zero uncaught errors.

### Pattern B — Hosted Company Server / Downloadable HTML
When delivering an `.html` file linked directly to your hosted static server (`https://YOUR_SERVER`):
- Reference `https://YOUR_SERVER/assets/fonts/vazirmatn.css?v=2.2.0`, `https://YOUR_SERVER/assets/vizmotion-core.css?v=2.2.0`, `https://YOUR_SERVER/assets/vendor/gsap.min.js?v=2.2.0`, `https://YOUR_SERVER/assets/vendor/echarts.min.js?v=2.2.0`, `https://YOUR_SERVER/assets/vendor/echarts-gl.min.js?v=2.2.0`, `https://YOUR_SERVER/assets/jalali-utils.js?v=2.2.0`, and `https://YOUR_SERVER/assets/vizmotion-core.js?v=2.2.0`.
- Keep the inline safety fallback block so even if an employee downloads and opens the `.html` without internet access, a clean readable fallback report renders without console errors.

## 2. Responsibility Boundary & Transparency Notes
- **Data Extraction & Calculation:** You (the chatbot) extract tables/text, compute metrics, and interpret trends from the user's input using your own reasoning or built-in tools. This Skill strictly supplies the HTML layout, chart schemas, and visual motion design.
- **Provenance & Caveats:** Record source names, reporting periods, and any missing values or caveats inside `#report-audit-data` (the Data Provenance drawer) so readers have full context.

## 3. Required Template Contract
1. Use the single minimal neutral modern palette (`#FAFAFA` / `#FFFFFF` / `#18181B` Zinc/Slate) and one clean template matching the chosen mode (`story`, `player`, or `dashboard`) per `design-system.md`.
2. Match input language (`<html lang="fa" dir="rtl">` for Persian with `Vazirmatn`, `lang="en" dir="ltr"` for English).
3. Include the 3 minimal header controls: Fullscreen (`#btn-fullscreen`), Print/PDF (`#btn-print`), and **Data Provenance** (`#btn-audit` + `#report-audit-data`).
4. Choose rich, appropriate visualizations (`timeline-scatter`, `timeline-dual`, `bar-race`, `3d-bar`, `waterfall`, `funnel`, `radar`, `sankey`, `gauge`, etc.) matching `chart-catalog.md`.
