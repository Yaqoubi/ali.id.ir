# report-story-viz (v2.2.0) — HTML Presentation Templates & Visualization Guide

> You are using the **report-story-viz** visualization template guide.
> **Note:** Extract numbers, compute totals/shares, and interpret the user's document yourself before rendering. This Skill strictly provides minimal HTML templates, bundled runtime libraries (`Apache ECharts 6`, `ECharts-GL 2`, `GSAP 3`, `Vazirmatn`), and presentation design rules.

## Hosted Templates & Bundled Libraries (`https://ali.id.ir/apps/data-visualization`)
- **Complete Skill Package (ZIP for Claude.ai):** `https://ali.id.ir/apps/data-visualization/report-story-viz.zip`
- **Agent Discovery Manifest:** `https://ali.id.ir/apps/data-visualization/.well-known/agent-skills/index.json`
- **Starter Mode Templates:** `https://ali.id.ir/apps/data-visualization/.well-known/agent-skills/report-story-viz/templates/story-template.html`, `player-template.html`, `dashboard-template.html`
- **Vazirmatn Font CSS:** `https://ali.id.ir/apps/data-visualization/assets/fonts/vazirmatn.css?v=2.2.0` (CSP mirror: `https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-Variable-font-face.css`)
- **VizMotion Minimal CSS + JS Runtime:** `https://ali.id.ir/apps/data-visualization/assets/vizmotion-core.css?v=2.2.0` + `https://ali.id.ir/apps/data-visualization/assets/jalali-utils.js?v=2.2.0` + `https://ali.id.ir/apps/data-visualization/assets/vizmotion-core.js?v=2.2.0`
- **Apache ECharts 6:** `https://ali.id.ir/apps/data-visualization/assets/vendor/echarts.min.js?v=2.2.0` (CSP mirror: `https://cdn.jsdelivr.net/npm/echarts@6.1.0/dist/echarts.min.js`)
- **ECharts-GL 2 (3D WebGL):** `https://ali.id.ir/apps/data-visualization/assets/vendor/echarts-gl.min.js?v=2.2.0` (CSP mirror: `https://cdn.jsdelivr.net/npm/echarts-gl@2.1.0/dist/echarts-gl.min.js`)
- **GSAP 3 Motion:** `https://ali.id.ir/apps/data-visualization/assets/vendor/gsap.min.js?v=2.2.0` (CSP mirror: `https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js`)

---

## Pattern A — Sandboxed Preview Shell (Claude Artifacts / ChatGPT Canvas + Offline Fallback)
Use `cdn.jsdelivr.net` URLs inside interactive sandboxes (custom third-party domains are often blocked by CSP), paired with the inline zero-dependency fallback so blocked or offline views stay clean with zero console errors:

