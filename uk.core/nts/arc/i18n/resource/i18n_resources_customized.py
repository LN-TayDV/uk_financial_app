"""nts.arc.i18n.resource.I18NResourcesCustomized."""
from __future__ import annotations

from nts.arc.i18n.language_consts import LanguageConsts
from nts.arc.i18n.resource.container.customized_i18n_resource_containers import (
    CustomizedI18NResourceContainers,
)
from nts.arc.i18n.resource.container.i18n_resource_container import I18NResourceContainer
from nts.arc.i18n.resource.i18n_resource_type import I18NResourceType
from nts.arc.time.general_date_time import GeneralDateTime


class I18NResourcesCustomized:
    def __init__(self) -> None:
        self._resources: dict[str, CustomizedI18NResourceContainers] = {}

    def getContent(self, company_id: str, language: str, resource_id: str) -> str | None:  # noqa: N802
        return self._containersFor(language).containerOf(company_id).getContentOptional(resource_id)


    def put(self, language_id: str, containers: CustomizedI18NResourceContainers) -> None:
        self._resources[language_id] = containers

    def update(self, language_id: str, company_id: str, new_container: I18NResourceContainer) -> None:
        containers = self._resources.get(language_id)
        if containers is None:
            containers = CustomizedI18NResourceContainers()
            self._resources[language_id] = containers
        containers.update(company_id, new_container)

    def createContentsMapByClassId(  # noqa: N802
        self, language_id: str, class_id: str, company_id: str
    ) -> dict[str, str]:
        return self._containersFor(language_id).createContentsMapByClassId(class_id, company_id)


    def createContentsMapByResourceType(  # noqa: N802
        self, language_id: str, company_id: str, resource_type: I18NResourceType
    ) -> dict[str, str]:
        return self._containersFor(language_id).createContentsMapByResourceType(resource_type, company_id)


    def requiresToUpdate(  # noqa: N802
        self, company_id: str, language_id: str, datetime_of_data_source: GeneralDateTime
    ) -> bool:
        if language_id not in self._resources:
            return True
        containers = self._resources[language_id]
        if not containers.existsContainerOf(company_id):
            return True
        last = containers.containerOf(company_id).getLastUpdatedAt()
        before = getattr(last, "before", None)
        if callable(before):
            return before(datetime_of_data_source)
        return str(last) < str(datetime_of_data_source)


    def _containersFor(self, language_id: str) -> CustomizedI18NResourceContainers:
        containers = self._resources.get(language_id)
        if containers is not None:
            return containers
        fallback = self._resources.get(LanguageConsts.DEFAULT_LANGUAGE_ID)
        return fallback if fallback is not None else CustomizedI18NResourceContainers.empty()
