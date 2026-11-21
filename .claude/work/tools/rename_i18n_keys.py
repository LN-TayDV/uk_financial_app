# -*- coding: utf-8 -*-
"""Chuẩn hoá key bundle i18n màn hình về quy ước bắt buộc.

Hai loại key, hai từ điển khác nhau (BE `i18n_screen_router`):

* **names**  — nhãn màn hình, key `{MOD}{NUM}{VAR}_{N}` (ví dụ `SYS101A_1`).
  Nguồn: `.claude/screens/{MOD}/{NUM}/{VAR}/i18n/{vi,en}.json`.
* **messages** — thông điệp dùng chung, key `Msg_N` (ví dụ `Msg_1`).
  Nguồn: `.claude/screens/_messages/{lang}.json`.

Tool này chỉ xử lý **names**: đổi key cũ (nhiều dạng khác nhau) sang
`{MOD}{NUM}{VAR}_{N}` theo đúng thứ tự tài liệu (vi.json quyết định thứ tự),
giữ nguyên giá trị và thứ tự dòng.

An toàn:
* ghi UTF-8 qua `io.open(..., encoding='utf-8')`, KHÔNG qua PowerShell;
* hỗ trợ nested bundle (`fields.*`, `messages.*`) — làm phẳng trước khi đánh số;
* giá trị trùng khớp một `Msg_N` được tách sang từ điển dùng chung (mặc định TẮT
  để tránh mất ngữ cảnh; bật bằng `--hoist-messages`);
* key đã đúng quy ước được giữ nguyên.

Usage:
  python .claude/work/tools/rename_i18n_keys.py            # dry-run
  python .claude/work/tools/rename_i18n_keys.py --apply    # ghi file
  python .claude/work/tools/rename_i18n_keys.py --apply --hoist-messages
  python .claude/work/tools/rename_i18n_keys.py --apply --map > map.json
"""
from __future__ import annotations

import argparse
import glob
import io
import json
import os
import re
import sys

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
SCREENS = os.path.join(REPO, ".claude", "screens")
MESSAGES = os.path.join(SCREENS, "_messages")

# Console Windows mặc định là cp1252 → in tiếng Việt bị UnicodeEncodeError.
for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass

META = ("screenId", "screenName", "$schema")
#: Key nhãn đã đúng quy ước `{MOD}{NUM}{VAR}_{N}` (hậu tố chữ cho biến thể phụ: `_13a`).
CONFORMING = re.compile(r"^[A-Z]{3}\d{3}[A-Z]_[1-9]\d*[a-z]?$")
#: Key message dùng chung `Msg_N`.
MESSAGE_ID = re.compile(r"^Msg_?\d+$|^Msg[A-Za-z]_\d+$")


def rel_of(path: str) -> str:
    return os.path.relpath(path, SCREENS).replace(os.sep, "/").rsplit("/i18n/", 1)[0]


def screen_id_of(rel: str) -> str:
    """`DAT/003/a` -> `DAT003A`.

    Variant (a/b/c/...) la bat buoc: `DAT003` se trung key giua 3 bien the.
    """
    parts = rel.split("/")
    return "".join(parts).upper()


def flatten(payload: dict, prefix: str = "") -> list[tuple[str, str]]:
    """Làm phẳng bundle lồng nhau thành cặp (key_phẳng, giá_trị) theo thứ tự tài liệu."""
    out: list[tuple[str, str]] = []
    for key, value in payload.items():
        if key in META:
            continue
        full = f"{prefix}.{key}" if prefix else key
        if isinstance(value, dict):
            out.extend(flatten(value, full))
        elif isinstance(value, str) and value:
            out.append((full, value))
    return out


def read_bundle(path: str) -> list[tuple[str, str]]:
    try:
        with io.open(path, encoding="utf-8") as handle:
            payload = json.load(handle)
    except (OSError, ValueError) as exc:
        print(f"ERR  {rel_of(path)}: {exc}", file=sys.stderr)
        return []
    if not isinstance(payload, dict):
        return []
    return flatten(payload)


