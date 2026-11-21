"""nts.arc.layer.infra.data.entity.type."""
from __future__ import annotations

from nts.arc.layer.infra.data.entity.type.general_date_time_to_db_converter import (
    GeneralDateTimeToDBConverter,
)
from nts.arc.layer.infra.data.entity.type.general_date_to_db_converter import GeneralDateToDBConverter

__all__ = ["GeneralDateToDBConverter", "GeneralDateTimeToDBConverter"]
