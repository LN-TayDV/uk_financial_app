# -*- coding: utf-8 -*-
from pathlib import Path
import re

ROOT = Path(r"c:\Users\tay.dv_3si\Documents\Financial-app\financial-app\financial-app\uk.fn\fn.web\nts.uk.fn.web\src\main\webapp\view")

# Match self-closing or paired link-like tags (nav)
LINK = re.compile(
    r"\s*<nts-link-button\b[\s\S]*?(?:/>|</nts-link-button>)|"
    r"\s*<nts-button-link\b(?![^>]*text=\"Lưu)[\s\S]*?(?:/>|</nts-button-link>)",
    re.I,
)

SAVE = re.compile(
    r"<nts-button-link(\s[^>]*?)text=\"(Lưu(?: thành kế hoạch)?)\"([^>]*?)\s*/>",
    re.I,
)

GO_BTN = re.compile(
    r"\s*<nts-button\b[^>]*(?:text=\"→[^\"]*\"|text=\"Mở [^\"]*\")[^>]*/>",
    re.I,
)

BLOCK = re.compile(
    r'(<div class="fn-actions__main">)([\s\S]*?)(</div>\s*)(<div class="fn-actions__support"/>|<div class="fn-actions__support">[\s\S]*?</div>)',
)


def convert_save(s: str) -> str:
    def repl(m):
        pre, label, post = m.group(1), m.group(2), m.group(3)
        attrs = pre + post
        parts = []
        vif = re.search(r'v-if="[^"]*"', attrs)
        click = re.search(r'@click="[^"]*"', attrs)
        if vif:
            parts.append(vif.group(0))
        parts.append(f'text="{label}"')
        parts.append('variant="primary"')
        if click:
            parts.append(click.group(0))
        return "<nts-button " + " ".join(parts) + "/>"
    return SAVE.sub(repl, s)


def fix_block(main_inner: str) -> tuple[str, str]:
    links = []
    for rx in (LINK, GO_BTN):
        for m in list(rx.finditer(main_inner)):
            links.append(m.group(0).strip())
        main_inner = rx.sub("", main_inner)
    main_inner = re.sub(r"\n\s*\n\s*\n+", "\n\n", main_inner)
    return main_inner.rstrip() + "\n", "\n".join("                    " + x for x in links)


changed = []
for p in sorted(ROOT.rglob("index.vue")):
    t = p.read_text(encoding="utf-8")
    if "fn-actions__main" not in t:
        continue
    orig = t
    t = convert_save(t)

    def repl(m):
        main_h, main_b, mid, support = m.group(1), m.group(2), m.group(3), m.group(4)
        new_main, new_links = fix_block(main_b)
        if not new_links.strip():
            return m.group(0) if main_b == new_main else f"{main_h}{new_main}{mid}{support}"
        support_html = (
            f'<div class="fn-actions__support">\n{new_links}\n                </div>'
        )
        # keep existing support children if any besides empty
        if support.startswith('<div class="fn-actions__support">') and "</div>" in support:
            inner = re.sub(r'^<div class="fn-actions__support">|</div>$', "", support).strip()
            if inner:
                new_links = new_links + "\n                    " + inner
                support_html = f'<div class="fn-actions__support">\n{new_links}\n                </div>'
        return f"{main_h}{new_main}{mid}{support_html}"

    t2, n = BLOCK.subn(repl, t)
    if t2 != orig:
        p.write_text(t2, encoding="utf-8")
        changed.append(p.relative_to(ROOT).as_posix() + f" (n={n})")

print("CHANGED", len(changed))
for c in changed:
    print(c)
