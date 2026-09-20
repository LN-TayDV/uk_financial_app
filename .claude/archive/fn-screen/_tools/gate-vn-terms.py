# -*- coding: utf-8 -*-
"""
Gate #27 — Ngôn ngữ nghiệp vụ Việt.
Quét chữ hiển thị trong fn-screen/src/**; fail nếu còn từ cấm trần (không nằm trong ngoặc ký hiệu).
SSOT: skills/rules/05-experience/thuat-ngu/dictionary.json
"""
from __future__ import annotations

import json
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
DICT = os.path.normpath(
    os.path.join(
        os.path.dirname(__file__),
        "..",
        "..",
        "rules",
        "05-experience",
        "thuat-ngu",
        "dictionary.json",
    )
)

SCRIPT_RE = re.compile(r"<script\b[^>]*>.*?</script>", re.I | re.S)
STYLE_RE = re.compile(r"<style\b[^>]*>.*?</style>", re.I | re.S)
CODE_RE = re.compile(r"<code\b[^>]*>.*?</code>", re.I | re.S)
TAG_RE = re.compile(r"<[^>]+>")
ATTR_RE = re.compile(
    r"""(?:aria-label|title|placeholder|data-label)\s*=\s*["']([^"']+)["']""",
    re.I,
)
TEXT_NODE = re.compile(r">([^<>]+)<")
JS_STR = re.compile(
    r"""(?:textContent|innerHTML)\s*=\s*['"]([^'"]{2,200})['"]"""
    r"""|flash\(\s*['"]([^'"]{2,200})['"]"""
    r"""|\.html\(\s*['"]([^'"]{2,200})['"]""",
    re.I,
)


def load_banned():
    data = json.load(open(DICT, encoding="utf-8"))
    patterns = []
    for t in data["terms"]:
        for b in t.get("banned") or []:
            b = b.strip()
            if not b or " " in b and b.endswith("bare"):
                continue
            if b.endswith(" bare") or "alone" in b.lower() or "EN" in b:
                continue
            # skip overly vague
            if b in ("Feed bare", "matched bare as status EN", "mat bare EN", "Decision bare", "Position bare"):
                continue
            # escape
            if re.fullmatch(r"[A-Za-z][A-Za-z0-9/+_-]*", b):
                patterns.append((b, re.compile(r"(?<![A-Za-z0-9_])" + re.escape(b) + r"(?![A-Za-z0-9_])")))
            elif "/" in b:
                patterns.append((b, re.compile(re.escape(b))))
    # dedicated high-signal extras
    extras = [
        ("PublishedDraft", re.compile(r"\bPublishedDraft\b")),
        ("TruthStore", re.compile(r"\bTruthStore\b")),
        ("ParamOps", re.compile(r"\bParamOps\b")),
        ("sourceClass", re.compile(r"\bsourceClass\b")),
        ("Map OK", re.compile(r"\bMap OK\b")),
        ("asOf", re.compile(r"\basOf\b")),
        ("as-of", re.compile(r"\bas-of\b", re.I)),
    ]
    patterns.extend(extras)
    # dedupe by term
    seen = set()
    out = []
    for name, rx in patterns:
        k = name.lower()
        if k in seen:
            continue
        seen.add(k)
        out.append((name, rx))
    return out, data


def inside_parens(text: str, start: int, end: int) -> bool:
    before = text[:start]
    return before.rfind("(") > before.rfind(")")


def extract_html_surfaces(html: str) -> list[tuple[int, str]]:
    """Return (approx_line, surface_text)."""
    lines_out = []
    cleaned = SCRIPT_RE.sub(" ", html)
    cleaned = STYLE_RE.sub(" ", cleaned)
    cleaned = CODE_RE.sub(" ", cleaned)
    # map char to line
    line_starts = [0]
    for i, ch in enumerate(html):
        if ch == "\n":
            line_starts.append(i + 1)

    def line_of(pos: int) -> int:
        lo, hi = 0, len(line_starts) - 1
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if line_starts[mid] <= pos:
                lo = mid
            else:
                hi = mid - 1
        return lo + 1

    for m in ATTR_RE.finditer(cleaned):
        lines_out.append((line_of(m.start()), m.group(1)))
    for m in TEXT_NODE.finditer(cleaned):
        t = m.group(1).strip()
        if len(t) < 2:
            continue
        if t.startswith("{") and ":" in t:
            continue
        lines_out.append((line_of(m.start()), t))
    return lines_out


