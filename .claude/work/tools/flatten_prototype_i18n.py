# -*- coding: utf-8 -*-
"""Chuẩn hoá object `i18n` của prototype sang key phẳng `{MOD}{NUM}{VAR}_{N}`.

Vì sao cần: `build/cli/gen-i18n-bundles.cjs` sinh lại bundle từ
`export const i18n = {vi:{...}, en:{...}}` trong
`prototype/src/views/{mod}/{num}/{var}/*.vm.ts`. Nếu object đó còn dùng
dot-namespace lồng nhau (`fields.email`, `messages.save`) thì lần chạy
generator kế tiếp sẽ ghi lại key cũ và merge đè bundle đã chuẩn hoá.

Cách làm (mỗi cặp vi/en):
1. đọc key phẳng hiện có từ bundle `.claude/screens/{MOD}/{NUM}/{VAR}/i18n/{lang}.json`
   (bundle đã đúng quy ước sau `rename_i18n_keys.py`);
2. thay block `vi: {...}` / `en: {...}` trong source bằng object phẳng
   `{ 'KEY': 'giá trị' }` theo đúng thứ tự bundle;
3. giữ nguyên phần code còn lại của file.

Không đụng tới file nào ngoài `prototype/src/views/**`.

Usage:
  python .claude/work/tools/flatten_prototype_i18n.py            # báo cáo
  python .claude/work/tools/flatten_prototype_i18n.py --apply    # ghi
"""
from __future__ import annotations

import glob
import io
import json
import os
import re
import sys

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
PROTO = os.path.join(REPO, ".claude", "screens", "prototype", "src", "views")
SCREENS = os.path.join(REPO, ".claude", "screens")
META = ("screenId", "screenName", "$schema")

for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass


def slice_braces(src: str, open_idx: int) -> tuple[str, int]:
    """Cắt block `{...}` cân bằng từ vị trí `{`."""
    depth = 0
    for i in range(open_idx, len(src)):
        if src[i] == "{":
            depth += 1
        elif src[i] == "}":
            depth -= 1
            if depth == 0:
                return src[open_idx: i + 1], i + 1
    return "", -1


def read_bundle(rel: str, lang: str) -> dict[str, str]:
    path = os.path.join(SCREENS, *rel.split("/"), "i18n", f"{lang}.json")
    try:
        payload = json.loads(io.open(path, encoding="utf-8").read())
    except (OSError, ValueError):
        return {}
    return {k: v for k, v in payload.items() if k not in META and isinstance(v, str)}


def render_block(bundle: dict[str, str], indent: str) -> str:
    """Object literal phẳng, key có nháy đơn, escape `'` và newline.

    Trả về block bắt đầu bằng `{` — số dòng phải khớp số dòng của block cũ
    để phần code phía sau không bị lệch (diff dễ đọc).
    """
    keys = list(bundle)
    lines = ["{"]
    for i, key in enumerate(keys):
        value = bundle[key].replace("\\", "\\\\").replace("'", "\\'").replace("\n", "\\n")
        comma = "," if i < len(keys) - 1 else ""
        lines.append(f"{indent}    '{key}': '{value}'{comma}")
    lines.append(f"{indent}}}")
    return "\n".join(lines)


def rewrite_source(src: str, rel: str) -> tuple[str, bool]:
    """Thay block vi/en trong `export const i18n = {...}` bằng key phẳng."""
    start = src.find("export const i18n")
    if start < 0:
        return src, False

    open_idx = src.find("{", start)
    if open_idx < 0:
        return src, False
    outer, end = slice_braces(src, open_idx)
    if not outer:
        return src, False

    changed = False
    for lang in ("vi", "en"):
        bundle = read_bundle(rel, lang)
        if not bundle:
            continue

        match = re.search(rf"\b{lang}\s*:\s*\{{", outer)
        if not match:
            continue

        # Indent của key = indent dòng chứa `vi:` + 4.
        line_start = outer.rfind("\n", 0, match.start()) + 1
        indent = outer[line_start:match.start()]
        if not indent.endswith(" "):
            indent = (indent + "    ") if indent.strip() else "        "

        lang_open = match.end() - 1
        inner, lang_end = slice_braces(outer, lang_open)
        if not inner:
            continue

        block = render_block(bundle, indent)
        outer = outer[: match.start()] + f"{lang}: {block}" + outer[lang_end:]
        changed = True

    if not changed:
        return src, False
    return src[:open_idx] + outer + src[end:], True


def main() -> int:
    apply = "--apply" in sys.argv
    targets = sorted(glob.glob(os.path.join(SCREENS, "*", "*", "*", "i18n", "vi.json")))

    updated = 0
    skipped = 0
    for vi_path in targets:
        rel = os.path.relpath(vi_path, SCREENS).replace(os.sep, "/").rsplit("/i18n/", 1)[0]
        if rel.startswith("_") or not read_bundle(rel, "vi"):
            continue

        vm_dir = os.path.join(PROTO, *rel.split("/"))
        if not os.path.isdir(vm_dir):
            skipped += 1
            continue

        for path in sorted(glob.glob(os.path.join(vm_dir, "*.vm.ts"))):
            original = io.open(path, encoding="utf-8").read()
            if "export const i18n" not in original:
                continue
            rewritten, changed = rewrite_source(original, rel)
            if not changed:
                continue
            updated += 1
            if apply:
                io.open(path, "w", encoding="utf-8", newline="\n").write(rewritten)
            print(f"{'wrote' if apply else 'would write'} {os.path.relpath(path, PROTO)}")

    print(f"\nfiles changed={updated}  skipped(no proto dir)={skipped}")
    print("applied." if apply else "dry-run — thêm --apply để ghi.")
    return 0


if __name__ == "__main__":
    sys.exit(main())