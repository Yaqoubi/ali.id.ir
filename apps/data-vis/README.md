# Report Story Viz (`report-story-viz`)

A pure presentation & HTML visualization template Skill for AI agents and web chatbots. **The host agent/chatbot performs all data extraction, arithmetic, and interpretation**, while this Skill provides the minimal HTML templates, bundled runtime libraries (`Apache ECharts 6`, `ECharts-GL 2`, `GSAP 3`, `Vazirmatn`), chart schemas, and visual motion choreography rules.

## Key Capabilities
- **Presentation Only (Zero Extraction or Math in the Skill):** No extraction or calculation scripts inside `src/skill/`. Ships ready starter templates (`src/skill/templates/{story,player,dashboard}-template.html`), minimal HTML shell (`assets/report-shell.html`), design guides (`references/*.md`), and bundled runtime prerequisites (`assets/`).
- **One Minimal Neutral Design System:** Single Zinc/Slate monochrome palette (`#FAFAFA` / `#FFFFFF` / `#18181B`) across one streamlined template per output mode (`story`, `player`, `dashboard`).
- **All Prerequisites Bundled Inside the Skill:** Includes minified Apache ECharts 6, ECharts-GL 2 (WebGL 3D), GSAP 3, and `Vazirmatn` WOFF2 font directly inside `src/skill/assets/`.
- **17+ Animated 2D, Timeline & 3D Chart Types:** `timeline-scatter` (2-parameter Gapminder), `timeline-dual`, `bar-race`, `3d-bar`, `3d-scatter`, `3d-surface`, `area`, `line`, `bar`, `stacked-bar`, `hbar`, `donut`, `rose`, `waterfall`, `funnel`, `radar`, `gauge`, `sankey`, `treemap`, `sunburst`, and `heatmap`.
- **Dual-Channel Distribution & Public-Sector Samples:**
  - **Standard Agent Skills** (`/.well-known/agent-skills/index.json` + `report-story-viz.zip`) for Antigravity, Claude Code, Cursor, Codex, and Claude.ai Skills Upload.
  - **Single-URL Web Chatbot Bundle** (`/skill.txt` / `/web-skill.md`) plus the **Portal** (`index.html`) featuring public/government-sector sample outputs (`demo-story.html`, `demo-player.html`, `demo-dashboard.html`) and an interactive playground for all chart types.
- **Data Provenance & Transparency Drawer:** Slide-over drawer inside every template for displaying agent-authored source references, data-quality caveats, and methodology notes.

---

## Build & Deploy to Your Static HTTPS Server

1. **Build `dist/` (and sync `src/skill/templates/`) with your domain:**
   ```bash
   python tools/build_dist.py --base-url https://viz.yourdomain.com
   ```

2. **Upload the contents of `dist/`** to your static HTTPS web server (Nginx, Apache, Cloudflare Pages, or shared hosting). Templates are generated at `dist/_headers` and `dist/nginx-site.conf.example`.

3. **Verify Live Endpoints:**
   - Portal & Government Samples: `https://viz.yourdomain.com/`
   - Web Chatbot Link: `https://viz.yourdomain.com/skill.txt`
   - Claude.ai ZIP Package: `https://viz.yourdomain.com/report-story-viz.zip`
   - Agent Discovery Manifest: `https://viz.yourdomain.com/.well-known/agent-skills/index.json`

---

## Running Internal Repository Tests

```bash
python -m unittest discover -s tests -v
```
