from __future__ import annotations

from ffr.dom.sys.sys import SysConfigDTO
from ffr.dom.sys.repository import SysRepository


class InMemorySysRepository(SysRepository):
    def __init__(self):
        self._store: dict[str, SysConfigDTO] = {}

    def list_configs(self) -> list[SysConfigDTO]:
        return list(self._store.values())

    def get_config(self, code: str) -> SysConfigDTO | None:
        return self._store.get(code)

    def save_config(self, config: SysConfigDTO) -> None:
        self._store[config.code] = config
