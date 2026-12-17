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
