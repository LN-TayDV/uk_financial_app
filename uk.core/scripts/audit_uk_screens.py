#!/usr/bin/env python3
"""UK screen integration audit — Screen ID → registration → Vue → VM → program → route → navigation.

Usage:
    python uk.core/scripts/audit_uk_screens.py
    python uk.core/scripts/audit_uk_screens.py --json
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import Literal

Status = Literal["PASS", "WARN", "FAIL"]

# Repo root: …/financial-app/financial-app
ROOT = Path(__file__).resolve().parents[2]
FN_VIEW = ROOT / "uk.fn" / "fn.web" / "nts.uk.fn.web" / "src" / "main" / "webapp" / "view"
PROGRAMS_JSON = FN_VIEW / "_registry" / "programs.json"
ROUTING_GRAPH = (
    ROOT
    / "uk.vue"
    / "src"
    / "main"
    / "webapp"
    / "screen-runtime"
    / "types"
    / "routing-graph.generated.ts"
)
NAV_BUILDER = (
    ROOT
    / "uk.core"
    / "src"
    / "main"
    / "python"
    / "application"
    / "web"
    / "navigation"
    / "navigation_tree_builder.py"
)

# Minimum UK hub screens (master task scope)
KEY_SCREENS: dict[str, dict[str, str | None]] = {
    "HOME001_A": {"programId": "HOME001A", "warn_reason": None},
    "CFO001_A": {"programId": "CFO001A", "warn_reason": None},
    "CFO002_A": {"programId": "CFO002A", "warn_reason": None},
    "CF002_A": {"programId": "CF002A", "warn_reason": None},
    "DATA001_A": {"programId": "DATA001A", "warn_reason": None},
    "APAR001_A": {"programId": "APAR001A", "warn_reason": None},
    # G0 macro hub — prototype; navigation from HOME intentionally disabled
    "SIIF001_A": {
        "programId": "SIIF001A",
        "warn_reason": "G0/SIIF prototype - HOME links stay disabled by design",
    },
}


@dataclass
class CheckResult:
    name: str
    ok: bool
    detail: str = ""


@dataclass
class ScreenAudit:
    screen_id: str
    checks: list[CheckResult] = field(default_factory=list)
    expected_warn: str | None = None

    @property
    def status(self) -> Status:
        if any(not c.ok for c in self.checks):
            return "FAIL"
        if self.expected_warn:
            return "WARN"
        return "PASS"

    def to_dict(self) -> dict:
        return {
            "screenId": self.screen_id,
            "status": self.status,
            "expectedWarn": self.expected_warn,
            "checks": [{"name": c.name, "ok": c.ok, "detail": c.detail} for c in self.checks],
        }


def _screen_id_to_view_path(screen_id: str) -> str:
    """HOME001_A → home/001/a"""
    parts = screen_id.rsplit("_", 1)
    if len(parts) != 2:
        raise ValueError(f"Invalid screenId: {screen_id}")
    module, variant = parts
    m = re.match(r"^([A-Z]+)(\d+)$", module)
    if not m:
        raise ValueError(f"Cannot parse module from screenId: {screen_id}")
    area, num = m.group(1).lower(), m.group(2)
    return f"{area}/{num}/{variant.lower()}"


def _load_programs() -> dict[str, dict]:
    data = json.loads(PROGRAMS_JSON.read_text(encoding="utf-8"))
    return {p["programId"]: p for p in data["programs"]}


def _load_routing_screens() -> dict[str, dict]:
    text = ROUTING_GRAPH.read_text(encoding="utf-8")
    screens: dict[str, dict] = {}
    for m in re.finditer(
        r"\{\s*screenId:\s*'([^']+)',\s*path:\s*'([^']+)'[^}]+\}",
        text,
    ):
        block = m.group(0)
        sid, path = m.group(1), m.group(2)
        nav = re.search(r"navigable:\s*(true|false)", block)
        prog = re.search(r"programId:\s*'([^']+)'", block)
        screens[sid] = {
            "path": path,
            "navigable": nav.group(1) == "true" if nav else False,
            "programId": prog.group(1) if prog else None,
        }
    return screens


def _load_nav_program_ids() -> set[str]:
    text = NAV_BUILDER.read_text(encoding="utf-8")
    return set(re.findall(r'"([A-Z0-9]+A)":\s*\(', text))


def audit_screen(screen_id: str, program_id: str, warn_reason: str | None) -> ScreenAudit:
    audit = ScreenAudit(screen_id=screen_id, expected_warn=warn_reason)
    view_path = _screen_id_to_view_path(screen_id)
    screen_dir = FN_VIEW.joinpath(*view_path.split("/"))
    vm_glob = list(screen_dir.glob("*.a.vm.ts"))
    vue_file = screen_dir / "index.vue"

    programs = _load_programs()
    routing = _load_routing_screens()
    nav_ids = _load_nav_program_ids()

    # VM
    if vm_glob:
        vm_file = vm_glob[0]
        vm_text = vm_file.read_text(encoding="utf-8")
        has_bean = "@Bean(" in vm_text and "defineScreenRegistration" in vm_text
        audit.checks.append(
            CheckResult("vm", True, str(vm_file.relative_to(ROOT))),
        )
        audit.checks.append(
            CheckResult(
                "registration",
                has_bean,
                "defineScreenRegistration + @Bean" if has_bean else "missing @Bean/defineScreenRegistration",
            ),
        )
    else:
        audit.checks.append(CheckResult("vm", False, f"no *.a.vm.ts under {view_path}"))
        audit.checks.append(CheckResult("registration", False, "no VM"))

    # Vue
    audit.checks.append(
        CheckResult(
            "vue",
            vue_file.is_file(),
            str(vue_file.relative_to(ROOT)) if vue_file.is_file() else "missing index.vue",
        ),
    )
    if vue_file.is_file():
        vue_text = vue_file.read_text(encoding="utf-8")
        audit.checks.append(
            CheckResult(
                "vue_getModel",
                f"getModel('{screen_id}')" in vue_text,
                f"getModel('{screen_id}')",
            ),
        )

    # Program
    prog = programs.get(program_id)
    audit.checks.append(
        CheckResult(
            "program",
            prog is not None and prog.get("path") == view_path,
            f"{program_id} path={prog.get('path') if prog else 'MISSING'}",
        ),
    )

    # Routing
    route = routing.get(screen_id)
    route_ok = (
        route is not None
        and route.get("path") == view_path
        and route.get("navigable") is True
        and route.get("programId") == program_id
    )
    audit.checks.append(
        CheckResult(
            "routing",
            route_ok,
            f"navigable={route.get('navigable') if route else None} programId={route.get('programId') if route else None}",
        ),
    )

    # Navigation tree
    audit.checks.append(
        CheckResult(
            "navigation",
            program_id in nav_ids,
            f"{program_id} in navigation_tree_builder._PROGRAMS",
        ),
    )

    return audit


def run_audit() -> list[ScreenAudit]:
    return [
        audit_screen(sid, str(meta["programId"]), meta.get("warn_reason"))  # type: ignore[arg-type]
        for sid, meta in KEY_SCREENS.items()
    ]


def main() -> int:
    parser = argparse.ArgumentParser(description="UK screen integration audit")
    parser.add_argument("--json", action="store_true", help="JSON output")
    args = parser.parse_args()

    results = run_audit()
    if args.json:
        print(json.dumps([r.to_dict() for r in results], indent=2, ensure_ascii=False))
    else:
        print("=" * 44)
        print("UK SCREEN INTEGRATION AUDIT")
        print("=" * 44)
        for r in results:
            print(f"{r.screen_id:<12} {r.status}")
            for c in r.checks:
                if not c.ok:
                    print(f"  FAIL {c.name}: {c.detail}")
            if r.expected_warn and r.status != "FAIL":
                print(f"  WARN {r.expected_warn}")
        print("=" * 44)

    fail_count = sum(1 for r in results if r.status == "FAIL")
    return 1 if fail_count else 0


if __name__ == "__main__":
    sys.exit(main())
