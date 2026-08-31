"""ffr.dom.order.FinancialOrder — FFR order aggregate root."""
from __future__ import annotations

from nts.arc.layer.dom.aggregate_root import AggregateRoot
from ffr.dom.order.order_id import OrderId
from ffr.dom.order.order_status import OrderStatus


class FinancialOrder(AggregateRoot):
    """金融オーダー — FN bounded context ffr DOM."""

    def __init__(self, id: OrderId, title: str, status: OrderStatus) -> None:
        super().__init__()
        self._id = id
        self._title = title
        self._status = status

    def getId(self) -> OrderId:
        return self._id

    def getTitle(self) -> str:
        return self._title

    def getStatus(self) -> OrderStatus:
        return self._status

    def submit(self) -> None:
        if self._status is not OrderStatus.DRAFT:
            raise IllegalStateError("only draft can submit")
        self._status = OrderStatus.SUBMITTED


class IllegalStateError(RuntimeError):
    pass
