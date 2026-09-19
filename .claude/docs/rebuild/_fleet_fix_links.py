# -*- coding: utf-8 -*-
"""Post-pass: move nav links to __support; convert Save button-links to primary."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(
    r"c:\Users\tay.dv_3si\Documents\Financial-app\financial-app\financial-app"
    r"\uk.fn\fn.web\nts.uk.fn.web\src\main\webapp\view"
)

MAIN_BLOCK = re.compile(
    r'(<div class="fn-actions__main">)(.*?)(</div>\s*<div class="fn-actions__support"/?>)',
    re.S,
)

# Self-closing tags: stop before optional /
LINK_RE = re.compile(
    r"<nts-link-button\b[^>]*?/(?:>)|"
    r"<nts-link-button\b[^>]*>.*?</nts-link-button>|"
    r"<nts-button-link\b(?![^>]*text=\"Lưu)[^>]*?/(?:>)|"
    r"<nts-button-link\b(?![^>]*text=\"Lưu)[^>]*>.*?</nts-button-link>",
    re.S,
)

SAVE_BTN_LINK = re.compile(
    r"<nts-button-link\b([^>]*?)text=\"(Lưu(?: thành kế hoạch)?)\"([^>]*?)/(?:>)",
    re.S,
)


def fix_file(path: Path) -> bool:
    text = path.read_text(encoding="utf-8")
    if "fn-actions__main" not in text:
        return False
    orig = text

    def save_repl(m: re.Match) -> str:
        pre, label, post = m.group(1), m.group(2), m.group(3)
        attrs = (pre + post).strip()
        click_m = re.search(r'@click="([^"]*)"', attrs)
        vif_m = re.search(r'v-if="([^"]*)"', attrs)
        parts = [f'text="{label}"', 'variant="primary"']
        if vif_m:
            parts.insert(0, f'v-if="{vif_m.group(1)}"')
        if click_m:
            parts.append(f'@click="{click_m.group(1)}"')
        return "<nts-button " + " ".join(parts) + "/>"

    text = SAVE_BTN_LINK.sub(save_repl, text)

    def main_repl(m: re.Match) -> str:
        head, body, mid = m.group(1), m.group(2), m.group(3)
        links = LINK_RE.findall(body)
        # findall with alternation returns strings when no groups... actually returns full matches
        links = LINK_RE.findall(body)
        if not links:
            # try finditer
            found = list(LINK_RE.finditer(body))
            if not found:
                return m.group(0)
            links = [x.group(0) for x in found]
        else:
            # if groups, join — our pattern has no capturing groups so findall = full
            if isinstance(links[0], tuple):
                found = list(LINK_RE.finditer(body))
                links = [x.group(0) for x in found]
        new_main = LINK_RE.sub("", body)
        new_main = re.sub(r"\n{3,}", "\n\n", new_main).rstrip() + "\n"
        support_inner = "\n".join("                    " + ln.strip() for ln in links)
        # mid is `</div>\s*<div class="fn-actions__support"/>` or with closing
        if mid.rstrip().endswith("/>"):
            mid_open = re.sub(r"/>\s*$", ">", mid.rstrip())
            return (
                f"{head}{new_main}                </div>\n"
                f"                <div class=\"fn-actions__support\">\n{support_inner}\n"
                f"                </div>"
            )
        return (
            f"{head}{new_main}                </div>\n"
            f"                <div class=\"fn-actions__support\">\n{support_inner}\n"
            f"                </div>"
        )

    # Only replace first occurrence pattern carefully — may have multiple fn-actions
    text2 = MAIN_BLOCK.sub(main_repl, text)
    if text2 == orig and text == orig:
        return False
    if text2 != text:
        text = text2
    if text == orig:
        # maybe only save conversion
        if text == path.read_text(encoding="utf-8"):
            return False
    path.write_text(text, encoding="utf-8")
    return True


def main():
    n = 0
    for p in sorted(ROOT.rglob("index.vue")):
        if fix_file(p):
            print(p.relative_to(ROOT).as_posix())
            n += 1
    print("FIXED", n)


if __name__ == "__main__":
    main()
