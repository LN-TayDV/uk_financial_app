#!/usr/bin/env python
"""Django CLI — composition root in uk.core. Domain: nts.arc + uk.fn/fn.ctx."""
import os
import sys


def main() -> None:
    import pathsetup

    pathsetup.setup()
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings.dev")
    from django.core.management import execute_from_command_line

    execute_from_command_line(sys.argv)


if __name__ == "__main__":
    main()