```html
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>گزارش تحلیلی</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-Variable-font-face.css">
  <style>
    :root{--bg:#fafafa;--sf:#fff;--sb:#f4f4f5;--ink:#09090b;--mt:#52525b;--bd:#e4e4e7;--pr:#18181b;font-family:Vazirmatn,Tahoma,sans-serif}
    body{margin:0;background:var(--bg);color:var(--ink);line-height:1.7}.viz-header{background:#fff;border-bottom:1px solid var(--bd);padding:12px 20px}.viz-header-inner,.viz-main{max-width:1160px;margin:auto;padding:16px 20px}.viz-header-inner{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:0}.viz-card{background:var(--sf);border:1px solid var(--bd);border-radius:12px;padding:18px;margin-bottom:14px}.kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:16px}.bar-row{display:grid;grid-template-columns:130px 1fr 70px;align-items:center;gap:8px;font-size:13px;margin:6px 0}.bar-trk{height:12px;background:var(--sb);border-radius:99px;overflow:hidden}.bar-fl{height:100%;background:var(--pr);border-radius:99px}.viz-btn{border:1px solid var(--bd);background:#fff;padding:6px 12px;border-radius:8px;cursor:pointer;font-family:inherit}
  </style>
</head>
<body>
  <header class="viz-header"><div class="viz-header-inner">
    <div><div id="viz-org-name" style="font-size:12px;color:var(--mt)"></div><h1 id="viz-report-title" style="margin:0;font-size:1.1rem"></h1></div>
    <nav class="viz-controls"><button type="button" class="viz-btn" id="btn-fullscreen">تمام‌صفحه</button> <button type="button" class="viz-btn" id="btn-print" onclick="window.print()">چاپ</button> <button type="button" class="viz-btn" id="btn-audit">شناسنامه داده</button></nav>
  </div></header>
  <main class="viz-main" id="viz-main"></main>
  <script id="viz-story-data" type="application/json">{ ...JSON matching chart-catalog.md... }</script>
  <script id="report-audit-data" type="application/json">{ "sources": [], "warnings": [], "notes": [] }</script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js" onerror="window.__vizOffline=1"></script>
  <script src="https://cdn.jsdelivr.net/npm/echarts@6.1.0/dist/echarts.min.js" onerror="window.__vizOffline=1"></script>
  <script src="https://ali.id.ir/apps/data-visualization/assets/jalali-utils.js?v=2.2.0" onerror="window.__vizOffline=1"></script>
  <script src="https://ali.id.ir/apps/data-visualization/assets/vizmotion-core.js?v=2.2.0" onerror="window.__vizOffline=1"></script>
  <script>
    document.addEventListener("DOMContentLoaded",function(){
      if(window.VizMotion)return;
      var s=JSON.parse(document.getElementById("viz-story-data").textContent||"{}"),m=s.meta||{},main=document.getElementById("viz-main");
      document.documentElement.lang=m.language||"fa";document.documentElement.dir=m.direction||(m.language==="en"?"ltr":"rtl");
      document.getElementById("viz-report-title").textContent=m.title||"Report";document.getElementById("viz-org-name").textContent=(m.branding&&m.branding.orgName)||"";
      var kg=document.createElement("div");kg.className="kpi-grid";(s.kpis||[]).forEach(function(k){var c=document.createElement("div");c.className="viz-card";c.innerHTML="<div style='font-size:12px;color:var(--mt)'></div><div style='font-size:1.4rem;font-weight:800'></div>";c.children[0].textContent=k.label;c.children[1].textContent=k.value+" "+(k.unit||"");kg.appendChild(c);});main.appendChild(kg);
      (s.scenes||[]).forEach(function(sc){var card=document.createElement("section");card.className="viz-card";var h=document.createElement("h3");h.textContent=sc.title;var p=document.createElement("p");p.textContent=sc.plainExplanation||sc.takeaway||"";card.appendChild(h);card.appendChild(p);main.appendChild(card);});
    });
  </script>
</body>
</html>
```

## Pattern B — Hosted Server Minimal Shell (Full VizMotion + 3D + Offline Fallback)
When generating a downloadable `.html` file pointing to your hosted server, link `https://ali.id.ir/apps/data-visualization/assets/fonts/vazirmatn.css?v=2.2.0`, `https://ali.id.ir/apps/data-visualization/assets/vizmotion-core.css?v=2.2.0`, `https://ali.id.ir/apps/data-visualization/assets/vendor/gsap.min.js?v=2.2.0`, `https://ali.id.ir/apps/data-visualization/assets/vendor/echarts.min.js?v=2.2.0`, optional `https://ali.id.ir/apps/data-visualization/assets/vendor/echarts-gl.min.js?v=2.2.0`, `https://ali.id.ir/apps/data-visualization/assets/jalali-utils.js?v=2.2.0`, and `https://ali.id.ir/apps/data-visualization/assets/vizmotion-core.js?v=2.2.0` inside `templates/*-template.html` or `assets/report-shell.html`, keeping the lightweight fallback block above.

---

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


---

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
  - VizMotion Runtime (or host inline lightweight fallback): `https://ali.id.ir/apps/data-visualization/assets/vizmotion-core.js?v=2.2.0`
- **Always include an inline safety fallback `<script>`** that checks `if (!window.VizMotion)` on `DOMContentLoaded` (e.g., if offline or CSP-blocked) and renders the clean KPI strip + simple SVG horizontal bars + provenance drawer inside `#viz-main` using minimal inline CSS (`#FAFAFA`/`#FFFFFF`/`#18181B`) so the page never stays blank and produces zero uncaught errors.

