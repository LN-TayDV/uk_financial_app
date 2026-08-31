"""sys.path: uk.core lib + uk.fn/fn.ctx packages (Django host lives in uk.core).

Wave 2+3 layout:
  uk.fn/fn.ctx/{ffr|func}/{dom|app|infra|ws|…}/…
Imports: ``ffr.dom…`` / ``func.ws…`` — sys.path root = ``uk.fn/fn.ctx``.
uk.core common lib still under ``uk.core/src/main/python``.
uk.fn/shr keeps ``nts/`` package root (unchanged).
"""
from __future__ import annotations

import sys
from pathlib import Path

_UK_CORE = Path(__file__).resolve().parent
_ROOT = _UK_CORE.parent
_UK_CORE_PY = _UK_CORE / "src" / "main" / "python"
_FN_CTX = _ROOT / "uk.fn" / "fn.ctx"
_FN_SHR = _ROOT / "uk.fn" / "shr"


def _insert(path: Path) -> None:
    if not path.is_dir():
        return
    s = str(path.resolve())
    if s in sys.path:
        sys.path.remove(s)
    sys.path.insert(0, s)


def _is_nts_package_root(path: Path) -> bool:
    return (path / "nts").is_dir()


def _discover_fn_ctx_roots() -> list[Path]:
    """Wave 3: single root uk.fn/fn.ctx → import ffr.* / func.*."""
    if not _FN_CTX.is_dir():
        return []
    roots: list[Path] = [_FN_CTX]
    # Backward-compat: leftover per-module nts/ or Maven python
    for legacy in sorted(_FN_CTX.glob("**/src/main/python")):
        if legacy.is_dir():
            roots.append(legacy)
    for module in sorted(_FN_CTX.glob("*/*/")):
        if module.is_dir() and _is_nts_package_root(module) and module.name.startswith("nts.uk.ctx"):
            roots.append(module)
    return roots


def _discover_shr_roots() -> list[Path]:
    if not _FN_SHR.is_dir():
        return []
    if _is_nts_package_root(_FN_SHR):
        return [_FN_SHR]
    legacy = _FN_SHR / "src" / "main" / "python"
    return [legacy] if legacy.is_dir() else []


def list_python_package_roots() -> list[Path]:
    """Ordered package roots (uk.core lib + FN + shr), excluding Django host."""
    roots: list[Path] = []
    if _UK_CORE_PY.is_dir():
        roots.append(_UK_CORE_PY)
    roots.extend(_discover_fn_ctx_roots())
    roots.extend(_discover_shr_roots())
    return roots


def setup() -> list[str]:
    """Insert host + package roots; return inserted absolute path strings."""
    _insert(_UK_CORE)
    _insert(_UK_CORE_PY)
    for root in _discover_fn_ctx_roots():
        _insert(root)
    for root in _discover_shr_roots():
        _insert(root)

    pkg_roots = list_python_package_roots()
    if len(pkg_roots) == 0:
        raise RuntimeError(
            "pathsetup: no Python package roots found "
            "(expected uk.core/src/main/python and uk.fn/fn.ctx)",
        )

    try:
        from nts.arc.bootstrap import ensureUkPythonPaths

        ensureUkPythonPaths()
    except ImportError:
        pass

    return [str(p.resolve()) for p in pkg_roots]
