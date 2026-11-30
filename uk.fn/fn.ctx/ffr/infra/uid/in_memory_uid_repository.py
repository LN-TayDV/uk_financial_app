from __future__ import annotations
from ffr.dom.uid.uid import UidDTO
from ffr.dom.uid.repository import UidRepository

class InMemoryUidRepository(UidRepository):
    def __init__(self):
        self._store: dict[str, UidDTO] = {}
    def list_items(self) -> list[UidDTO]:
        return list(self._store.values())
    def get_item(self, item_id: str) -> UidDTO | None:
        return self._store.get(item_id)
    def save_item(self, item: UidDTO) -> None:
        self._store[item.id] = item
