# -*- coding: utf-8 -*-
"""
P2 fleet: wrap #actions with .fn-actions--halves / --hub.
- Skip demo + R11 legacy (frp, fov, ffr, siif, hbm)
- Skip screens already having halves/hub
- Split nts-link-button / nts-button-link (non-Save) into __support
- Convert Save button-link → nts-button primary
"""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(
    r"c:\Users\tay.dv_3si\Documents\Financial-app\financial-app\financial-app"
    r"\uk.fn\fn.web\nts.uk.fn.web\src\main\webapp\view"
)
SKIP_TOP = {"demo", "frp", "fov", "ffr", "siif", "hbm"}
HUB_HINTS = {"home/001", "cf/001", "cfo/007", "siif/001", "fov/001", "ffr/003", "func/001", "hbm/001", "cbm/000"}

ACTIONS_RE = re.compile(
    r"(<template\s+#actions>)(.*?)(</template>)",
    re.S,
)

# Self-closing or paired nts-link-button / go-* button-link
LINK_TAG_RE = re.compile(
    r"<nts-link-button\b[^>]*(?:/>|>.*?</nts-link-button>)|"
    r"<nts-button-link\b(?![^>]*\btext=\"Lưu\")[^>]*(?:/>|>.*?</nts-button-link>)|"
    r"<nts-button\b[^>]*(?:goTo|Mở |→ |Đối chiếu|Xem MAIN)[^>]*(?:/>|>.*?</nts-button>)",
    re.S | re.I,
)

SAVE_LINK_RE = re.compile(
    r'<nts-button-link(\s+[^>]*?)text="Lưu"([^>]*)/>|'
    r'<nts-button-link(\s+[^>]*?)text="Lưu"([^>]*)></nts-button-link>|'
    r'<nts-button-link(\s+[^>]*?)text="Lưu thành kế hoạch"([^>]*)/>|'
    r'<nts-button-link(\s+[^>]*?)text="Lưu thành kế hoạch"([^>]*)></nts-button-link>',
    re.S,
)


def indent_block(text: str, spaces: int) -> str:
    pad = " " * spaces
    lines = text.strip("\n").split("\n")
    return "\n".join((pad + ln if ln.strip() else ln) for ln in lines)


def convert_save_links(body: str) -> str:
    def repl(m: re.Match) -> str:
        full = m.group(0)
        # extract attrs around text
        attrs = re.sub(r'\s*text="Lưu(?: thành kế hoạch)?"', "", full)
        attrs = re.sub(r"^<nts-button-link", "", attrs)
        attrs = re.sub(r"/?>.*$", "", attrs, flags=re.S)
        click = ""
        cm = re.search(r'@click="([^"]*)"', attrs)
        if cm:
            click = f' @click="{cm.group(1)}"'
        label = "Lưu thành kế hoạch" if "Lưu thành kế hoạch" in full else "Lưu"
        return f'<nts-button text="{label}" variant="primary"{click}/>'

    return SAVE_LINK_RE.sub(repl, body)


def split_links(body: str) -> tuple[str, str]:
    support_parts: list[str] = []

    def take(m: re.Match) -> str:
        support_parts.append(m.group(0).strip())
        return ""

    main = LINK_TAG_RE.sub(take, body)
    # collapse excess blank lines
    main = re.sub(r"\n{3,}", "\n\n", main).strip()
    support = "\n".join(support_parts)
    return main, support


def wrap_actions(body: str, hub: bool) -> str:
    body = convert_save_links(body)
    if "fn-actions" in body:
        return body
    main, support = split_links(body)
    if not main and support:
        main = support
        support = ""
    klass = "fn-actions fn-actions--hub" if hub else "fn-actions fn-actions--halves"
    main_i = indent_block(main, 20) if main else ""
    support_i = indent_block(support, 20) if support else ""
    support_block = (
        f"\n                <div class=\"fn-actions__support\">\n{support_i}\n                </div>"
        if support
        else '\n                <div class="fn-actions__support"/>'
    )
    return (
        f'\n            <div class="{klass}">\n'
        f'                <div class="fn-actions__main">\n'
        f"{main_i}\n"
        f"                </div>"
        f"{support_block}\n"
        f"            </div>\n        "
    )


def process(path: Path) -> bool:
    rel = path.relative_to(ROOT).as_posix()
    top = rel.split("/")[0]
    if top in SKIP_TOP:
        return False
    text = path.read_text(encoding="utf-8")
    if "fn-actions--halves" in text or "fn-actions--hub" in text:
        return False
    if "<template #actions>" not in text:
        return False

    hub = any(rel.startswith(h) for h in HUB_HINTS)

    def repl(m: re.Match) -> str:
        return m.group(1) + wrap_actions(m.group(2), hub) + m.group(3)

    new_text, n = ACTIONS_RE.subn(repl, text, count=0)
    # Only first page-level #actions — but dialogs may have #actions too.
    # Process all; dialogs with single Close button still OK in halves.
    if n == 0:
        return False
    # Prefer only outermost: if multiple, re-run was fine
    path.write_text(new_text, encoding="utf-8")
    return True


def main():
    changed = []
    for p in sorted(ROOT.rglob("index.vue")):
        if process(p):
            changed.append(p.relative_to(ROOT).as_posix())
    print(f"CHANGED {len(changed)}")
    for c in changed:
        print(c)


if __name__ == "__main__":
    main()
