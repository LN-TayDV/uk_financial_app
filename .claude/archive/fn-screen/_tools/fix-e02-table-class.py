# -*- coding: utf-8 -*-
import os
import re
import importlib.util

TOOLS = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(TOOLS, "..", "src")
spec = importlib.util.spec_from_file_location(
    "scan", os.path.join(TOOLS, "scan-unified-errors.py")
)
scan = importlib.util.module_from_spec(spec)
spec.loader.exec_module(scan)

FINS = [
    "FIN001A", "FIN002A", "FIN003A", "FIN004A", "FIN005A", "FIN007A",
    "FIN014A", "FIN014B", "FIN014C", "FIN014D",
    "FIN015A", "FIN015B", "FIN015C", "FIN015D",
    "FIN016A", "FIN016B", "FIN016C", "FIN016D",
]

# First paired table in each modal pack
TABLE_RE = re.compile(
    r'(<table class="data)(?![^"]*fd-viz-pair__table)([^"]*")'
)

for fin in FINS:
    path = os.path.join(ROOT, fin, "section.html")
    html = open(path, encoding="utf-8").read()
    html = TABLE_RE.sub(r"\1 fd-viz-pair__table\2", html, count=1)
    open(path, "w", encoding="utf-8", newline="\n").write(html)
    err = scan.check_e02(html)
    print(fin, "OK" if not err else err)
