from __future__ import annotations

from ffr.dom.sys.sys import SysConfigDTO
from ffr.dom.sys.service import SysService
from ffr.dom.sys.repository import SysRepository


class SysApplicationService(SysService):
    def __init__(self, repo: SysRepository):
        self._repo = repo

    def load_configs(self) -> list[SysConfigDTO]:
        return self._repo.list_configs()

    def update_config(self, code: str, value) -> SysConfigDTO:
        existing = self._repo.get_config(code)
        cfg = SysConfigDTO(code=code, name=existing.name if existing else code, value=value)
        self._repo.save_config(cfg)
        return cfg
