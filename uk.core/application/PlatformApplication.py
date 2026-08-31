"""
application.PlatformApplication — Java entry parity.

Runtime composition root = Django (`config` + `manage.py`).
This module documents the mapping; do not put business rules here.
"""

PLATFORM_NAME = "uk.fn.python"
SCAN_PACKAGES = (
    "nts.arc",
    "ffr",
    "func",
    "application",
)


class PlatformApplication:
    """Class-name parity with Java `application.PlatformApplication`.

    Java boots Spring; Python boots Django. Call :meth:`main` only as a
    documentation/entry hook — prefer ``manage.py`` / ASGI in real deploys.
    """

    @staticmethod
    def main(args: list[str] | None = None) -> None:
        # Django note: use `python manage.py runserver` (or gunicorn/uvicorn) instead
        # of SpringApplication.run. Kept for Java→Python class-name port parity.
        _ = args
        return None


if __name__ == "__main__":
    PlatformApplication.main()
