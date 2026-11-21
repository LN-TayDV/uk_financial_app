"""nts.arc.context.AppContext — request-scoped identity (Java parity)."""
from __future__ import annotations

from contextvars import ContextVar, Token
from dataclasses import dataclass, field
from typing import Any, Callable, TypeVar

from nts.arc.constants.default_setting_keys import DefaultSettingKeys
from nts.arc.i18n.language_consts import LanguageConsts

T = TypeVar("T")


@dataclass(frozen=True, slots=True)
class UserContext:
    """Java: AppContext.UserContext record."""

    logged_in: bool
    company_id: str
    company_code: str
    employee_code: str
    contract_code: str
    program_id: str
    language_id: str

    @staticmethod
    def guest() -> UserContext:
        return UserContext(
            logged_in=False,
            company_id=DefaultSettingKeys.COMPANY_ID,
            company_code=LanguageConsts.GUEST_COMPANY_CODE,
            employee_code="",
            contract_code=DefaultSettingKeys.CONTRACT_CODE,
            program_id=LanguageConsts.GUEST_PROGRAM_ID,
            language_id=LanguageConsts.DEFAULT_LANGUAGE_ID,
        )

    # Java record accessors (camelCase aliases)
    def loggedIn(self) -> bool:  # noqa: N802
        return self.logged_in

    def companyId(self) -> str:  # noqa: N802
        return self.company_id

    def companyCode(self) -> str:  # noqa: N802
        return self.company_code

    def employeeCode(self) -> str:  # noqa: N802
        return self.employee_code

    def contractCode(self) -> str:  # noqa: N802
        return self.contract_code

    def programId(self) -> str:  # noqa: N802
        return self.program_id

    def languageId(self) -> str:  # noqa: N802
        return self.language_id


@dataclass(slots=True)
class CompanyContext:
    """Django/header helper (not a Java context type; kept for existing middleware)."""

    company_id: str | None = None
    org_tax_id: str | None = None


@dataclass(slots=True)
class BoundAppContext:
    """Request-bound snapshot used by get_context / setContext(compat)."""

    user: UserContext = field(default_factory=UserContext.guest)
    company: CompanyContext = field(default_factory=CompanyContext)
    request_id: str | None = None
    language: str = "vi"

    @property
    def isGuest(self) -> bool:
        return not self.user.logged_in


_BOUND: ContextVar[BoundAppContext | None] = ContextVar("nts_arc_bound_app_context", default=None)


class AppContext:
    """Java: nts.arc.context.AppContext — static facade over ArcScopedValues."""

    UserContext = UserContext

    def __init__(self) -> None:
        raise TypeError("AppContext is a static utility")

    @staticmethod
    def user() -> UserContext:
        from nts.arc.scoped.arc_scoped_values import ArcScopedValues

        return ArcScopedValues.userOrGuest()

    @staticmethod
    def hasLoggedIn() -> bool:
        return AppContext.user().logged_in

    @staticmethod
    def runWith(context: UserContext | None, action: Callable[[], None]) -> None:
        from nts.arc.scoped.arc_scoped_values import ArcScopedValues

        ArcScopedValues.runWithUser(context, action)

    @staticmethod
    def callWith(context: UserContext | None, action: Callable[[], T]) -> T:
        from nts.arc.scoped.arc_scoped_values import ArcScopedValues

        return ArcScopedValues.callWithUser(context, action)

    @staticmethod
    def bindToSession(session: Any, context: UserContext) -> None:
        from nts.arc.context.app_context_resolver import AppContextResolver

        AppContextResolver.bindToSession(session, context)

    @staticmethod
    def unbindFromSession(session: Any) -> None:
        from nts.arc.context.app_context_resolver import AppContextResolver

        AppContextResolver.unbindFromSession(session)

def getContext() -> BoundAppContext:
    bound = _BOUND.get()
    if bound is not None:
        return bound
    user = AppContext.user()
    return BoundAppContext(
        user=user,
        company=CompanyContext(company_id=user.company_id, org_tax_id=user.company_id),
        language=user.language_id or "vi",
    )


def setContext(ctx: BoundAppContext) -> Token:
    return _BOUND.set(ctx)


def clearContext(token: Token | None = None) -> None:
    if token is not None:
        _BOUND.reset(token)
    else:
        _BOUND.set(None)
