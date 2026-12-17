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