### Pattern B — Hosted Company Server / Downloadable HTML
When delivering an `.html` file linked directly to your hosted static server (`https://ali.id.ir/apps/data-visualization`):
- Reference `https://ali.id.ir/apps/data-visualization/assets/fonts/vazirmatn.css?v=2.2.0`, `https://ali.id.ir/apps/data-visualization/assets/vizmotion-core.css?v=2.2.0`, `https://ali.id.ir/apps/data-visualization/assets/vendor/gsap.min.js?v=2.2.0`, `https://ali.id.ir/apps/data-visualization/assets/vendor/echarts.min.js?v=2.2.0`, `https://ali.id.ir/apps/data-visualization/assets/vendor/echarts-gl.min.js?v=2.2.0`, `https://ali.id.ir/apps/data-visualization/assets/jalali-utils.js?v=2.2.0`, and `https://ali.id.ir/apps/data-visualization/assets/vizmotion-core.js?v=2.2.0`.
- Keep the inline safety fallback block so even if an employee downloads and opens the `.html` without internet access, a clean readable fallback report renders without console errors.

## 2. Responsibility Boundary & Transparency Notes
- **Data Extraction & Calculation:** You (the chatbot) extract tables/text, compute metrics, and interpret trends from the user's input using your own reasoning or built-in tools. This Skill strictly supplies the HTML layout, chart schemas, and visual motion design.
- **Provenance & Caveats:** Record source names, reporting periods, and any missing values or caveats inside `#report-audit-data` (the Data Provenance drawer) so readers have full context.

## 3. Required Template Contract
1. Use the single minimal neutral modern palette (`#FAFAFA` / `#FFFFFF` / `#18181B` Zinc/Slate) and one clean template matching the chosen mode (`story`, `player`, or `dashboard`) per `design-system.md`.
2. Match input language (`<html lang="fa" dir="rtl">` for Persian with `Vazirmatn`, `lang="en" dir="ltr"` for English).
3. Include the 3 minimal header controls: Fullscreen (`#btn-fullscreen`), Print/PDF (`#btn-print`), and **Data Provenance** (`#btn-audit` + `#report-audit-data`).
4. Choose rich, appropriate visualizations (`timeline-scatter`, `timeline-dual`, `bar-race`, `3d-bar`, `waterfall`, `funnel`, `radar`, `sankey`, `gauge`, etc.) matching `chart-catalog.md`.


---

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


---

# Motion Choreography & Animation Design Recipes

To prevent flat, static, or generic outputs, follow these design recipes when authoring the `#viz-story-data` JSON for any template:

1. **Choose Dynamic Over Static Whenever Time Exists:**
   - **1 metric over time:** Use `area` (subtle monochrome fill + peak/trough markers) or `timeline-dual` if paired with a second indicator.
   - **2 numeric metrics over time across entities:** Prefer `timeline-scatter` (Gapminder bubble timeline) so employees watch regions or departments move across both axes over time.
   - **2 metrics with different units over time (e.g., Capital Budget Allocation + Citizen Satisfaction `%`):** Use `timeline-dual` so bars and line animate synchronously step-by-step along a timeline scrubber.
   - **Category × Time × Metric (3 dimensions):** Pair a `bar-race` scene OR an interactive `3d-bar` scene (`autoRotate: true`) so employees explore all regions × months × metrics at once.

2. **Mix Chart Variety Across Scenes (Avoid 4 Identical Bar Charts):**
   - Scene 1: Big picture evolution (`area` or `timeline-dual`)
   - Scene 2: Part-to-whole composition (`donut`, `rose`, `treemap`, or `sankey`)
   - Scene 3: Variance / Process / Multi-KPI (`waterfall`, `funnel`, `radar`, or `gauge`)
   - Scene 4: Multi-dimensional comparison (`bar-race`, `timeline-scatter`, or `3d-bar` / `3d-scatter`)

3. **Respect Employee Attention & GSAP Motion Rhythm:**
   - Every scene MUST pair the visual with a clear 1-sentence `plainExplanation` and a crisp `takeaway` ("به زبان ساده").
   - Populate `frames`, `seriesData`, and `values` strictly with the numbers you extracted and prepared from the user's input — never invent intermediate interpolated data frames.


---

