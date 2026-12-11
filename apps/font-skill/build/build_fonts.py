#!/usr/bin/env python3
"""
Build script for Persian Fonts Skill (Mikhak + Lalezar).
Converts official TTF sources to optimized WOFF2 webfonts, verifies Persian/Latin
glyph coverage, and generates absolute-URL CSS files (latest + v1).
"""

from pathlib import Path
import shutil
import subprocess
import sys
from fontTools.ttLib import TTFont

# Centralized deployment URL — change this single constant to re-target all CSS files.
BASE_URL = "https://ali.id.ir/apps/font-skill/"

ROOT = Path(__file__).resolve().parent.parent
FONTS_DIR = ROOT / "fonts"
CSS_DIR = ROOT / "css"
CSS_V1_DIR = CSS_DIR / "v1"
LICENSES_DIR = ROOT / "LICENSES"

# Default raw source location inside sandbox workspace (can be overridden via env/args)
DEFAULT_RAW = (
    ROOT.parent
    / "artifacts"
    / "file_generation"
    / "ttl=63d"
    / "intermediate"
    / "raw-fonts"
)

# Unicode ranges preserved during subsetting:
# - Basic Latin + Latin-1 punctuation/math (×, ÷, «, », °, ±, etc.)
# - General Punctuation & Directional controls (ZWNJ U+200C, ZWJ U+200D, dashes, ellipsis, quotes)
# - Arabic, Arabic Supplement, Arabic Extended-A, Presentation Forms A & B
# - Common educational/math symbols
SUBSET_UNICODES = ",".join([
    "U+0020-007E",
    "U+00A0-00BF",
    "U+00D7",
    "U+00F7",
    "U+2000-206F",
    "U+2190-2193",
    "U+2212",
    "U+2248",
    "U+2260",
    "U+2264-2265",
    "U+0600-06FF",
    "U+0750-077F",
    "U+08A0-08FF",
    "U+FB50-FDFF",
    "U+FE70-FEFF",
])

REQUIRED_GLYPHS = {
    "persian_letters": "ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهیآأإؤئة",
    "persian_digits": "۰۱۲۳۴۵۶۷۸۹",
    "diacritics": "\u064b\u064c\u064d\u064e\u064f\u0650\u0651\u0652\u0654",
    "persian_punct": "،؛؟«»ـ",
    "latin_letters": "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
    "latin_digits": "0123456789",
}


def subset_to_woff2(src_ttf: Path, dst_woff2: Path) -> None:
    cmd = [
        sys.executable,
        "-m",
        "fontTools.subset",
        str(src_ttf),
        f"--output-file={dst_woff2}",
        "--flavor=woff2",
        f"--unicodes={SUBSET_UNICODES}",
        "--layout-features=*",
        "--glyph-names",
        "--symbol-cmap",
        "--legacy-cmap",
        "--notdef-glyph",
        "--notdef-outline",
        "--recommended-glyphs",
        "--no-hinting",
        "--desubroutinize",
    ]
    subprocess.run(cmd, check=True)


def full_to_woff2(src_ttf: Path, dst_woff2: Path) -> None:
    font = TTFont(src_ttf)
    font.flavor = "woff2"
    font.save(dst_woff2)


def verify_font(woff2_path: Path, expect_zwnj: bool = True) -> dict:
    font = TTFont(woff2_path)
    cmap = font.getBestCmap()
    missing = {}
    for cat, chars in REQUIRED_GLYPHS.items():
        m = [f"U+{ord(c):04X}" for c in chars if ord(c) not in cmap]
        if m:
            missing[cat] = m
    has_zwnj = 0x200C in cmap
    return {
        "size_bytes": woff2_path.stat().st_size,
        "glyph_count": len(font.getGlyphOrder()),
        "has_zwnj": has_zwnj,
        "missing": missing,
    }


