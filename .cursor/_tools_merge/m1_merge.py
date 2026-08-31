"""M1 merge: copy .claude unique + claude-newer into .cursor; flatten; purge junk."""
from __future__ import annotations

import json
import re
import shutil
from pathlib import Path

root = Path(r"c:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.pr\financial-app\financial-app")
claude = root / ".claude"
cursor = root / ".cursor"
archive = cursor / "archive" / "pre-merge"
inv_path = cursor / "_tools_merge" / "m1-inventory.json"
report: dict = {
    "copied_only_claude": [],
    "replaced_claude_newer": [],
    "skipped_settings": [],
    "flattened_rules": [],
    "purged": [],
    "errors": [],
}

SKIP_OVERWRITE = {"settings.local.json"}


def ensure_parent(p: Path) -> None:
    p.parent.mkdir(parents=True, exist_ok=True)


def copy_file(src: Path, dst: Path) -> None:
    ensure_parent(dst)
    shutil.copy2(src, dst)


inv = json.loads(inv_path.read_text(encoding="utf-8"))

# 1) only .claude → copy
for rel in inv["only_claude"]:
    src = claude / rel
    dst = cursor / rel
    if not src.is_file():
        report["errors"].append(f"missing src only_claude: {rel}")
        continue
    try:
        copy_file(src, dst)
        report["copied_only_claude"].append(rel)
    except OSError as e:
        report["errors"].append(f"copy {rel}: {e}")

# 2) claude newer → archive cursor then copy
for rel in inv["claude_newer"]:
    if Path(rel).name in SKIP_OVERWRITE or rel.replace("\\", "/") in SKIP_OVERWRITE:
        report["skipped_settings"].append(rel)
        continue
    src = claude / rel
    dst = cursor / rel
    if not src.is_file():
        report["errors"].append(f"missing src claude_newer: {rel}")
        continue
    try:
        if dst.is_file():
            arch = archive / rel
            ensure_parent(arch)
            shutil.copy2(dst, arch)
        copy_file(src, dst)
        report["replaced_claude_newer"].append(rel)
    except OSError as e:
        report["errors"].append(f"replace {rel}: {e}")

# 3) Flatten .cursor/.cursor/rules → .cursor/rules
nested_rules = cursor / ".cursor" / "rules"
rules_dst = cursor / "rules"
if nested_rules.is_dir():
    for p in nested_rules.rglob("*"):
        if not p.is_file():
            continue
        if p.name.startswith("._"):
            continue
        rel = p.relative_to(nested_rules)
        dst = rules_dst / rel
        ensure_parent(dst)
        if dst.exists():
            # keep existing .cursor/rules if present; archive nested
            arch = archive / "_nested_cursor_rules" / rel
            ensure_parent(arch)
            shutil.copy2(p, arch)
            report["flattened_rules"].append(f"archived nested (dst exists): {rel.as_posix()}")
        else:
            shutil.copy2(p, dst)
            report["flattened_rules"].append(f"moved: {rel.as_posix()}")

# Also flatten .claude/.cursor/rules if any unique
claude_nested_rules = claude / ".cursor" / "rules"
if claude_nested_rules.is_dir():
    for p in claude_nested_rules.rglob("*"):
        if not p.is_file() or p.name.startswith("._"):
            continue
        rel = p.relative_to(claude_nested_rules)
        dst = rules_dst / rel
        if dst.exists():
            continue
        ensure_parent(dst)
        shutil.copy2(p, dst)
        report["flattened_rules"].append(f"from claude nested: {rel.as_posix()}")

# 4) Purge __MACOSX and ._* under .cursor and leave note for .claude stub
for base in (cursor, claude):
    if not base.exists():
        continue
    for p in list(base.rglob("*")):
        try:
            if "__MACOSX" in p.parts:
                if p.is_file():
                    p.unlink()
                    report["purged"].append(str(p.relative_to(root)).replace("\\", "/"))
                continue
            if p.is_file() and p.name.startswith("._"):
                p.unlink()
                report["purged"].append(str(p.relative_to(root)).replace("\\", "/"))
        except OSError as e:
            report["errors"].append(f"purge {p}: {e}")

# Remove empty __MACOSX dirs
for base in (cursor, claude):
    if not base.exists():
        continue
    for p in sorted(base.rglob("__MACOSX"), reverse=True):
        try:
            if p.is_dir():
                shutil.rmtree(p, ignore_errors=True)
        except OSError:
            pass

# Remove nested .cursor/.cursor tree after flatten (archive whole)
nested_cursor = cursor / ".cursor"
if nested_cursor.is_dir():
    arch_root = archive / "_nested_cursor_dotcursor"
    if arch_root.exists():
        shutil.rmtree(arch_root, ignore_errors=True)
    shutil.copytree(nested_cursor, arch_root, dirs_exist_ok=True)
    shutil.rmtree(nested_cursor, ignore_errors=True)
    report["flattened_rules"].append("removed .cursor/.cursor after archive")

out = cursor / "_tools_merge" / "m1-merge-report.json"
out.write_text(json.dumps({
    **report,
    "counts": {
        "copied_only_claude": len(report["copied_only_claude"]),
        "replaced_claude_newer": len(report["replaced_claude_newer"]),
        "skipped_settings": len(report["skipped_settings"]),
        "flattened_rules": len(report["flattened_rules"]),
        "purged": len(report["purged"]),
        "errors": len(report["errors"]),
    },
}, indent=2), encoding="utf-8")
print(json.dumps(out.read_text(encoding="utf-8") and json.loads(out.read_text(encoding="utf-8"))["counts"], indent=2))
print("errors:", report["errors"][:10])
print("replaced:", report["replaced_claude_newer"])
print("Wrote", out)
