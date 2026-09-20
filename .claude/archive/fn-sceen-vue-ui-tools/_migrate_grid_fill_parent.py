"""Remove :rows / low height from nts-grid-list / nts-t-grid (line-based, >-safe)."""
from __future__ import annotations

from pathlib import Path

ROOT = Path(
    r"c:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.pr"
    r"\financial-app\financial-app\uk.fn\fn.web\nts.uk.fn.web\src\main\webapp\view"
)


def fix_doubled_newlines(text: str) -> str:
    lines = text.split("\n")
    if len(lines) < 40:
        return text
    sample = lines[:80]
    alt = sum(
        1
        for i in range(0, min(len(sample) - 1, 60), 2)
        if sample[i].strip() and not sample[i + 1].strip()
    )
    if alt < 20:
        return text
    out: list[str] = []
    i = 0
    while i < len(lines):
        out.append(lines[i])
        if i + 1 < len(lines) and lines[i].strip() and not lines[i + 1].strip():
            if i + 2 < len(lines) and not lines[i + 2].strip():
                out.append("")
                i += 3
                continue
            i += 2
            continue
        i += 1
    return "\n".join(out)


def should_drop_attr_line(line: str) -> bool:
    stripped = line.strip()
    if stripped.startswith(":rows=") or stripped.startswith("rows="):
        return True
    for prefix in (":height=", "height="):
        if not stripped.startswith(prefix):
            continue
        rest = stripped[len(prefix) :]
        if len(rest) >= 2 and rest[0] in "\"'" and rest[-1] == rest[0]:
            inner = rest[1:-1]
            if inner.isdigit() and int(inner) < 390:
                return True
    return False


def is_grid_open(line: str) -> bool:
    s = line.lstrip().lower()
    return s.startswith("<nts-grid-list") or s.startswith("<nts-t-grid")


def is_grid_close_line(line: str) -> bool:
    s = line.strip()
    if s in (">", "/>"):
        return True
    if s.endswith("/>"):
        return True
    if s.startswith("</nts-grid-list") or s.startswith("</nts-t-grid"):
        return True
    return False


def migrate(text: str) -> str:
    text = fix_doubled_newlines(text)
    lines = text.split("\n")
    out: list[str] = []
    in_grid = False
    for line in lines:
        if not in_grid:
            if is_grid_open(line):
                in_grid = True
                if not should_drop_attr_line(line):
                    out.append(line)
                if is_grid_close_line(line) or line.rstrip().endswith("/>"):
                    in_grid = False
                continue
            out.append(line)
            continue

        if not should_drop_attr_line(line):
            out.append(line)
        if is_grid_close_line(line):
            in_grid = False

    return "\n".join(out)


def main() -> None:
    changed: list[str] = []
    for f in ROOT.rglob("*.vue"):
        raw = f.read_text(encoding="utf-8")
        if "nts-grid-list" not in raw and "nts-t-grid" not in raw:
            continue
        new = migrate(raw)
        if new != raw:
            if raw.startswith("\ufeff") and not new.startswith("\ufeff"):
                new = "\ufeff" + new.lstrip("\ufeff")
            f.write_text(new, encoding="utf-8", newline="\n")
            changed.append(str(f.relative_to(ROOT)))
    print(f"changed {len(changed)} files")
    for c in changed:
        print(c)


if __name__ == "__main__":
    main()
