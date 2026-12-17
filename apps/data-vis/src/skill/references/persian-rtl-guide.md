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
