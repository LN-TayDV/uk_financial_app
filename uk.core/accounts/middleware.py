from __future__ import annotations


class CompanyContextMiddleware:
    """Read company / employee headers (Java AppContext parity)."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        company = request.headers.get("X-Company-Id") or request.META.get("HTTP_X_COMPANY_ID")
        employee = request.headers.get("X-Employee-Code") or request.META.get("HTTP_X_EMPLOYEE_CODE")
        logged = request.headers.get("X-Arc-Logged-In") or request.META.get("HTTP_X_ARC_LOGGED_IN")

        request.company_id = (company or "").strip() or None
        request.employee_code = (employee or "").strip() or None
        request.arc_logged_in = str(logged).lower() in {"1", "true", "yes"} if logged else False
        request.is_guest = not (request.user.is_authenticated if hasattr(request, "user") else False) and not request.arc_logged_in

        return self.get_response(request)
