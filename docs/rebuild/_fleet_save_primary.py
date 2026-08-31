# -*- coding: utf-8 -*-
from pathlib import Path
import re

ROOT = Path(r"uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view")
pat = re.compile(
    r'<nts-button-link(\s[^>]*?)text="(Lưu[^"]*)"([^>]*?)\s*/>',
    re.S,
)
n = 0
for p in ROOT.rglob("index.vue"):
    t = p.read_text(encoding="utf-8")

    def repl(m):
        pre, label, post = m.group(1), m.group(2), m.group(3)
        attrs = pre + post
        parts = []
        for rx in (r'v-if="[^"]*"', r':disabled="[^"]*"', r'@click="[^"]*"'):
            pass
        vif = re.search(r'v-if="[^"]*"', attrs)
        dis = re.search(r':disabled="[^"]*"', attrs)
        click = re.search(r'@click="[^"]*"', attrs)
        if vif:
            parts.append(vif.group(0))
        parts += [f'text="{label}"', 'variant="primary"']
        if dis:
            parts.append(dis.group(0))
        if click:
            parts.append(click.group(0))
        return "<nts-button " + " ".join(parts) + "/>"

    nt, c = pat.subn(repl, t)
    if c:
        p.write_text(nt, encoding="utf-8")
        print(p.as_posix(), c)
        n += c
print("TOTAL", n)
