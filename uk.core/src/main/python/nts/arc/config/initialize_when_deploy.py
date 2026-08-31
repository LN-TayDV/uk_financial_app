"""nts.arc.config.InitializeWhenDeploy — deploy-time init hook."""
from __future__ import annotations

from typing import Protocol, runtime_checkable


@runtime_checkable
class InitializeWhenDeploy(Protocol):
    def initialize(self) -> None: ...
