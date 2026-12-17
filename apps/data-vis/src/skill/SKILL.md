---
name: report-story-viz
description: >-
  Visualization & presentation template skill for turning agent-prepared quantitative findings into
  minimal, neutral-modern animated HTML5 reports (Story, Timeline Motion Player, or Interactive
  Dashboard) designed for non-technical employees. Bundled with Apache ECharts 6, ECharts-GL 2
  (WebGL 3D), GSAP 3, Vazirmatn Persian font, Jalali utilities, and ready HTML templates.
  Data reading, calculation, and interpretation are performed by the host agent/chatbot; this skill
  strictly teaches visual design, chart selection, motion choreography, and HTML template assembly.
license: MIT
compatibility: >-
  Pure visual presentation templates and static assets (HTML/CSS/JS/WOFF2) for both local coding
  agents and web chatbots. Requires zero calculation or extraction scripts.
metadata:
  version: "2.2.0"
  category: data-visualization
---

# Report Story Viz — Presentation & HTML Visualization Templates

This Skill provides **presentation templates, chart schemas, motion rules, and bundled JS/CSS/font prerequisites** to help AI agents and chatbots present quantitative reports clearly for employees.

> **Strict Separation of Responsibilities:**
> **You (the host AI agent or chatbot)** perform all file reading, extraction, arithmetic, aggregations, percentages, and insight interpretation from the user's input using your own native capabilities.
> **This Skill never performs calculations or document parsing** — it strictly provides the minimal HTML templates, bundled rendering libraries (`ECharts`, `ECharts-GL`, `GSAP`, `Vazirmatn`), and visual communication rules for displaying your prepared results.

---

## Bundled Templates & Visual Prerequisites
Everything required for rendering lives directly inside `templates/` and `assets/`:

- **Concise Starter Templates (`templates/`):**
  - `templates/story-template.html` — Minimal editorial storytelling starter (chapters + plain-language takeaways)
  - `templates/player-template.html` — 16:9 timeline motion briefing stage (Play/Pause, speed, Gapminder/race/3D timelines)
  - `templates/dashboard-template.html` — Interactive filterable dashboard starter (dynamic KPIs, `sum`/`avg` grouping, table)
- **Minimal HTML Shell:** `assets/report-shell.html`
- **Charts & Timelines:** `assets/vendor/echarts.min.js` (Apache ECharts 6.1.0 — Area, Line, Bar, Stacked Bar, HBar, Donut, Rose, Waterfall, Funnel, Radar, Gauge, Sankey, Treemap, Sunburst, Heatmap, Bar Race, `timeline-scatter`, `timeline-dual`)
- **WebGL 3D Charts:** `assets/vendor/echarts-gl.min.js` (ECharts-GL 2.1.0 — `3d-bar`, `3d-scatter`, `3d-surface`)
- **Motion Choreography:** `assets/vendor/gsap.min.js` (GSAP 3.15.1 staggered entrances & stage transitions)
- **Persian Typography:** `assets/fonts/Vazirmatn-Variable.woff2` (`100–900` weights) + `assets/fonts/vazirmatn.css`
- **Runtime & Locale:** `assets/vizmotion-core.css`, `assets/vizmotion-core.js`, `assets/jalali-utils.js`

---

## Visual Authoring Workflow

### Step 1 — Prepare Your Data & Insights (Host Agent Responsibility)
Extract tables/metrics from the user's document (Excel, CSV, Word, PDF, or pasted text), compute all sums, means, percentage shares, and trends yourself, and note any missing cells or caveats.

### Step 2 — Choose Mode, Charts & Motion Design
- [design-system.md](./references/design-system.md) — **One minimal neutral modern palette** (`#FAFAFA` / `#FFFFFF` / `#18181B` Zinc/Slate) across one template per mode (`story`, `player`, `dashboard`). Never add extra themes or decorative colors.
- [mode-selection-matrix.md](./references/mode-selection-matrix.md) — Choose `story`, `player`, or `dashboard`.
- [chart-catalog.md](./references/chart-catalog.md) — Exact JSON schemas for `#viz-story-data` covering all 17+ 2D, Timeline, and 3D WebGL charts.
- [animation-recipes.md](./references/animation-recipes.md) — Rules for `timeline-scatter`, `timeline-dual`, `bar-race`, `3d-bar`, and employee takeaways.
- [persian-rtl-guide.md](./references/persian-rtl-guide.md) — RTL layout, Jalali dates, `<bdi>` isolation, and Persian typography.

### Step 3 — Populate a Template & Deliver HTML
Start from `templates/story-template.html`, `player-template.html`, or `dashboard-template.html` (or `assets/report-shell.html`), replace `__TITLE__` / `#viz-story-data` / `#report-audit-data`, and match `lang`/`dir`:
- Persian (`fa`): `<html lang="fa" dir="rtl">`
- English (`en`): `<html lang="en" dir="ltr">`