def write_bundle(path: str, screen_id: str, pairs: list[tuple[str, str]]) -> None:
    """Ghi `{screenId, screenName?, ...nhãn}` với key đã sort, UTF-8, indent 2."""
    existing_name = None
    if os.path.isfile(path):
        try:
            with io.open(path, encoding="utf-8") as handle:
                old = json.load(handle)
            if isinstance(old.get("screenName"), str):
                existing_name = old["screenName"]
        except (OSError, ValueError):
            pass

    doc: dict[str, str] = {"screenId": screen_id}
    if existing_name:
        doc["screenName"] = existing_name
    for key, value in sorted(pairs):
        doc[key] = value

    with io.open(path, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(json.dumps(doc, ensure_ascii=False, indent=2))
        handle.write("\n")


def message_lookup(lang: str) -> dict[str, str]:
    path = os.path.join(MESSAGES, f"{lang}.json")
    try:
        with io.open(path, encoding="utf-8") as handle:
            payload = json.load(handle)
    except (OSError, ValueError):
        return {}
    return {v: k for k, v in payload.items() if isinstance(v, str)}


def load_screen(path: str) -> tuple[str, list[tuple[str, str]]]:
    return rel_of(path), read_bundle(path)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="ghi file (mặc định dry-run)")
    parser.add_argument(
        "--hoist-messages",
        action="store_true",
        help="giá trị trùng Msg_N: bỏ khỏi bundle màn, dùng key Msg_N thay thế",
    )
    parser.add_argument("--map", action="store_true", help="in map đổi key dạng JSON")
    args = parser.parse_args()

    paths = sorted(
        p
        for p in glob.glob(os.path.join(SCREENS, "*", "*", "*", "i18n", "vi.json"))
        if os.sep + "_messages" + os.sep not in p
    )

    mapping: dict[str, dict[str, str]] = {}
    hoisted: dict[tuple[str, str], str] = {}
    report: list[tuple[str, int, int]] = []
    errors: list[str] = []

    for vi_path in paths:
        rel = rel_of(vi_path)
        if rel.startswith("_"):
            continue
        screen_id = screen_id_of(rel)
        vi_pairs = read_bundle(vi_path)
        if not vi_pairs:
            errors.append(f"{rel}: bundle vi rỗng/không đọc được")
            continue

        en_path = os.path.join(SCREENS, rel, "i18n", "en.json")
        en_pairs = read_bundle(en_path) if os.path.isfile(en_path) else []
        en_values = dict(en_pairs)

        lookup_vi = message_lookup("vi")
        lookup_en = message_lookup("en")

        # Key cũ → key mới, theo thứ tự vi.
        old_keys = [k for k, _ in vi_pairs]
        rename: dict[str, str] = {}
        next_n = 1
        for old in old_keys:
            if CONFORMING.match(old):
                rename[old] = old
                continue
            while f"{screen_id}_{next_n}" in rename.values():
                next_n += 1
            rename[old] = f"{screen_id}_{next_n}"
            next_n += 1

        # Phát hiện trùng key mới (bundle đã đúng quy ước + bundle cũ).
        seen: dict[str, str] = {}
        for old, new in rename.items():
            if new in seen and seen[new] != old:
                errors.append(f"{rel}: key mới trùng nhau {new!r} ({seen[new]} / {old})")
            seen[new] = old

        new_vi: list[tuple[str, str]] = []
        new_en: list[tuple[str, str]] = []
        missing_en = 0
        for old, value in vi_pairs:
            new = rename[old]
            if CONFORMING.match(old) and old == new:
                new_vi.append((new, value))
            else:
                new_vi.append((new, value))

            en_value = en_values.get(old)
            if en_value is None:
                missing_en += 1
                en_value = value
            new_en.append((new, en_value))

            if args.hoist_messages:
                mv = lookup_vi.get(value)
                me = lookup_en.get(en_value)
                if mv and me:
                    hoisted[(rel, new)] = mv

        if args.hoist_messages:
            dropped = {new for _, new in hoisted if _ == ""}
            kept_vi = [(k, v) for k, v in new_vi if k not in dropped]
            kept_en = [(k, v) for k, v in new_en if k not in dropped]
            new_vi, new_en = kept_vi, kept_en

        mapping[rel] = rename
        renamed = sum(1 for o, n in rename.items() if o != n)
        report.append((rel, len(rename), renamed))

        if args.apply:
            if missing_en and not os.path.isfile(en_path):
                errors.append(f"{rel}: thiếu en.json")
            write_bundle(vi_path, screen_id, new_vi)
            if os.path.isfile(en_path) or new_en:
                write_bundle(en_path, screen_id, new_en)

    print(f"screens={len(report)}  keys_total={sum(r[1] for r in report)}  "
          f"renamed={sum(r[2] for r in report)}")
    for rel, total, renamed in report:
        flag = "" if renamed else "  (already conforming)"
        print(f"  {rel:22} keys={total:4}  renamed={renamed:4}{flag}")

    if errors:
        print("\nERRORS:")
        for err in errors:
            print(f"  ! {err}")

    if args.map:
        print("\n" + json.dumps(mapping, ensure_ascii=False, indent=2))

    print("\ndry-run — thêm --apply để ghi." if not args.apply else "\napplied.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())