# VizMotion Chart & 3D/Timeline Catalog (17+ Interactive Types)

Every chart below renders natively via the bundled **Apache ECharts 6** + **ECharts-GL 2 (WebGL 3D)** + **GSAP 3** + **Vazirmatn** runtime inside `assets/`.

## A. Multi-Parameter Timeline Animations (Time Evolution)

### 1. `timeline-scatter` (Gapminder 2–3 Parameter Bubble Timeline)
Use when comparing **entities** (provinces, ministries, municipalities, departments) across **2–3 quantitative metrics** (`x`, `y`, optional bubble `size`) evolving over **time periods**.
```json
{
  "type": "timeline-scatter",
  "xLabel": "اعتبار هزینه‌شده",
  "xUnit": "میلیارد تومان",
  "yLabel": "شاخص پوشش",
  "yUnit": "%",
  "sizeLabel": "جمعیت بهره‌مند",
  "sizeUnit": "هزار نفر",
  "seriesData": [
    {
      "period": "فروردین ۱۴۰۴",
      "points": [
        { "name": "تهران", "x": 1020, "y": 82.2, "size": 1640, "category": "تهران" },
        { "name": "خراسان رضوی", "x": 875, "y": 76.2, "size": 1150, "category": "خراسان رضوی" }
      ]
    }
  ]
}
```

### 2. `timeline-dual` (Synchronized 2-Parameter Dual-Axis Timeline)
Use when animating **two distinct metrics with different units** (e.g., E-Government Cases + Citizen Satisfaction `%`, or Capital Budget + Beneficiaries) unfolding synchronously along a timeline scrubber.
```json
{
  "type": "timeline-dual",
  "periods": ["بهار ۱۴۰۴", "تابستان ۱۴۰۴", "پاییز ۱۴۰۴", "زمستان ۱۴۰۴"],
  "barMetric": { "name": "پرونده الکترونیک", "unit": "پرونده", "values": [6200, 7800, 9400, 11400] },
  "lineMetric": { "name": "رضایت شهروندان", "unit": "%", "values": [74, 80, 86, 91.5] }
}
```

### 3. `bar-race` (Animated Ranking Timeline)
Use when rankings among categories shift across periods.
```json
{
  "type": "bar-race",
  "unit": "میلیارد تومان",
  "frames": [
    { "period": "فروردین ۱۴۰۴", "items": [{ "label": "تهران", "value": 1020 }, { "label": "خراسان رضوی", "value": 875 }] }
  ]
}
```

---

## B. WebGL 3D Interactive Charts (`ECharts-GL`)

*(Load `assets/vendor/echarts-gl.min.js` after `echarts.min.js` whenever using any `3d-*` chart type.)*

### 4. `3d-bar` (3D Matrix Columns — Time × Category × Value)
Use when comparing a quantitative metric across **two categorical/time axes simultaneously** (e.g. Month × Province × Budget Allocation).
```json
{
  "type": "3d-bar",
  "xLabel": "ماه",
  "yLabel": "استان",
  "zLabel": "اعتبار",
  "unit": "میلیارد تومان",
  "autoRotate": true,
  "xLabels": ["فروردین", "اردیبهشت", "خرداد", "تیر"],
  "yLabels": ["تهران", "اصفهان", "فارس", "خراسان رضوی"],
  "values": [[0, 0, 1020], [1, 0, 1115], [0, 3, 875]]
}
```

### 5. `3d-scatter` (3D Spatial Bubble Plot — 3–4 Parameters)
Use when exploring clusters or trade-offs across **3 numeric axes** (`x`, `y`, `z`, optional `size`).
```json
{
  "type": "3d-scatter",
  "xLabel": "اعتبار تخصیصی",
  "yLabel": "جمعیت بهره‌مند",
  "zLabel": "رضایت شهروندان (%)",
  "autoRotate": false,
  "points": [
    { "name": "بهداشت و درمان", "x": 1825, "y": 2700, "z": 88.5, "size": 26, "category": "سلامت" }
  ]
}
```

### 6. `3d-surface` (3D Continuous Sensitivity Surface)
Use for two-variable grid models (`matrix: [[z...], ...]` or `points: [[x, y, z], ...]`).

---

