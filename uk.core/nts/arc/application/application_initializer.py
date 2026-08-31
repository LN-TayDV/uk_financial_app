"""nts.arc.application.ApplicationInitializer — Django-ready init shell."""
from __future__ import annotations

from threading import Thread
from typing import Iterable

from nts.arc.config.initialize_when_deploy import InitializeWhenDeploy


class ApplicationInitializer:
    def __init__(
        self,
        initialize_when_deploy_beans: Iterable[InitializeWhenDeploy] | None = None,
        arc_properties: object | None = None,
    ) -> None:
        self._beans = list(initialize_when_deploy_beans or [])
        self._arc_properties = arc_properties
        self._started = False

    def onApplicationEvent(self, event: object | None = None) -> None:
        if self._started:
            return
        self._started = True
        self.applyRuntimeFlags()

        def _run() -> None:
            for bean in self._beans:
                bean.initialize()

        Thread(target=_run, name="arc-app-init", daemon=True).start()

    def reinitialize(self) -> None:
        for bean in self._beans:
            bean.initialize()

    def applyRuntimeFlags(self) -> None:
        # Spring ArcProperties wiring omitted; Django settings may override later.
        return None

