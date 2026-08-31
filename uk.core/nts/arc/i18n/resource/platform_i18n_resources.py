"""nts.arc.i18n.resource.PlatformI18nResources — in-memory i18n shell."""
from __future__ import annotations

from nts.arc.i18n.language_consts import LanguageConsts
from nts.arc.i18n.resource.container.i18n_resource_container import I18NResourceContainer
from nts.arc.i18n.resource.container.i18n_resources_repository import I18NResourcesRepository
from nts.arc.i18n.resource.i18n_resource_content_processor import I18NResourceContentProcessor
from nts.arc.i18n.resource.i18n_resources_customized import I18NResourcesCustomized
from nts.arc.i18n.resource.i18n_resources_default import I18NResourcesDefault
from nts.arc.i18n.resource.language_master_dto import LanguageMasterDto
from nts.arc.i18n.resource.language_master_repository import LanguageMasterRepository
from nts.arc.time.general_date_time import GeneralDateTime


class _EmptyRepo:
    def loadResourcesDefault(self, language_id: str) -> I18NResourceContainer:
        return I18NResourceContainer.empty()

    def loadResourcesEachCompanies(self, language_id: str):
        from nts.arc.i18n.resource.container.customized_i18n_resource_containers import (
            CustomizedI18NResourceContainers,
        )

        return CustomizedI18NResourceContainers.empty()


class _DefaultLangRepo:
    def getSystemLanguages(self) -> list[LanguageMasterDto]:
        return [
            LanguageMasterDto("ja", "ja", "日本語"),
            LanguageMasterDto("en", "en", "English"),
            LanguageMasterDto("vi", "vi", "Tiếng Việt"),
        ]


class PlatformI18nResources:
    def __init__(
        self,
        resources_repository: I18NResourcesRepository | None = None,
        language_repository: LanguageMasterRepository | None = None,
    ) -> None:
        self.defaultResources = I18NResourcesDefault()
        self.customizedResources = I18NResourcesCustomized()
        self.contentProcessor = I18NResourceContentProcessor(
            lambda rid: self.localize(rid) or rid
        )
        self.resourcesRepository = resources_repository or _EmptyRepo()
        self.languageRepository = language_repository or _DefaultLangRepo()
        self.serverStartTime: GeneralDateTime | None = None

    def initialize(self) -> None:
        language_ids = [dto.languageId for dto in self.languageRepository.getSystemLanguages()]
        if not language_ids:
            language_ids = [LanguageConsts.DEFAULT_LANGUAGE_ID]
        for language_id in language_ids:
            self._loadLanguage(language_id)
        self.serverStartTime = GeneralDateTime.now()

    def _loadLanguage(self, language_id: str) -> None:
        self.defaultResources.put(
            language_id, self.resourcesRepository.loadResourcesDefault(language_id)
        )
        self.customizedResources.put(
            language_id, self.resourcesRepository.loadResourcesEachCompanies(language_id)
        )

    def localize(self, resource_id: str, language_id: str | None = None) -> str | None:
        lang = language_id or LanguageConsts.DEFAULT_LANGUAGE_ID
        return self.defaultResources.getContent(lang, resource_id)

    def getRawContent(self, resource_id: str) -> str | None:  # noqa: N802
        return self.localize(resource_id)


    def getContent(self, resource_id: str, params: list[str] | None = None) -> str:  # noqa: N802
        raw = self.localize(resource_id) or resource_id
        return self.contentProcessor.process(LanguageConsts.DEFAULT_LANGUAGE_ID, raw, params)