## C. Standard & Advanced 2D Animated Charts

- **`area` / `line`**: `{ "type": "area", "unit": "...", "labels": [...], "values": [...] }` (or `"series": [{ "name": "...", "values": [...] }]`)
- **`bar` / `stacked-bar`**: `{ "type": "bar", "unit": "...", "labels": [...], "series": [{ "name": "...", "values": [...] }] }`
- **`hbar`**: `{ "type": "hbar", "unit": "...", "items": [{ "label": "...", "value": 91.2, "highlight": true }] }`
- **`donut` / `rose`** (Nightingale Rose): `{ "type": "donut", "unit": "...", "items": [{ "label": "...", "value": 2500 }] }`
- **`waterfall`** (Budget / Variance Bridge): `{ "type": "waterfall", "unit": "...", "items": [{ "label": "اعتبار پایه", "value": 4400, "isTotal": true }, { "label": "زیرساخت دیجیتال", "value": 1950 }, { "label": "نگهداری شبکه", "value": -780 }] }`
- **`funnel`**: `{ "type": "funnel", "unit": "...", "items": [{ "label": "ثبت درخواست", "value": 62000 }, { "label": "صدور مجوز", "value": 4600 }] }`
- **`radar`**: `{ "type": "radar", "indicators": [{ "name": "دولت الکترونیک", "max": 100 }], "series": [{ "name": "استان الف", "values": [88] }] }`
- **`gauge`**: `{ "type": "gauge", "label": "تحقق برنامه", "value": 91.5, "max": 100, "unit": "%" }`
- **`sankey`**: `{ "type": "sankey", "unit": "...", "nodes": [{ "name": "بودجه عمومی" }, { "name": "سلامت" }], "links": [{ "source": "بودجه عمومی", "target": "سلامت", "value": 4200 }] }`
- **`treemap` / `sunburst`**: `{ "type": "treemap", "unit": "...", "data": [{ "name": "خراسان رضوی", "value": 4845, "children": [...] }] }`
- **`heatmap`**: `{ "type": "heatmap", "unit": "...", "xLabels": [...], "yLabels": [...], "values": [[xIdx, yIdx, val]] }`


---

# Persian (RTL) & Bilingual Localization Guide

When the source report is Persian (`language: "fa"`):

1. **HTML Root & Logical CSS:**
   - Always set `<html lang="fa" dir="rtl">` in Persian reports and `<html lang="en" dir="ltr">` in English reports.
   - Use CSS logical properties (`margin-inline`, `padding-inline`, `border-inline-start`, `text-align: start`) instead of physical `left`/`right`.

2. **Bidirectional Isolation (`<bdi>`):**
   - Wrap Latin acronyms, product SKUs, English terms, or raw Latin numbers inside Persian prose with `<bdi>...</bdi>` (e.g., `نرخ <bdi>SLA</bdi> معادل ۹۴٪ است`).
   - In JSON-driven templates (`VizMotion`), numeric cells and KPI numbers automatically use `.ltr-num` (`direction: ltr; unicode-bidi: isolate; font-variant-numeric: tabular-nums;`).

3. **Persian Orthography & Digits:**
   - Normalize Arabic characters (`ي` → `ی`, `ك` → `ک`) across all titles, scene headings, and chart labels.
   - Use proper Zero-Width Non-Joiner (نیم‌فاصله `‌`) in compound words (`می‌شود`, `گزارش‌ها`, `ماهانه`).
   - Standardize currency units clearly (`تومان`, `میلیون تومان`, `میلیارد ریال`, or `%`). Never mix Toman and Rial silently without labeling!

4. **Jalali (Shamsi) Calendar & Ordering:**
   - Preserve Jalali dates (`۱۴۰۴/۰۶/۳۱`) and Persian month order (`فروردین` through `اسفند`).
   - `VizLocale.formatDateLabel` automatically converts ISO Gregorian dates (`YYYY-MM-DD`) to Jalali strings when `language === "fa"` and keeps chronological sorting intact via `VizLocale.temporalRank`.
   - Keep `Vazirmatn` first in `--font-sans` with local system fallbacks (`IRANSansX`, `Tahoma`, `Segoe UI`, `sans-serif`) so offline rendering stays clean and readable.

