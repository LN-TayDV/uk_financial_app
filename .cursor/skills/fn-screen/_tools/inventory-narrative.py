# -*- coding: utf-8 -*-
"""Scan Focus / Việc cần làm for narrative_fail."""
from __future__ import annotations

import json
import os
import re

from bs4 import BeautifulSoup

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
OUT = os.path.join(os.path.dirname(__file__), "narrative-inventory.json")

JARGON = re.compile(
    r"\b(OCF|FCF|CAGR|SCF|Capex|NWC|EFN|SGR|DSCR|WACC|asOf|#\d+|Bridge)\b",
    re.I,
)
DENSE = re.compile(r"\([^)]{0,8}\d[^)]{0,8}\).*\([^)]{0,8}\d")  # (1)...(2) packed


def score_body(text: str, has_list: bool) -> list[str]:
    fails = []
    t = re.sub(r"\s+", " ", text or "").strip()
    if not t or t == "—":
        return fails
    if not has_list and len(t) > 120:
        fails.append("no_list_long")
    if JARGON.search(t) and ("#" in t or re.search(r"\bOCF\s*=|\bFCF\s*=", t)):
        fails.append("formula_jargon_l1")
    elif JARGON.search(t) and not has_list and len(t) > 80:
        fails.append("jargon_dense")
    if DENSE.search(t) or re.search(r"\(1\).*\(2\)", t):
        fails.append("packed_numbers")
    if t.count("·") >= 4 and not has_list:
        fails.append("dot_salad")
    return fails


def main() -> None:
    fails = []
    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN"):
            continue
        hp = os.path.join(ROOT, name, "section.html")
        jp = os.path.join(ROOT, name, "screen.js")
        if not os.path.isfile(hp):
            continue
        html = open(hp, encoding="utf-8").read()
        soup = BeautifulSoup(html, "html.parser")
        section = soup.find("section") or soup.find(attrs={"data-fin": True})
        spa = section.get("id") if section and section.get("id") else name

        for aside in soup.select(".fd-primary-focus, [aria-label*='Kết luận'], [aria-label*='Việc cần']"):
            body = aside.select_one(".fd-primary-focus__body") or aside
            title = aside.select_one(".fd-primary-focus__title")
            has_list = bool(aside.find(["ul", "ol"]))
            text = " ".join(
                [
                    title.get_text(" ", strip=True) if title else "",
                    body.get_text(" ", strip=True) if body else "",
                ]
            )
            reasons = score_body(text, has_list)
            if reasons:
                fails.append(
                    {
                        "fin": name,
                        "spa": spa,
                        "where": "html-focus",
                        "reasons": reasons,
                        "preview": text[:160],
                    }
                )

        if os.path.isfile(jp):
            js = open(jp, encoding="utf-8").read()
            body_vars = set(["focusBody"])
            for m in re.finditer(
                r"(?:var|let|const)\s+(\w+)\s*=\s*[^=\n]*?(?:getElementById|querySelector)\(\s*[\"'][^\"']*focus-body[^\"']*[\"']\s*\)",
                js,
            ):
                body_vars.add(m.group(1))
            for var in body_vars:
                for m in re.finditer(
                    rf"\b{re.escape(var)}\.(innerHTML|textContent)\s*=\s*",
                    js,
                ):
                    start = m.end()
                    rhs = js[start : start + 1500]
                    end_m = re.search(
                        r";\s*(?:\n|/\*|//|var |let |const |if |function |var |document)",
                        rhs,
                    )
                    chunk = rhs[: end_m.start()] if end_m else rhs[:800]
                    has_list = bool(re.search(r"<ol|<ul|<li|fd-focus-list", chunk, re.I))
                    plain = re.sub(r"[`'\"]\s*\+\s*", " ", chunk)
                    plain = re.sub(r"[`'\"+]", " ", plain)
                    plain = re.sub(r"\s+", " ", plain).strip()
                    reasons = score_body(plain, has_list)
                    if reasons:
                        fails.append(
                            {
                                "fin": name,
                                "spa": spa,
                                "where": "js-focus",
                                "reasons": reasons,
                                "preview": plain[:160],
                            }
                        )

    json.dump(
        {"n": len(fails), "narrative_fail": fails},
        open(OUT, "w", encoding="utf-8"),
        ensure_ascii=False,
        indent=2,
    )
    print("narrative_fail", len(fails))
    for f in fails[:25]:
        print(f"  {f['fin']} {f['spa']} {f['reasons']} :: {f['preview'][:90]}")
    print("report", OUT)


if __name__ == "__main__":
    main()
