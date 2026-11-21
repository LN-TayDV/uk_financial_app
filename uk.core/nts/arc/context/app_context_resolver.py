"""nts.arc.context.AppContextResolver — resolve UserContext from session/headers."""
from __future__ import annotations

from typing import Any, Mapping

from nts.arc.context.app_context import UserContext
from nts.arc.context.app_context_keys import AppContextKeys


class AppContextResolver:
    def __init__(self) -> None:
        raise TypeError("AppContextResolver is a static utility")

    @staticmethod
    def resolve(request: Any) -> UserContext:
        from_session = AppContextResolver._fromSession(request)
        if from_session is not None:
            return from_session
        from_headers = AppContextResolver._fromHeaders(request)
        if from_headers is not None:
            return from_headers
        return UserContext.guest()

    @staticmethod
    def resolveFromHeaders(headers: Mapping[str, str] | Any) -> UserContext:
        """Convenience for Django / ASGI header maps."""
        getter = getattr(headers, "get", None)
        if callable(getter):
            def _h(name: str) -> str | None:
                return AppContextResolver._trimToNull(getter(name))
        else:
            def _h(name: str) -> str | None:
                return None

        company_id = _h(AppContextKeys.HEADER_COMPANY_ID)
        employee_code = _h(AppContextKeys.HEADER_EMPLOYEE_CODE)
        logged_in_header = _h(AppContextKeys.HEADER_LOGGED_IN)
        if company_id is None and employee_code is None and logged_in_header is None:
            return UserContext.guest()

        guest = UserContext.guest()
        logged_in = AppContextResolver._parseLoggedIn(
            logged_in_header, company_id, employee_code
        )
        return UserContext(
            logged_in=logged_in,
            company_id=company_id or guest.company_id,
            company_code=_h(AppContextKeys.HEADER_COMPANY_CODE) or guest.company_code,
            employee_code=employee_code or guest.employee_code,
            contract_code=_h(AppContextKeys.HEADER_CONTRACT_CODE) or guest.contract_code,
            program_id=_h(AppContextKeys.HEADER_PROGRAM_ID) or guest.program_id,
            language_id=_h(AppContextKeys.HEADER_LANGUAGE_ID) or guest.language_id,
        )

    @staticmethod
    def _fromSession(request: Any) -> UserContext | None:
        session = None
        get_session = getattr(request, "get_session", None)
        if callable(get_session):
            try:
                session = get_session(False)
            except TypeError:
                session = get_session()
        if session is None:
            session = getattr(request, "session", None)
        if session is None:
            return None
        get_attr = getattr(session, "get", None) or getattr(session, "getAttribute", None)
        if not callable(get_attr):
            return None
        stored = get_attr(AppContextKeys.SESSION_USER_CONTEXT)
        if isinstance(stored, UserContext):
            return stored
        return None

    @staticmethod
    def _fromHeaders(request: Any) -> UserContext | None:
        headers = getattr(request, "headers", None)
        if headers is None:
            meta = getattr(request, "META", None)
            if isinstance(meta, Mapping):
                headers = {
                    AppContextKeys.HEADER_COMPANY_ID: meta.get("HTTP_X_COMPANY_ID"),
                    AppContextKeys.HEADER_COMPANY_CODE: meta.get("HTTP_X_COMPANY_CODE"),
                    AppContextKeys.HEADER_EMPLOYEE_CODE: meta.get("HTTP_X_EMPLOYEE_CODE"),
                    AppContextKeys.HEADER_CONTRACT_CODE: meta.get("HTTP_X_CONTRACT_CODE"),
                    AppContextKeys.HEADER_PROGRAM_ID: meta.get("HTTP_X_PROGRAM_ID"),
                    AppContextKeys.HEADER_LANGUAGE_ID: meta.get("HTTP_X_LANGUAGE_ID"),
                    AppContextKeys.HEADER_LOGGED_IN: meta.get("HTTP_X_ARC_LOGGED_IN"),
                }
            else:
                get_header = getattr(request, "getHeader", None) or getattr(request, "get_header", None)
                if not callable(get_header):
                    return None
                headers = {
                    AppContextKeys.HEADER_COMPANY_ID: get_header(AppContextKeys.HEADER_COMPANY_ID),
                    AppContextKeys.HEADER_COMPANY_CODE: get_header(AppContextKeys.HEADER_COMPANY_CODE),
                    AppContextKeys.HEADER_EMPLOYEE_CODE: get_header(AppContextKeys.HEADER_EMPLOYEE_CODE),
                    AppContextKeys.HEADER_CONTRACT_CODE: get_header(AppContextKeys.HEADER_CONTRACT_CODE),
                    AppContextKeys.HEADER_PROGRAM_ID: get_header(AppContextKeys.HEADER_PROGRAM_ID),
                    AppContextKeys.HEADER_LANGUAGE_ID: get_header(AppContextKeys.HEADER_LANGUAGE_ID),
                    AppContextKeys.HEADER_LOGGED_IN: get_header(AppContextKeys.HEADER_LOGGED_IN),
                }

        company_id = AppContextResolver._trimToNull(
            headers.get(AppContextKeys.HEADER_COMPANY_ID) if hasattr(headers, "get") else None
        )
        employee_code = AppContextResolver._trimToNull(
            headers.get(AppContextKeys.HEADER_EMPLOYEE_CODE) if hasattr(headers, "get") else None
        )
        logged_in_header = AppContextResolver._trimToNull(
            headers.get(AppContextKeys.HEADER_LOGGED_IN) if hasattr(headers, "get") else None
        )
        if company_id is None and employee_code is None and logged_in_header is None:
            return None

        guest = UserContext.guest()

        def _or(key: str, default: str) -> str:
            raw = headers.get(key) if hasattr(headers, "get") else None
            return AppContextResolver._trimToNull(raw) or default

        logged_in = AppContextResolver._parseLoggedIn(
            logged_in_header, company_id, employee_code
        )
        return UserContext(
            logged_in=logged_in,
            company_id=company_id or guest.company_id,
            company_code=_or(AppContextKeys.HEADER_COMPANY_CODE, guest.company_code),
            employee_code=employee_code or guest.employee_code,
            contract_code=_or(AppContextKeys.HEADER_CONTRACT_CODE, guest.contract_code),
            program_id=_or(AppContextKeys.HEADER_PROGRAM_ID, guest.program_id),
            language_id=_or(AppContextKeys.HEADER_LANGUAGE_ID, guest.language_id),
        )

    @staticmethod
    def _parseLoggedIn(
        logged_in_header: str | None, company_id: str | None, employee_code: str | None
    ) -> bool:
        if logged_in_header is not None:
            match logged_in_header.lower():
                case "true" | "1" | "yes" | "y":
                    return True
                case "false" | "0" | "no" | "n":
                    return False
                case _:
                    return True
        return company_id is not None or employee_code is not None

    @staticmethod
    def _trimToNull(value: Any) -> str | None:
        if value is None:
            return None
        trimmed = str(value).strip()
        return trimmed or None

    @staticmethod
    def bindToSession(session: Any, context: UserContext) -> None:
        if hasattr(session, "__setitem__"):
            session[AppContextKeys.SESSION_USER_CONTEXT] = context
            return
        set_attr = getattr(session, "setAttribute", None) or getattr(session, "set", None)
        if callable(set_attr):
            set_attr(AppContextKeys.SESSION_USER_CONTEXT, context)

    @staticmethod
    def unbindFromSession(session: Any) -> None:
        if hasattr(session, "pop"):
            session.pop(AppContextKeys.SESSION_USER_CONTEXT, None)
            return
        remove = getattr(session, "removeAttribute", None) or getattr(session, "pop", None)
        if callable(remove):
            try:
                remove(AppContextKeys.SESSION_USER_CONTEXT)
            except TypeError:
                remove(AppContextKeys.SESSION_USER_CONTEXT, None)

