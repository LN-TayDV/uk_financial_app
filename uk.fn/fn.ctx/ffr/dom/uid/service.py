from __future__ import annotations
from abc import ABC, abstractmethod
from ffr.dom.uid.uid import UidDTO

class UidService(ABC):
    @abstractmethod
    def load_items(self) -> list[UidDTO]: ...
    @abstractmethod
    def update_item(self, item_id: str, value) -> UidDTO: ...
