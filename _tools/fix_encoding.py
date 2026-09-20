#!/usr/bin/env python3
"""Fix corrupted Vietnamese text in .ts/.vue files.
Reads files as cp1252 (original encoding), replaces known corruption patterns,
writes as UTF-8.
"""
import os
import re
from pathlib import Path

# Original encoding of files before PowerShell corruption
ORIGINAL_ENCODING = "cp1252"
TARGET_ENCODING = "utf-8"

BASE = Path("uk.vue/src/main/webapp/vue-ui/src")

REPLACEMENTS = [
    # Full phrase replacements first
    ("B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa)",
     "Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa)"),
    ("Tranh n?p trung/xung ??t th? script",
     "Tránh nạp trùng/xung đột thư viện script"),
    # Single-char and partial replacements
    ("B? m?t", "Bề mặt"),
    ("b? m?t", "bề mặt"),
    ("du?c", "được"),
    ("khong", "không"),
    ("kh\\?ng", "không"),
    ("th\\? ", "thứ"),
    ("th\\?c", "thực"),
    ("th\\?i", "thời"),
    ("th\\?a", "thỏa"),
    ("th\\?ng", "thứng"),
    ("dang\\? ", "đang"),
    ("dang\\?c", "đang"),
    ("dang\\?", "đang"),
    ("Dang\\?", "Đang"),
    ("s\\?a", "sửa"),
    ("S\\?a", "Sửa"),
    ("s\\?a", "sửa"),
    ("tru?c", "trước"),
    ("Tru?c", "Trước"),
    ("trong", "trọng"),
    ("trong", "trọng"),
    ("cach\\?", "cách"),
    ("Cach\\?", "Cách"),
    ("g\\? ", "gừ"),
    ("g\\?a", "gờ"),
    ("g\\?i", "gởi"),
    ("g\\?p", "gặp"),
    ("h\\?ng", "hưởng"),
    ("h\\?a", "hở"),
    ("b\\?o", "bảo"),
    ("b\\?ng", "bưựng"),
    ("d\\?ng", "dừng"),
    ("d\\?i", "dời"),
    ("n\\?i", "nỗi"),
    ("n\\?p", "nạp"),
    ("m\\?c", "mức"),
    ("m\\?t", "một"),
    ("k\\?t", "kết"),
    ("k\\?a", "khóa"),
    ("t\\?i", "tới"),
    ("t\\?ng", "tứng"),
    ("v\\?i", "với"),
    ("c\\?a", "cửa"),
    ("ch\\? ", "chỉ"),
    ("ch\\?a", "chưa"),
    ("phu?c", "phước"),
    ("thu?c", "thuộc"),
    ("ngu?i", "người"),
    ("xung ??t", "xung đột"),
]

def fix_file(path: Path) -> bool:
    try:
        raw = path.read_bytes()
    except Exception as e:
        print(f"  SKIP (read error): {path} - {e}")
        return False

    # Try cp1252 first
    try:
        content = raw.decode(ORIGINAL_ENCODING)
    except UnicodeDecodeError:
        # Already UTF-8 or something else
        try:
            content = raw.decode("utf-8")
        except UnicodeDecodeError:
            print(f"  SKIP (unknown encoding): {path}")
            return False

    original = content
    modified = False
    for old, new in REPLACEMENTS:
        if old in content:
            content = content.replace(old, new)
            modified = True

    if modified and content != original:
        path.write_bytes(content.encode(TARGET_ENCODING))
        return True
    return False

def main():
    total = 0
    fixed = 0
    for path in BASE.rglob("*.ts"):
        total += 1
        if fix_file(path):
            print(f"  Fixed: {path.relative_to(BASE)}")
            fixed += 1
    for path in BASE.rglob("*.vue"):
        total += 1
        if fix_file(path):
            print(f"  Fixed: {path.relative_to(BASE)}")
            fixed += 1
    print(f"\nDone: {fixed}/{total} files fixed")

if __name__ == "__main__":
    main()