def extract_js_surfaces(js: str) -> list[tuple[int, str]]:
    out = []
    # Chỉ lấy giá trị chuỗi của khóa UI — không quét mọi literal trên dòng có display:
    ui_val = re.compile(
        r"\b(?:feed|detail|label|title|display|name|gate|status|msg|text|hint|note|pack)\s*:\s*['\"]([^'\"]{1,220})['\"]",
        re.I,
    )
    skip_path = re.compile(r"^(?:https?:|/api/|mock/api/|[A-Za-z0-9_./-]+\.(?:json|js|css|html))$")
    for i, line in enumerate(js.splitlines(), 1):
        if line.lstrip().startswith("//") or line.lstrip().startswith("/*"):
            continue
        for m in JS_STR.finditer(line):
            s = next(g for g in m.groups() if g)
            out.append((i, s))
        for m in ui_val.finditer(line):
            s = m.group(1)
            if not skip_path.match(s.strip()):
                out.append((i, s))
        # flash / badge / button label strings
        if re.search(r"flash\s*\(|innerHTML\s*=|textContent\s*=|badge|button", line, re.I):
            for m in re.finditer(r"""['"]([^'"\n]{2,220})['"]""", line):
                s = m.group(1)
                if skip_path.match(s.strip()):
                    continue
                if re.search(r"[A-Za-z]{2,}", s):
                    out.append((i, s))
    return out


def scan_file(path: str, banned) -> list[dict]:
    raw = open(path, encoding="utf-8").read()
    rel = path.replace("\\", "/")
    hits = []
    if path.endswith(".html"):
        surfaces = extract_html_surfaces(raw)
    else:
        surfaces = extract_js_surfaces(raw)
    for line_no, text in surfaces:
        for name, rx in banned:
            for m in rx.finditer(text):
                if inside_parens(text, m.start(), m.end()):
                    continue
                # bỏ qua mảnh khóa object JS («asOf:» / «, asOf: »)
                if re.fullmatch(r",?\s*[A-Za-z_][A-Za-z0-9_]*\s*:\s*", text.strip()):
                    continue
                # «Phân tích DuPont» — tên riêng quốc tế nằm trong tên Việt chuẩn
                if name.lower() in ("dupont",) and "phân tích" in text.lower():
                    continue
                hits.append(
                    {
                        "file": rel.split("/src/")[-1] if "/src/" in rel else rel,
                        "line": line_no,
                        "term": name,
                        "text": text[:160],
                    }
                )
    return hits


def main() -> int:
    if not os.path.isfile(DICT):
        print("FAIL: missing dictionary", DICT)
        return 2
    banned, _ = load_banned()
    hits = []
    for dirpath, _, files in os.walk(ROOT):
        for fn in files:
            if fn not in ("section.html", "screen.js"):
                continue
            hits.extend(scan_file(os.path.join(dirpath, fn), banned))
    out_path = os.path.join(os.path.dirname(__file__), "vn-term-gate-report.json")
    json.dump(
        {"n": len(hits), "hits": hits[:500], "n_total": len(hits)},
        open(out_path, "w", encoding="utf-8"),
        ensure_ascii=False,
        indent=2,
    )
    # aggregate
    by = {}
    for h in hits:
        by[h["term"]] = by.get(h["term"], 0) + 1
    print("Gate #27 VN-TERMS:", len(hits), "violations")
    for k, n in sorted(by.items(), key=lambda x: -x[1])[:30]:
        print(f"  {n:4}  {k}")
    print("report", out_path)
    if hits:
        print("FAIL — còn vi phạm ngôn ngữ nghiệp vụ. Bổ sung từ điển + sửa màn.")
        return 1
    print("PASS — 0 vi phạm.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
