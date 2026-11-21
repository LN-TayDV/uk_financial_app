"""nts.arc.spring.boot.SecurityConfiguration — shell (CSRF via arc filter)."""
from __future__ import annotations


class SecurityConfiguration:
    """Java Spring Security config shell — business CSRF handled by CsrfProtectionFilter."""

    SESSION_STATELESS = True
    PERMIT_ALL_WEBAPI = True
