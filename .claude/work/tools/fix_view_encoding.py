# -*- coding: utf-8 -*-
"""Kiểm tra + sửa encoding cho file trong `view/`.

Hậu quả của `Set-Content -Encoding utf8` trên PowerShell 5.1:
1. thêm BOM `EF BB BF` ở đầu file;
2. nếu nội dung đã là UTF-8, ghi lại có thể biến byte UTF-8 thành cp1252
   (mojibake) hoặc byte mất hẳn (`?`).

Tool này:
* phát hiện BOM → bỏ;
* phát hiện mojibake (`Ã`, `â€`, `á»`, `Æ¡`…) → thử phục hồi bằng
  `text.encode('cp1252'/'latin-1').decode('utf-8')`; nếu không phục hồi được
  thì báo để xử lý tay;
* báo file có ký tự `?` thay thế (mất byte, không phục hồi tự động).

Usage:
  python .claude/work/tools/fix_view_encoding.py            # báo cáo
  python .claude/work/tools/fix_view_encoding.py --apply    # sửa BOM + mojibake
"""
from __future__ import annotations

import os
import sys

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
VIEW = os.path.join(REPO, "uk.fn", "fn.web", "nts.uk.fn.web", "src", "main", "webapp", "view")
BOM = b"\xef\xbb\xbf"
MARKERS = ("\u00c3", "\u00e2\u20ac", "\u00e1\u00bb", "\u00c6\u0081", "\u00c4\u0091")

for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass


def marker_count(text: str) -> int:
    return sum(text.count(m) for m in MARKERS)


def repair(text: str) -> str | None:
    for enc in ("cp1252", "latin-1"):
        try:
            fixed = text.encode(enc).decode("utf-8")
        except (UnicodeEncodeError, UnicodeDecodeError):
            continue
        if marker_count(fixed) < marker_count(text) and "\ufffd" not in fixed:
            return fixed
    return None


def main() -> int:
    apply = "--apply" in sys.argv
    rows = []

    for root, _dirs, files in os.walk(VIEW):
        for name in files:
            path = os.path.join(root, name)
            rel = os.path.relpath(path, VIEW).replace(os.sep, "/")
            raw = open(path, "rb").read()
            had_bom = raw.startswith(BOM)
            body = raw[3:] if had_bom else raw

            try:
                text = body.decode("utf-8")
            except UnicodeDecodeError as exc:
                rows.append((rel, "UNDECODABLE", str(exc)[:60], path, None))
                continue

            n = marker_count(text)
            if n >= 3:
                fixed = repair(text)
                rows.append((rel, "MOJIBAKE", f"{n} markers, repairable={fixed is not None}", path, fixed))
            elif had_bom:
                rows.append((rel, "BOM", "", path, text))
            elif "\ufffd" in text:
                rows.append((rel, "REPLACEMENT", f"{text.count(chr(0xFFFD))} chars", path, None))

    for rel, kind, detail, _path, _fixed in rows:
        print(f"{kind:12} {rel:44} {detail}")

    print(f"\ntotal={len(rows)}")

    if apply:
        for rel, kind, _detail, path, fixed in rows:
            if fixed is None:
                continue
            with open(path, "w", encoding="utf-8", newline="\n") as handle:
                handle.write(fixed)
            print(f"  fixed {kind} {rel}")

    return 0


if __name__ == "__main__":
    sys.exit(main())