"""nts.arc.diagnose.observability.ArcMdcKeys."""
from __future__ import annotations


class ArcMdcKeys:
    REQUEST_ID = "requestId"
    WEB_APP_ID = "webAppId"
    COMPANY_ID = "companyId"
    PROGRAM_ID = "programId"

    def __init__(self) -> None:
        raise TypeError("ArcMdcKeys is a constants holder")
