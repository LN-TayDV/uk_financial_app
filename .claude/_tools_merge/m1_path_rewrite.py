"""M1 path rewrite: .claude/ → .cursor/ in active docs. Skip archive/legacy deep."""
from __future__ import annotations

import re
from pathlib import Path

root = Path(r"c:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.pr\financial-app\financial-app")
cursor = root / ".cursor"

# Roots to rewrite
targets: list[Path] = [
    root / "AGENTS.md",
    root / "CLAUDE.md",
    cursor / "CONSOLIDATION.md",
]

SKIP_DIR_NAMES = {
    "archive",
    "legacy",
    "pre-merge",
    "_tools_merge",
    "node_modules",
    "__MACOSX",
    ".git",
}


def under_skip(p: Path) -> bool:
    return any(part in SKIP_DIR_NAMES for part in p.parts)


for sub in ("skills", "agents", "fn-sceen", "docs", "rules"):
    base = cursor / sub
    if not base.exists():
        continue
    for p in base.rglob("*"):
        if not p.is_file():
            continue
        if under_skip(p):
            continue
        if p.suffix.lower() not in {".md", ".mdc", ".yml", ".yaml", ".txt"}:
            continue
        targets.append(p)

# Also skills under cursor that are SKILL.md already included

pattern = re.compile(r"(?<!\.)\.claude/")
# Avoid turning already-.cursor paths; also fix historical "`.claude/" mentions

changed = []
rewrites = 0
for path in targets:
    if not path.is_file():
        continue
    try:
        text = path.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError):
        try:
            text = path.read_text(encoding="utf-8-sig")
        except OSError:
            continue
    new, n = pattern.subn(".cursor/", text)
    # Also bare path prefixes in backticks/lists without leading dot issues: "`.claude/`" already handled
    # Fix double .cursor/.cursor/ if any created from ".cursor/.claude/" weirdness — shouldn't
    new2 = new.replace(".cursor/.cursor/", ".cursor/")
    if new2 != text:
        path.write_text(new2, encoding="utf-8")
        changed.append(str(path.relative_to(root)).replace("\\", "/"))
        rewrites += n

report = root / ".cursor" / "_tools_merge" / "m1-path-rewrite.json"
import json

report.write_text(
    json.dumps({"files_changed": len(changed), "rewrite_hits": rewrites, "sample": changed[:40]}, indent=2),
    encoding="utf-8",
)
print(f"files_changed={len(changed)} rewrite_hits={rewrites}")
print("sample:", changed[:20])
