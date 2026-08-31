"""nts.arc.i18n.resource.data.JpaI18NResourcesRepository — in-memory shell."""
from __future__ import annotations

from nts.arc.i18n.resource.container.customized_i18n_resource_containers import (
    CustomizedI18NResourceContainers,
)
from nts.arc.i18n.resource.container.i18n_resource_container import I18NResourceContainer


class JpaI18NResourcesRepository:
    def __init__(self) -> None:
        self._defaults: dict[str, I18NResourceContainer] = {}
        self._customized: dict[str, CustomizedI18NResourceContainers] = {}

    def loadResourcesDefault(self, language_id: str) -> I18NResourceContainer:  # noqa: N802
        return self._defaults.get(language_id) or I18NResourceContainer.empty()


    def loadResourcesEachCompanies(  # noqa: N802
        self, language_id: str
    ) -> CustomizedI18NResourceContainers:
        return self._customized.get(language_id) or CustomizedI18NResourceContainers.empty()

