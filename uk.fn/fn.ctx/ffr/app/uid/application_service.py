from __future__ import annotations
from ffr.dom.uid.uid import UidDTO
from ffr.dom.uid.service import UidService
from ffr.dom.uid.repository import UidRepository

class UidApplicationService(UidService):
    def __init__(self, repo: UidRepository):
        self._repo = repo
    def load_items(self) -> list[UidDTO]:
        return self._repo.list_items()
    def update_item(self, item_id: str, value) -> UidDTO:
        existing = self._repo.get_item(item_id)
        item = UidDTO(id=item_id, name=existing.name if existing else item_id, value=value)
        self._repo.save_item(item)
        return item
