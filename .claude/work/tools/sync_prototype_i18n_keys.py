# -*- coding: utf-8 -*-
"""Đồng bộ key trong `export const i18n = { vi: {...}, en: {...} }` của prototype.

Vì sao cần: `build/cli/gen-i18n-bundles.cjs` sinh lại `i18n/{vi,en}.json` từ
object `i18n` trong `prototype/src/views/{mod}/{num}/{var}/*.vm.ts`. Nếu chỉ
đổi key trong bundle mà không đổi prototype thì lần chạy generator kế tiếp sẽ
ghi lại key cũ (và merge đè bundle mới).

Cách làm: đọc map cũ→mới do `rename_i18n_keys.py --map` sinh ra, rồi thay
đúng các key string trong object `i18n` (không đụng phần code khác).

Usage:
  python .claude/work/tools/sync_prototype_i18n_keys.py <map.json> [--apply]
"""
from __future__ import annotations

import io
import json
import os
import re
import sys

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
PROTO = os.path.join(REPO, ".claude", "screens", "prototype", "src", "views")

for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass

KEY_AT_START = re.compile(r"^(\s*)(?:'([^']+)'|\"([^\"]+)\"|([A-Za-z_$][\w$]*))\s*:")
#: Chỉ nhận key có dạng NAME_KEY (chữ + _) — tránh khớp nhãn `vi:` / `en:`.
LABEL_KEY = re.compile(r"^[A-Z][A-Z0-9_]*$")


def proto_dir(rel: str) -> str:
    return os.path.join(PROTO, *rel.split("/"))


def vm_files(directory: str) -> list[str]:
    if not os.path.isdir(directory):
        return []
    out = []
    for entry in sorted(os.listdir(directory)):
        full = os.path.join(directory, entry)
        if os.path.isdir(full):
            out.extend(vm_files(full))
        elif entry.endswith(".vm.ts"):
            out.append(full)
    return out


def rewrite(text: str, rename: dict[str, str]) -> tuple[str, int]:
    """Thay key nhãn (có nháy hoặc trần) trong object i18n; không đụng code khác."""
    count = 0
    out = []
    for line in text.split("\n"):
        match = KEY_AT_START.match(line)
        old = None
        if match:
            old = match.group(2) or match.group(3) or match.group(4)
        if not old or not LABEL_KEY.match(old):
            out.append(line)
            continue

        new = rename.get(old)
        if not new or new == old:
            out.append(line)
            continue

        # Giữ nguyên kiểu quote của dòng gốc.
        if match.group(2) is not None:
            head = f"{match.group(1)}'{new}'"
        elif match.group(3) is not None:
            head = f'{match.group(1)}"{new}"'
        else:
            head = f"{match.group(1)}{new}"

        out.append(head + ":" + line[match.end():])
        count += 1
    return "\n".join(out), count


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    map_path = sys.argv[1]
    apply = "--apply" in sys.argv

    raw = io.open(map_path, encoding="utf-8-sig").read()
    mapping = json.loads(raw[raw.index("{"): raw.rindex("}") + 1])

    touched = 0
    total = 0
    errors = []
    for rel, rename in sorted(mapping.items()):
        changed_any = False
        for path in vm_files(proto_dir(rel)):
            original = io.open(path, encoding="utf-8").read()
            if "export const i18n" not in original:
                continue
            rewritten, count = rewrite(original, rename)
            if count == 0:
                continue
            changed_any = True
            total += count
            if apply:
                io.open(path, "w", encoding="utf-8", newline="\n").write(rewritten)
        if changed_any:
            touched += 1
        else:
            errors.append(f"{rel}: không tìm thấy key cũ nào trong prototype")

    print(f"screens touched={touched}  key replacements={total}")
    for err in errors:
        print(f"  ! {err}")
    print("applied." if apply else "dry-run — thêm --apply để ghi.")
    return 0


if __name__ == "__main__":
    sys.exit(main())