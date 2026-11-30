from __future__ import annotations
from abc import ABC, abstractmethod
from ffr.dom.sys.sys import SysConfigDTO

class SysRepository(ABC):
    @abstractmethod
    def list_configs(self) -> list[SysConfigDTO]: ...
    @abstractmethod
    def get_config(self, code: str) -> SysConfigDTO | None: ...
    @abstractmethod
    def save_config(self, config: SysConfigDTO) -> None: ...
