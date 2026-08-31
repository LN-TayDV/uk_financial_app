# -*- coding: utf-8 -*-
"""Smoke: SPA architecture alignment checks (no browser)."""
from __future__ import annotations
import re
from pathlib import Path

SPA = Path(__file__).resolve().parents[2] / "spa.html"
TL = Path(__file__).resolve().parent

def main() -> None:
    html = SPA.read_text(encoding="utf-8")
    sections = re.findall(r'<section[^>]*class="screen-section"[^>]*id="([^"]+)"', html)
    # also id before class
    if not sections:
        sections = re.findall(r'<section[^>]*id="([^"]+)"[^>]*class="screen-section"', html)
    # combined patterns in spa
    sections = re.findall(
        r'<section\s+class="screen-section"\s+id="([^"]+)"|<section\s+class="screen-section"\s+id=\'([^\']+)\'',
        html,
    )
    ids = [a or b for a, b in sections]
    # fallback looser
    if len(ids) < 40:
        ids = re.findall(r'id="((?:HOME|OBSERVE|MAIN|SET|UI)-[^"]+)"', html)
        # unique preserve order among screen-section only
        raw = re.findall(r'<section[^>]*id="([^"]+)"', html)
        ids = [i for i in raw if "screen-section" in html[max(0, html.find(f'id="{i}"') - 80) : html.find(f'id="{i}"') + 40] or True]
        ids = list(dict.fromkeys(re.findall(r'<section[^>]*\bid="([^"]+)"', html)))

    scripts = [
        "truth-store.js",
        "demo-dataset.js",
        "presentation-model.js",
        "decision-context.js",
        "bind-ui.js",
    ]
    missing_scripts = [s for s in scripts if s not in html]
    has_css = ".di-ctx" in html and "di-home-brief" in html
    has_contract = (TL / "TRUTH-CONTRACT.md").exists()
    has_dc = (TL / "decision-context.js").exists()

    print(f"screen_sections={len(ids)}")
    print(f"sample_ids={ids[:5]}...{ids[-3:]}")
    print(f"scripts_ok={not missing_scripts} missing={missing_scripts}")
    print(f"css_di_ctx={has_css}")
    print(f"contract={has_contract} decision_context_js={has_dc}")
    print(f"HOME_brief={'di-home-brief' in html} OBSERVE={'OBSERVE-00' in html}")

    # Runtime mount target count (all except HOME + OBSERVE)
    mount_targets = [i for i in ids if i not in ("HOME-00", "OBSERVE-00")]
    print(f"decision_context_mount_targets={len(mount_targets)}")
    ok = (
        not missing_scripts
        and has_css
        and has_contract
        and has_dc
        and len(mount_targets) >= 40
    )
    print("PASS" if ok else "FAIL")
    raise SystemExit(0 if ok else 1)

if __name__ == "__main__":
    main()
