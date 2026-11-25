"""application.web.navigation.programs.ProgramsManager — FE programs.json or static tree."""
from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path
from typing import Any


@dataclass(slots=True)
class Program:
    program_id: str
    web_app_id: str
    path: str
    p_path: str
    p_name: str | None = None

    def toDict(self) -> dict[str, Any]:
        return {
            "programId": self.program_id,
            "webAppId": self.web_app_id,
            "path": self.path,
            "pPath": self.p_path,
            "pName": self.p_name or self.program_id,
        }


_STATIC_TREE: list[dict[str, Any]] = [
    {
        "programId": "FUNC001A",
        "webAppId": "fn",
        "path": "fml/001/a",
        "pPath": "/view/fml/001/a",
        "pName": "FUNC-001",
    },
    {
        "programId": "CF001A",
        "webAppId": "fn",
        "path": "cf/001/a",
        "pPath": "/view/cf/001/a",
        "pName": "CF-001",
    },
    # Batch A screens (sync-derived programIds: remove '_' before variant)
    {
        "programId": "HOM001A",
        "webAppId": "fn",
        "path": "hom/001/a",
        "pPath": "/view/hom/001/a",
        "pName": "HOM-001",
    },
    {
        "programId": "SET003A",
        "webAppId": "fn",
        "path": "set/003/a",
        "pPath": "/view/set/003/a",
        "pName": "SET-003",
    },
    {
        "programId": "SET004A",
        "webAppId": "fn",
        "path": "set/004/a",
        "pPath": "/view/set/004/a",
        "pName": "SET-004",
    },
    {
        "programId": "SYS105A",
        "webAppId": "fn",
        "path": "sys/105/a",
        "pPath": "/view/sys/105/a",
        "pName": "SYS-105",
    },
    {
        "programId": "SYS106A",
        "webAppId": "fn",
        "path": "sys/106/a",
        "pPath": "/view/sys/106/a",
        "pName": "SYS-106",
    },
]


def _monorepoRoot() -> Path:
    # .../uk.core/application/web/navigation/programs/programs_manager.py
    # programs(0) navigation(1) web(2) application(3) uk.core(4) ROOT(5)
    return Path(__file__).resolve().parents[5]


def defaultProgramsJsonPath() -> Path:
    return (
        _monorepoRoot()
        / "uk.fn"
        / "fn.web"
        / "nts.uk.fn.web"
        / "src"
        / "main"
        / "webapp"
        / "view"
        / "_registry"
        / "programs.json"
    )


class ProgramsManager:
    def __init__(self, json_path: Path | None = None) -> None:
        self.json_path = json_path or defaultProgramsJsonPath()
        self._programs: list[Program] | None = None

    def load(self, *, force: bool = False) -> list[Program]:
        if self._programs is not None and not force:
            return self._programs
        if self.json_path.is_file():
            raw = json.loads(self.json_path.read_text(encoding="utf-8"))
            rows = raw.get("programs", raw if isinstance(raw, list) else [])
            self._programs = [
                Program(
                    program_id=str(row.get("programId") or row.get("pId") or ""),
                    web_app_id=str(row.get("webAppId") or row.get("appId") or "fn"),
                    path=str(row.get("path") or ""),
                    p_path=str(row.get("pPath") or ""),
                    p_name=row.get("pName") or row.get("programName"),
                )
                for row in rows
                if row.get("programId") or row.get("pId")
            ]
        else:
            self._programs = [
                Program(
                    program_id=r["programId"],
                    web_app_id=r["webAppId"],
                    path=r["path"],
                    p_path=r["pPath"],
                    p_name=r.get("pName"),
                )
                for r in _STATIC_TREE
            ]
        return self._programs

    def findall(self) -> list[dict[str, Any]]:
        return [p.toDict() for p in self.load()]

    def find(self, program_id: str) -> dict[str, Any] | None:
        for p in self.load():
            if p.program_id == program_id:
                return p.toDict()
        return None

    def tree(self) -> dict[str, Any]:
        programs = self.findall()
        by_app: dict[str, list[dict[str, Any]]] = {}
        for p in programs:
            by_app.setdefault(p["webAppId"], []).append(p)
        return {"apps": [{"webAppId": k, "programs": v} for k, v in sorted(by_app.items())]}