#### Compact English (LTR) `#viz-story-data` Example
```json
{
  "meta": {
    "title": "Public Transit Electrification & Ridership Review",
    "subtitle": "FY2026 Municipal Operations Briefing",
    "language": "en",
    "direction": "ltr",
    "mode": "story",
    "periodLabel": "FY2026",
    "branding": { "orgName": "Department of Transportation" }
  },
  "kpis": [
    { "label": "Annual Ridership", "value": 4820000, "unit": "trips", "deltaPct": 14.6, "deltaLabel": "vs FY2025" },
    { "label": "On-Time Reliability", "value": 94.2, "unit": "%", "deltaPct": 3.1, "deltaLabel": "Q1 -> Q4" }
  ],
  "scenes": [
    {
      "badge": "Chapter 1 • Service Reliability",
      "title": "Quarterly On-Time Fleet Performance",
      "plainExplanation": "Electric bus priority lanes raised peak-hour reliability steadily across all four quarters.",
      "takeaway": "On-time performance closed Q4 at 94.2%, exceeding the 92% target.",
      "chart": { "type": "area", "unit": "%", "labels": ["Q1", "Q2", "Q3", "Q4"], "values": [91.1, 92.4, 93.5, 94.2] }
    }
  ],
  "audit": { "sources": [{ "title": "Transit Telemetry Annual Summary", "detail": "FY2026" }], "warnings": [], "notes": [] }
}
```

#### Zero-Token Offline Single-File Asset Assembly (Local Agents)
Never read `assets/vendor/*.js` (~1.8 MB) or `.woff2` into LLM context tokens just to copy them into an HTML file. Copy the starter template, author only your `#viz-story-data` JSON, and run a tiny file-substitution snippet in your shell strictly to inline static assets onto disk (zero computation):
```python
from pathlib import Path
import base64, re
a = Path("assets")  # path to this skill's assets/
doc = Path("report.html").read_text(encoding="utf-8")
b64 = base64.b64encode((a / "fonts/Vazirmatn-Variable.woff2").read_bytes()).decode("ascii")
css = f'@font-face{{font-family:"Vazirmatn";src:url("data:font/woff2;base64,{b64}") format("woff2");font-weight:100 900;font-display:swap;}}\n' + (a / "vizmotion-core.css").read_text(encoding="utf-8")
doc = re.sub(r'<link[^>]+(?:vazirmatn|vizmotion-core)\.css[^>]*>', "", doc)
doc = doc.replace("</head>", f"<style>\n{css}\n</style>\n</head>", 1)
for js in ["vendor/gsap.min.js", "vendor/echarts.min.js", "vendor/echarts-gl.min.js", "jalali-utils.js", "vizmotion-core.js"]:
    code = (a / js).read_text(encoding="utf-8").replace("</script", r"<\/script")
    doc = re.sub(rf'<script[^>]+src=["\'][^"\']*{re.escape(js)}[^"\']*["\'][^>]*>\s*</script>', lambda _: f"<script>\n{code}\n</script>", doc)
Path("report_offline.html").write_text(doc, encoding="utf-8")
```

### Pre-Delivery JSON Schema Checklist
Before outputting any HTML report, verify all 7 rules:
1. Numeric fields (`kpi.value`, `deltaPct`, `chart.values`, `items[].value`, `points[].x/y/z`) are **plain JSON numbers** (never formatted strings like `"91.5%"` or `"4,200"`).
2. On `3d-bar` and `heatmap`, every `[xIdx, yIdx, val]` uses valid 0-based indices within `0..xLabels.length-1` and `0..yLabels.length-1`.
3. On `waterfall`, mark both the opening baseline bar and the closing total bar with `"isTotal": true`.
4. In `dashboard`, every `filter.column`, `chart.groupBy`, `chart.valueCol`, and `kpi.sourceCol` matches an exact key present inside `dashboard.records[]`.
5. On percentage/rate columns in `dashboard`, set `"agg": "avg"` (instead of summing percentages) on both charts and KPIs.
6. Set valid `meta.mode` (`"story"`, `"player"`, or `"dashboard"`) and match `language`/`direction` (`"fa"`+`"rtl"`, or `"en"`+`"ltr"`).
7. Populate `#report-audit-data` (and/or `spec.audit`) with source document names and any data caveats observed.

---

## Pure Web Chatbot Environments (No Local Filesystem Access)
Follow [web-chatbot-protocol.md](./references/web-chatbot-protocol.md) and [chart-catalog.md](./references/chart-catalog.md) for sandbox CSP safety and offline degradation.
