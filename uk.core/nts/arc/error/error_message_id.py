"""nts.arc.error.ErrorMessageId — message id → BusinessException factory."""
from __future__ import annotations

from dataclasses import dataclass

from nts.arc.error.business_exception import BusinessException


@dataclass(frozen=True, slots=True)
class ErrorMessageId:
    id: str

    def toBusinessException(self) -> BusinessException:  # noqa: N802
        return BusinessException(self.id)

