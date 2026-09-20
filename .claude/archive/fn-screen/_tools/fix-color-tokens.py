# -*- coding: utf-8 -*-
"""Replace hardcoded hex in src/FIN* section.html + screen.css with CSS tokens."""
from __future__ import annotations

import json
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")

# role-based map (longest / most specific first)
HEX_MAP = [
    (r"#ffffff", "var(--panel)"),
    (r"#fff\b", "var(--panel)"),
    (r"#f7f8fa", "var(--panel-2)"),
    (r"#f5f6f8", "var(--bg)"),
    (r"#f4f6fb", "var(--panel-2)"),
    (r"#f3faf7", "var(--brand-soft-2)"),
    (r"#eef7f3", "var(--brand-soft)"),
    (r"#e8f5f0", "var(--brand-soft)"),
    (r"#e5f3ee", "var(--brand-soft)"),
    (r"#f0faf5", "var(--brand-soft-2)"),
    (r"#fff4e5", "var(--warn-soft)"),
    (r"#fffaeb", "var(--warn-soft)"),
    (r"#fffbeb", "var(--warn-soft)"),
    (r"#fef3e2", "var(--warn-soft)"),
    (r"#fef0c7", "var(--warn-soft)"),
    (r"#fef3f2", "var(--danger-soft)"),
    (r"#fde68a", "var(--warn)"),
    (r"#f79009", "var(--warn)"),
    (r"#c45a11", "var(--warn)"),
    (r"#9a3b06", "var(--warn)"),
    (r"#b42318", "var(--danger)"),
    (r"#9f1c14", "var(--danger)"),
    (r"#02663c", "var(--ok)"),
    (r"#027a48", "var(--ok)"),
    (r"#0a5c45", "var(--brand)"),
    (r"#0d7a5a", "var(--brand-2)"),
    (r"#073a2c", "var(--brand-dark)"),
    (r"#1b6b52", "var(--brand)"),
    (r"#0f1216", "var(--ink)"),
    (r"#3a4352", "var(--muted)"),
    (r"#8a94a6", "var(--muted)"),
    (r"#d8dde5", "var(--line)"),
    (r"#e8ebf0", "var(--line-soft)"),
    (r"#e5e7eb", "var(--sidebar-line)"),
    (r"#c7d2fe", "var(--law-soft)"),
    (r"#eef2ff", "var(--law-soft)"),
    (r"#b7d9cb", "var(--brand)"),
    (r"#9cc4b3", "var(--brand)"),
    (r"#5a6578", "var(--muted)"),
    (r"#c3d6cd", "var(--line)"),
    (r"#f4f6fa", "var(--panel-2)"),
    (r"#f04438", "var(--danger)"),
    (r"#b00020", "var(--danger)"),
    (r"#dc6803", "var(--warn)"),
    (r"#fef0e6", "var(--warn-soft)"),
    (r"#fff8f0", "var(--warn-soft)"),
    (r"#e8f8ef", "var(--brand-soft)"),
    (r"#54a889", "var(--brand-2)"),
    (r"#7c3aed", "var(--law)"),
    (r"#2563eb", "var(--law)"),
    (r"#555\b", "var(--muted)"),
    (r"#fde8e8", "var(--danger-soft)"),
]

STYLE_BG_ROW = re.compile(
    r'\s*style="([^"]*?)background(?:-color)?:\s*#[0-9a-fA-F]{3,8}([^"]*?)"',
    re.I,
)


def replace_hex(text: str) -> str:
    out = text
    for hex_pat, token in HEX_MAP:
        out = re.sub(hex_pat, token, out, flags=re.I)
    return out


def normalize_row_styles(html: str) -> str:
    """Convert warn/current row inline backgrounds to semantic classes where possible."""

    def sub_style(m: re.Match) -> str:
        style = m.group(0)
        inner = m.group(1) + m.group(2)
        # if only background left empty-ish after token replace, drop style or keep other props
        if "background" in style.lower() and "var(--warn-soft)" in style:
            # keep as class instead
            return ' class="dd-row--warn"' if 'class="' not in m.string[max(0, m.start() - 40) : m.start()] else style
        return style

    # After hex→token: simplify pure background styles to classes
    def row_class(m: re.Match) -> str:
        full = m.group(0)
        style = m.group(1)
        if re.fullmatch(r"\s*background(?:-color)?:\s*var\(--warn-soft\)\s*;?\s*", style, re.I):
            return ' class="is-current-row"'
        if re.fullmatch(r"\s*background(?:-color)?:\s*var\(--danger-soft\)\s*;?\s*", style, re.I):
            return ' class="is-alert-row"'
        if re.fullmatch(r"\s*background(?:-color)?:\s*var\(--brand-soft(?:-2)?\)\s*;?\s*", style, re.I):
            return ' class="is-soft-row"'
        return full

    html = re.sub(r'\sstyle="([^"]*)"', row_class, html)
    return html


def main() -> None:
    changed = []
    remaining = []
    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN"):
            continue
        d = os.path.join(ROOT, name)
        if not os.path.isdir(d):
            continue
        for fn in ("section.html", "screen.css"):
            path = os.path.join(d, fn)
            if not os.path.isfile(path):
                continue
            raw = open(path, encoding="utf-8").read()
            new = replace_hex(raw)
            if fn.endswith(".html"):
                new = normalize_row_styles(new)
            if new != raw:
                open(path, "w", encoding="utf-8").write(new)
                changed.append(f"{name}/{fn}")
            # leftover hex?
            for m in re.finditer(
                r"(?:background(?:-color)?|border(?:-color)?|color)\s*:\s*#([0-9a-fA-F]{3,8})"
                r'|style="[^"]*#([0-9a-fA-F]{3,8})',
                new,
                re.I,
            ):
                remaining.append(
                    {
                        "fin": name,
                        "file": fn,
                        "hex": "#" + (m.group(1) or m.group(2) or "").lower(),
                    }
                )

    out = {"changed": changed, "remaining": remaining, "n_changed": len(changed), "n_remaining": len(remaining)}
    path = os.path.join(os.path.dirname(__file__), "color-hardcode-fail.json")
    json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("changed", len(changed), "remaining", len(remaining))
    for c in changed[:40]:
        print(" ", c)
    if len(changed) > 40:
        print(" ...", len(changed) - 40, "more")
    for r in remaining[:20]:
        print("LEFT", r["fin"], r["file"], r["hex"])
    print("wrote", path)


if __name__ == "__main__":
    main()
