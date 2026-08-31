"""nts.arc.context.AppContextKeys — session / header key constants."""
from __future__ import annotations


class AppContextKeys:
    SESSION_USER_CONTEXT = "nts.arc.context.UserContext"

    HEADER_LOGGED_IN = "X-Arc-Logged-In"
    HEADER_COMPANY_ID = "X-Company-Id"
    HEADER_COMPANY_CODE = "X-Company-Code"
    HEADER_EMPLOYEE_CODE = "X-Employee-Code"
    HEADER_CONTRACT_CODE = "X-Contract-Code"
    HEADER_PROGRAM_ID = "X-Program-Id"
    HEADER_LANGUAGE_ID = "X-Language-Id"
    HEADER_WEB_APP_ID = "X-Web-App-Id"

    def __init__(self) -> None:
        raise TypeError("AppContextKeys is a constants holder")
