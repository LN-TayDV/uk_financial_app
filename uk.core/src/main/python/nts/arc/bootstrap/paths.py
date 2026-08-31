"""Path bootstrap — uk.core + fn.ctx roots on sys.path."""
from __future__ import annotations

import sys
from pathlib import Path


def _repoRootFromHere() -> Path:
    # .../uk.core/src/main/python/nts/arc/bootstrap/paths.py
    # bootstrap(0) arc(1) nts(2) python(3) main(4) src(5) uk.core(6) ROOT(7)
    return Path(__file__).resolve().parents[7]


def _insert(path: Path, roots: list[str]) -> None:
    if not path.is_dir():
        return
    s = str(path.resolve())
    if s in sys.path:
        sys.path.remove(s)
    sys.path.insert(0, s)
    roots.append(s)


def _is_nts_package_root(path: Path) -> bool:
    return (path / "nts").is_dir()


def ensureUkPythonPaths(extra_roots: list[Path] | None = None) -> list[str]:
    """
    Ensure:
      - uk.core/src/main/python
      - uk.fn/fn.ctx (Wave 3 — packages ffr.* / func.*)
      - uk.fn/shr (nts/…)
    """
    root = _repoRootFromHere()
    inserted: list[str] = []

    _insert(root / "uk.core" / "src" / "main" / "python", inserted)

    ctx = root / "uk.fn" / "fn.ctx"
    _insert(ctx, inserted)
    if ctx.is_dir():
        for legacy in sorted(ctx.glob("**/src/main/python")):
            _insert(legacy, inserted)

    shr = root / "uk.fn" / "shr"
    if _is_nts_package_root(shr):
        _insert(shr, inserted)
    else:
        _insert(shr / "src" / "main" / "python", inserted)

    for extra in extra_roots or []:
        _insert(Path(extra), inserted)

    if len(inserted) == 0:
        raise RuntimeError("ensureUkPythonPaths: no package roots inserted")

    return inserted
