from pathlib import Path
import hashlib
import json
from collections import Counter

root = Path(r"c:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.pr\financial-app\financial-app")
claude = root / ".claude"
cursor = root / ".cursor"

SKIP_PARTS = {"__MACOSX", "node_modules", ".git"}


def skip(p: Path) -> bool:
    if set(p.parts) & SKIP_PARTS:
        return True
    if p.name.startswith("._"):
        return True
    return False


def rel_files(base: Path):
    out = []
    for p in base.rglob("*"):
        if not p.is_file():
            continue
        if skip(p):
            continue
        try:
            rel = p.relative_to(base)
        except ValueError:
            continue
        out.append(rel)
    return out


def is_nested_cursor(rel: Path) -> bool:
    return len(rel.parts) >= 1 and rel.parts[0] == ".cursor"


def file_hash(p: Path) -> str:
    h = hashlib.md5()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


c_files = set(rel_files(claude))
k_files = set(rel_files(cursor))
c_content = {r for r in c_files if not is_nested_cursor(r)}
k_content = {r for r in k_files if not is_nested_cursor(r)}

only_c = sorted(c_content - k_content)
only_k = sorted(k_content - c_content)
both = sorted(c_content & k_content)

identical = []
claude_newer = []
cursor_newer = []
same_mtime_diff = []
for r in both:
    pc, pk = claude / r, cursor / r
    try:
        hc, hk = file_hash(pc), file_hash(pk)
    except OSError:
        continue
    if hc == hk:
        identical.append(str(r).replace("\\", "/"))
        continue
    mc, mk = pc.stat().st_mtime, pk.stat().st_mtime
    path = str(r).replace("\\", "/")
    if mc > mk + 1:
        claude_newer.append(path)
    elif mk > mc + 1:
        cursor_newer.append(path)
    else:
        same_mtime_diff.append(path)

print("=== COUNTS ===")
print(f"claude content files: {len(c_content)}")
print(f"cursor content files: {len(k_content)}")
print(f"only .claude: {len(only_c)}")
print(f"only .cursor: {len(only_k)}")
print(f"both: {len(both)}")
print(f"  identical: {len(identical)}")
print(f"  claude newer (diff): {len(claude_newer)}")
print(f"  cursor newer (diff): {len(cursor_newer)}")
print(f"  same mtime diff: {len(same_mtime_diff)}")
print(f"nested claude/.cursor files: {sum(1 for r in c_files if is_nested_cursor(r))}")
print(f"nested cursor/.cursor files: {sum(1 for r in k_files if is_nested_cursor(r))}")

keys = [
    "UniversalK-UI-Design-Constitution.md",
    "fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md",
    "agents/framework/quality/ui-research-standard.md",
]
print("\n=== KEY ===")
for k in keys:
    print(f"  {k}: claude={(claude / k).exists()} cursor={(cursor / k).exists()}")

top = Counter(str(r.parts[0]) if r.parts else "." for r in only_c)
print("\n=== only .claude by top dir ===")
for d, n in top.most_common(20):
    print(f"  {d}: {n}")

inv = {
    "only_claude": [str(r).replace("\\", "/") for r in only_c],
    "claude_newer": claude_newer,
    "cursor_newer": cursor_newer,
    "same_mtime_diff": same_mtime_diff,
    "identical_count": len(identical),
}
out = cursor / "_tools_merge" / "m1-inventory.json"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(inv, indent=2), encoding="utf-8")
print(f"\nWrote {out}")
print(f"claude_newer sample: {claude_newer[:15]}")
print(f"same_mtime_diff sample: {same_mtime_diff[:15]}")
