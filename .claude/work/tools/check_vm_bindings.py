# -*- coding: utf-8 -*-
"""Đối chiếu binding `vm.X` trong `index.vue` với member của VM class.

Vì sao cần: `index.vue` chỉ bám `vm.*`; nếu template gọi `vm.foo` mà VM không
có `foo` thì `vue-tsc` không bắt (template type-check yếu) và lỗi chỉ lộ khi
chạy thật (render ra `undefined`).

Cách làm: parse `export class <Name>` trong `<mod>/<num>/<var>/*.vm.ts`, lấy
tên member (field + method + getter `readonly x = computed(...)`), rồi so với
mọi `vm.<ident>` xuất hiện trong `index.vue`.

Usage:
  python .claude/work/tools/check_vm_bindings.py            # toàn bộ view
  python .claude/work/tools/check_vm_bindings.py dat/004/a  # một màn
"""
from __future__ import annotations

import glob
import io
import os
import re
import sys

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
VIEW = os.path.join(REPO, "uk.fn", "fn.web", "nts.uk.fn.web", "src", "main", "webapp", "view")

for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass

CLASS_RE = re.compile(r"export class (\w+) extends ScreenModel")
#: `readonly name = ...`, `name = ...`, `name(...)` , `private name`, `protected name`
MEMBER_RE = re.compile(
    r"^\s{4}(?:private |protected |public |static |readonly |async |override )*"
    r"([A-Za-z_$][\w$]*)\s*(?:<[^>]*>)?\s*(?:[?!]\s*)?(?:=|\(|:)",
    re.MULTILINE,
)
#: `vm.<ident>`, loại `./x.vm.ts` (đường dẫn file) và `vm.ts` trong câu.
VM_REF_RE = re.compile(r"\bvm\.([A-Za-z_$][\w$]*)(?!\s*\.\s*(?:ts|vue|css|js)\b)")

#: Member do `ScreenModel` cung cấp — không cần khai báo lại trong VM.
BASE_MEMBERS = {
    "navigate",
    "lastNavigation",
    "getModel",
    "request",
    "$",
}


def strip_comments(src: str) -> str:
    """Bỏ comment `/* */` và `//` để regex member không khớp chữ trong văn xuôi."""
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.DOTALL)
    return re.sub(r"^\s*//.*$", "", src, flags=re.MULTILINE)


def vm_members(path: str) -> tuple[str, set[str]]:
    src = strip_comments(io.open(path, encoding="utf-8").read())
    match = CLASS_RE.search(src)
    if not match:
        return "", set()

    cls = match.group(1)
    body = src[match.end():]

    # Chỉ lấy thân class (đến hết class ở cột 0).
    end = body.find("\n}")
    if end > 0:
        body = body[:end]

    members = set(MEMBER_RE.findall(body)) - {"constructor"}
    return cls, members


def check(only: str | None) -> int:
    problems = 0
    checked = 0

    for vm_path in sorted(glob.glob(os.path.join(VIEW, "*", "*", "*", "*.vm.ts"))):
        if vm_path.endswith(".vm.test.ts"):
            continue
        rel = os.path.relpath(vm_path, VIEW).replace(os.sep, "/")
        if only and only not in rel:
            continue

        screen_dir = os.path.dirname(vm_path)
        vue = os.path.join(screen_dir, "index.vue")
        if not os.path.isfile(vue):
            continue

        cls, members = vm_members(vm_path)
        if not cls:
            print(f"SKIP (no class) {rel}")
            continue

        template = strip_comments(io.open(vue, encoding="utf-8").read())
        used = set(VM_REF_RE.findall(template))
        missing = sorted(used - members - BASE_MEMBERS)
        checked += 1

        if missing:
            problems += 1
            print(f"FAIL {rel}  ({cls})")
            for name in missing:
                print(f"     vm.{name} — không có trong VM")

    print(f"\nchecked={checked}  files_with_missing={problems}")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(check(sys.argv[1] if len(sys.argv) > 1 else None))