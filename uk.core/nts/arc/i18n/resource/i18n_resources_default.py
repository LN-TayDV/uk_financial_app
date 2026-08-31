"""nts.arc.i18n.resource.I18NResourcesDefault."""
from __future__ import annotations

from nts.arc.i18n.language_consts import LanguageConsts
from nts.arc.i18n.resource.container.i18n_resource_container import I18NResourceContainer
from nts.arc.i18n.resource.i18n_resource_type import I18NResourceType


class I18NResourcesDefault:
    def __init__(self) -> None:
        self._resources: dict[str, I18NResourceContainer] = {}

    def hasLanguage(self, language_id: str) -> bool:  # noqa: N802
        return language_id in self._resources


    def getContent(self, language_id: str, resource_id: str) -> str | None:  # noqa: N802
        container = self._resources.get(language_id)
        if container is not None:
            localized = container.getContentOptional(resource_id)
            if localized is not None:
                return localized
        fallback = self._defaultContainer()
        return fallback.getContentOptional(resource_id) if fallback is not None else None


    def put(self, language_id: str, container: I18NResourceContainer) -> None:
        self._resources[language_id] = container

    def createContentsMapByResourceType(  # noqa: N802
        self, language_id: str, resource_type: I18NResourceType
    ) -> dict[str, str]:
        return self._resolve(language_id).createContentsMapByResourceType(resource_type)


    def createContentsMapByClassId(self, language_id: str, class_id: str) -> dict[str, str]:  # noqa: N802
        return self._resolve(language_id).createContentsMapByClassId(class_id)


    def _resolve(self, language_id: str) -> I18NResourceContainer:
        container = self._resources.get(language_id)
        if container is not None:
            return container
        fallback = self._defaultContainer()
        return fallback if fallback is not None else I18NResourceContainer.empty()

    def _defaultContainer(self) -> I18NResourceContainer | None:
        return self._resources.get(LanguageConsts.DEFAULT_LANGUAGE_ID)
