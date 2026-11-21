# -*- coding: utf-8 -*-
"""Detect + repair double-encoded (mojibake) UTF-8 text files.

Cause: valid UTF-8 bytes were decoded as a single-byte Windows codepage
(CP1252 / ISO-8859-1 with C1 passthrough) and then re-encoded as UTF-8.
Typical markers in the damaged file: 'Ã' + char, 'â€', 'Ä‘', 'Â ', 'á»', 'Æ‘'.

Repair:  text.encode('latin-1').decode('utf-8')
(latin-1 is byte-exact 0x00-0xFF, so it round-trips the original bytes.)

Usage:
  python _detect_mojibake.py <dir> [<dir> ...]          # report only
  python _detect_mojibake.py --fix <dir> [<dir> ...]    # report + rewrite in place
"""
import io
import os
import sys

MARKERS = ["\u00c3", "\u00e2\u20ac", "\u00c4\u0091", "\u00c2\u00a0", "\u00e1\u00bb",
           "\u00c6\u0091", "\u00e1\u00ba", "\u00c4\u0093", "\u00c2\u00b7"]
SELF = os.path.abspath(__file__)


def marker_count(text):
    return sum(text.count(m) for m in MARKERS)


def repair(text):
    """Return (repaired_text, ok). ok=False when not safely repairable."""
    try:
        raw = text.encode("latin-1", errors="strict")
    except UnicodeEncodeError:
        return None, False
    try:
        fixed = raw.decode("utf-8", errors="strict")
    except UnicodeDecodeError:
        return None, False
    # Guard: repair must reduce damage, never invent text
    if marker_count(fixed) >= marker_count(text):
        return None, False
    if "\ufffd" in fixed:
        return None, False
    return fixed, True


def walk(base):
    for dirpath, dirnames, filenames in os.walk(base):
        dirnames[:] = [d for d in dirnames
                       if d not in ("node_modules", ".git", "worktrees", "__pycache__")]
        for fn in filenames:
            if fn.lower().endswith((".md", ".py", ".json", ".txt")):
                yield os.path.join(dirpath, fn)


def main():
    args = sys.argv[1:]
    do_fix = False
    if args and args[0] == "--fix":
        do_fix = True
        args = args[1:]

    report = []
    for base in args:
        for path in walk(base):
            if os.path.abspath(path) == SELF:
                continue
            try:
                with io.open(path, "r", encoding="utf-8", errors="strict") as f:
                    text = f.read()
            except (UnicodeDecodeError, OSError):
                continue
            n = marker_count(text)
            if n < 3:
                continue
            fixed, ok = repair(text)
            report.append((path, n, ok, fixed))

    report.sort(key=lambda r: -r[1])
    root = os.path.abspath(os.path.join(os.path.dirname(SELF), "..", "..", ".."))
    for path, n, ok, _ in report:
        rel = os.path.relpath(path, root)
        print(f"{'REPAIRABLE' if ok else 'UNREPAIRABLE':12} {n:6}  {rel}")

    fixable = [r for r in report if r[2]]
    print(f"\nTOTAL={len(report)}  repairable={len(fixable)}  "
          f"unrepairable={len(report) - len(fixable)}")

    if do_fix and fixable:
        print("\n-- applying fixes --")
        for path, n, ok, fixed in fixable:
            with io.open(path, "w", encoding="utf-8", newline="") as f:
                f.write(fixed)
            print(f"  fixed {os.path.relpath(path, root)}")


if __name__ == "__main__":
    main()