def write_css_files(base_url: str) -> None:
    base = base_url.rstrip("/") + "/"
    CSS_DIR.mkdir(parents=True, exist_ok=True)
    CSS_V1_DIR.mkdir(parents=True, exist_ok=True)

    mikhak_css = f"""/* Persian Fonts Skill — Mikhak (Body Font) | SIL OFL 1.1 */
@font-face {{
  font-family: "Mikhak";
  src: url("{base}fonts/Mikhak-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}}

@font-face {{
  font-family: "Mikhak";
  src: url("{base}fonts/Mikhak-Medium.woff2") format("woff2");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}}

@font-face {{
  font-family: "Mikhak";
  src: url("{base}fonts/Mikhak-Bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}}
"""

    lalezar_css = f"""/* Persian Fonts Skill — Lalezar (Display Heading Font) | SIL OFL 1.1 */
@font-face {{
  font-family: "Lalezar";
  src: url("{base}fonts/Lalezar-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}}
"""

    fonts_css = f"""/* ==========================================================================
   Persian Fonts Skill v1.0 — Educational Typography Bundle
   Headings: Lalezar | Body: Mikhak (400, 500, 700)
   Base URL: {base}
   Licenses: SIL Open Font License 1.1 (see {base}LICENSES/)
   ========================================================================== */

@font-face {{
  font-family: "Lalezar";
  src: url("{base}fonts/Lalezar-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}}

@font-face {{
  font-family: "Mikhak";
  src: url("{base}fonts/Mikhak-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}}

@font-face {{
  font-family: "Mikhak";
  src: url("{base}fonts/Mikhak-Medium.woff2") format("woff2");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}}

@font-face {{
  font-family: "Mikhak";
  src: url("{base}fonts/Mikhak-Bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}}

:root {{
  --font-heading: "Lalezar", "B Titr", "Geeza Pro", "Segoe UI", system-ui, sans-serif;
  --font-body: "Mikhak", "IRANSans", "Segoe UI", "Geeza Pro", system-ui, -apple-system, sans-serif;
  --fa-font-size-body: clamp(1.125rem, 1rem + 0.35vw, 1.25rem); /* 18px–20px */
  --fa-line-height-body: 1.9;
  --fa-line-height-heading: 1.35;
}}

/* Recommended Persian educational defaults */
html[lang^="fa"],
[dir="rtl"] {{
  direction: rtl;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}}

body {{
  font-family: var(--font-body);
  font-size: var(--fa-font-size-body);
  line-height: var(--fa-line-height-body);
  font-feature-settings: "kern" 1, "liga" 1;
}}

h1, h2, h3 {{
  font-family: var(--font-heading);
  font-weight: 400;
  line-height: var(--fa-line-height-heading);
  letter-spacing: 0;
}}

button, input, select, textarea {{
  font-family: var(--font-body);
}}

/* Utility classes */
.fa-heading {{
  font-family: var(--font-heading);
  font-weight: 400;
  line-height: var(--fa-line-height-heading);
  letter-spacing: 0;
}}

.fa-body {{
  font-family: var(--font-body);
  font-size: var(--fa-font-size-body);
  line-height: var(--fa-line-height-body);
  font-feature-settings: "kern" 1, "liga" 1;
}}
"""

    for target_dir in (CSS_DIR, CSS_V1_DIR):
        (target_dir / "mikhak.css").write_text(mikhak_css, encoding="utf-8")
        (target_dir / "lalezar.css").write_text(lalezar_css, encoding="utf-8")
        (target_dir / "fonts.css").write_text(fonts_css, encoding="utf-8")


def main() -> None:
    FONTS_DIR.mkdir(parents=True, exist_ok=True)
    LICENSES_DIR.mkdir(parents=True, exist_ok=True)

    mikhak_ttf_dir = DEFAULT_RAW / "mikhak" / "extracted" / "Mikhak-v3.4" / "ttf"
    lalezar_ttf = DEFAULT_RAW / "lalezar" / "Lalezar-Regular.ttf"

    jobs = [
        ("Mikhak-Regular", mikhak_ttf_dir / "Mikhak-Regular.ttf", True),
        ("Mikhak-Medium", mikhak_ttf_dir / "Mikhak-Medium.ttf", True),
        ("Mikhak-Bold", mikhak_ttf_dir / "Mikhak-Bold.ttf", True),
        ("Lalezar-Regular", lalezar_ttf, False),
    ]

    total_subset_bytes = 0
    total_full_bytes = 0
    tmp_dir = DEFAULT_RAW / "tmp_full_woff2"
    tmp_dir.mkdir(parents=True, exist_ok=True)

    print(f"Building fonts with BASE_URL = {BASE_URL}\n")
    for name, src_path, expect_zwnj in jobs:
        if not src_path.exists():
            raise FileNotFoundError(f"Missing source font: {src_path}")

        full_out = tmp_dir / f"{name}.full.woff2"
        sub_out = FONTS_DIR / f"{name}.woff2"

        full_to_woff2(src_path, full_out)
        subset_to_woff2(src_path, sub_out)

        full_sz = full_out.stat().st_size
        sub_sz = sub_out.stat().st_size
        total_full_bytes += full_sz
        total_subset_bytes += sub_sz

        info = verify_font(sub_out, expect_zwnj=expect_zwnj)
        saved_pct = (1 - sub_sz / full_sz) * 100
        print(
            f"  {name:16s} | full WOFF2: {full_sz/1024:6.1f} KB -> subset WOFF2: {sub_sz/1024:6.1f} KB "
            f"(-{saved_pct:4.1f}%) | glyphs: {info['glyph_count']} | ZWNJ: {info['has_zwnj']} | missing: {info['missing']}"
        )
        if info["missing"]:
            raise RuntimeError(f"Missing required glyphs in {name}: {info['missing']}")

    # Copy official licenses
    shutil.copy2(DEFAULT_RAW / "mikhak" / "OFL.txt", LICENSES_DIR / "Mikhak-OFL-1.1.txt")
    shutil.copy2(DEFAULT_RAW / "lalezar" / "OFL.txt", LICENSES_DIR / "Lalezar-OFL-1.1.txt")

    write_css_files(BASE_URL)

    css_bytes = sum(p.stat().st_size for p in CSS_DIR.glob("*.css"))
    print(f"\nTotal WOFF2 (full):   {total_full_bytes/1024:.1f} KB")
    print(f"Total WOFF2 (subset): {total_subset_bytes/1024:.1f} KB")
    print(f"Total CSS (top-level): {css_bytes/1024:.1f} KB")
    print("Build completed successfully.")


if __name__ == "__main__":
    main()
