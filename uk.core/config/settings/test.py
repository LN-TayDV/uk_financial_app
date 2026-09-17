from .base import *  # noqa: F403

DEBUG = False
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": ":memory:",
    }
}
PASSWORD_HASHERS = ["django.contrib.auth.hashers.MD5PasswordHasher"]
INSIGHT_STORE_PATH = ""  # memory-only in tests
SBIZ_STORE_PATH = ""  # memory-only in tests
INVOICE_STORE_PATH = ""  # memory-only in tests
CUSTOMER_STORE_PATH = ""  # memory-only in tests
