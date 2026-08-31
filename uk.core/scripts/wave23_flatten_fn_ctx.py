#!/usr/bin/env python3
"""Wave 2+3: rename module folders + flatten nts/uk/ctx/{bc}/{layer} → {bc}/{layer}.

Before: fn.ctx/func/func.dom/func/dom/...
After:  fn.ctx/func/dom/...
Imports become func.dom.* / ffr.* (rewritten separately).
"""
from __future__ import annotations

import re
import shutil
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1] if (Path(__file__).name == "wave23_flatten_fn_ctx.py") else Path.cwd()
# Allow running as: python script.py <repo>
if len(sys.argv) > 1:
    REPO = Path(sys.argv[1]).resolve()

FN_CTX = REPO / "uk.fn" / "fn.ctx"
MODULE_RE = re.compile(r"^nts\.uk\.ctx\.(ffr|func)\.(dom|app|infra|ws|pub|pubimp|ac)$")


def git_mv(src: Path, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    rel_src = src.relative_to(REPO).as_posix()
    rel_dest = dest.relative_to(REPO).as_posix()
    r = subprocess.run(
        ["git", "mv", rel_src, rel_dest],
        cwd=REPO,
        capture_output=True,
        text=True,
    )
    if r.returncode != 0:
        shutil.move(str(src), str(dest))
        subprocess.run(["git", "add", "-A", "--", rel_dest], cwd=REPO, check=False)


def remove_empty_tree(start: Path, stop_at: Path) -> None:
    cur = start
    stop = stop_at.resolve()
    while cur.resolve() != stop and stop in cur.resolve().parents or cur.resolve() == stop:
        if cur.resolve() == stop:
            break
        try:
            if any(cur.iterdir()):
                break
        except FileNotFoundError:
            break
        parent = cur.parent
        cur.rmdir()
        cur = parent


def flatten_one(module: Path, bc: str, layer: str) -> None:
    """nts.uk.ctx.{bc}.{layer}/nts/uk/ctx/{bc}/{layer}/* → {bc}/{layer}/*"""
    pkg = module / "nts" / "uk" / "ctx" / bc / layer
    if not pkg.is_dir():
        raise SystemExit(f"missing package dir: {pkg}")

    target = FN_CTX / bc / layer
    if target.exists():
        raise SystemExit(f"target exists: {target}")

    # Move package contents via temp rename of module → target then hoist
    # 1) rename module folder to layer name under bc/
    git_mv(module, target)

    # 2) package now at target/nts/uk/ctx/{bc}/{layer}
    pkg2 = target / "nts" / "uk" / "ctx" / bc / layer
    if not pkg2.is_dir():
        raise SystemExit(f"after rename missing {pkg2}")

    # Move each child of pkg2 up to target/
    for child in list(pkg2.iterdir()):
        dest = target / child.name
        if dest.exists():
            raise SystemExit(f"collision: {dest}")
        git_mv(child, dest)

    # Remove emptied nts/uk/ctx/... tree
    nts_root = target / "nts"
    if nts_root.exists():
        shutil.rmtree(nts_root)

    print(f"OK {bc}/{layer}")


def main() -> None:
    if not FN_CTX.is_dir():
        raise SystemExit(f"missing {FN_CTX}")

    jobs: list[tuple[Path, str, str]] = []
    for bc in ("ffr", "func"):
        bc_dir = FN_CTX / bc
        if not bc_dir.is_dir():
            continue
        for module in sorted(bc_dir.iterdir()):
            if not module.is_dir():
                continue
            m = MODULE_RE.match(module.name)
            if not m:
                print(f"SKIP unexpected dir: {module.relative_to(REPO)}")
                continue
            if m.group(1) != bc:
                raise SystemExit(f"bc mismatch: {module}")
            jobs.append((module, bc, m.group(2)))

    print(f"jobs={len(jobs)}")
    for module, bc, layer in jobs:
        flatten_one(module, bc, layer)

    # leftover old-style?
    left = list(FN_CTX.glob("**/nts/uk/ctx"))
    print(f"leftover nts/uk/ctx under fn.ctx: {len(left)}")
    for p in left:
        print(" ", p.relative_to(REPO))


if __name__ == "__main__":
    main()
