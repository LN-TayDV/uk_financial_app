from __future__ import annotations
from abc import ABC, abstractmethod
from ffr.dom.sys.sys import SysConfigDTO

class SysService(ABC):
    @abstractmethod
    def load_configs(self) -> list[SysConfigDTO]: ...
    @abstractmethod
    def update_config(self, code: str, value) -> SysConfigDTO: ...
