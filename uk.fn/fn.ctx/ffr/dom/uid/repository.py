from __future__ import annotations
from abc import ABC, abstractmethod
from ffr.dom.uid.uid import UidDTO

class UidRepository(ABC):
    @abstractmethod
    def list_items(self) -> list[UidDTO]: ...
    @abstractmethod
    def get_item(self, item_id: str) -> UidDTO | None: ...
    @abstractmethod
    def save_item(self, item: UidDTO) -> None: ...
