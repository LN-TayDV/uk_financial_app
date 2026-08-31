from __future__ import annotations


class DomainError(Exception):
    def __init__(self, message: str, *, code: str = "DOMAIN_ERROR") -> None:
        super().__init__(message)
        self.message = message
        self.code = code


class InvariantViolation(DomainError):
    def __init__(self, message: str, *, code: str = "INVARIANT") -> None:
        super().__init__(message, code=code)
