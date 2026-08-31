"""nts.arc.i18n.resource.container.I18NResourcesRepository."""
from __future__ import annotations

from typing import Protocol, runtime_checkable

from nts.arc.i18n.resource.container.customized_i18n_resource_containers import (
    CustomizedI18NResourceContainers,
)
from nts.arc.i18n.resource.container.i18n_resource_container import I18NResourceContainer


@runtime_checkable
class I18NResourcesRepository(Protocol):
    def loadResourcesDefault(self, language_id: str) -> I18NResourceContainer: ...

    def loadResourcesEachCompanies(self, language_id: str) -> CustomizedI18NResourceContainers: ...
