"""nts.arc.i18n.resource.container.CustomizedI18NResourceContainers."""
from __future__ import annotations

from typing import Generic, TypeVar

from nts.arc.i18n.resource.container.i18n_resource_container import I18NResourceContainer
from nts.arc.i18n.resource.container.i18n_resource_item import I18NResourceItem
from nts.arc.i18n.resource.i18n_resource_type import I18NResourceType

T = TypeVar("T", bound=I18NResourceItem)


class CustomizedI18NResourceContainers(Generic[T]):
    def __init__(self) -> None:
        self._by_company: dict[str, I18NResourceContainer[T]] = {}

    @staticmethod
    def empty() -> "CustomizedI18NResourceContainers":
        return CustomizedI18NResourceContainers()

    def update(self, company_id: str, container: I18NResourceContainer[T]) -> None:
        self._by_company[company_id] = container

    def existsContainerOf(self, company_id: str) -> bool:  # noqa: N802
        return company_id in self._by_company


    def containerOf(self, company_id: str) -> I18NResourceContainer[T]:  # noqa: N802
        return self._by_company.get(company_id) or I18NResourceContainer.empty()  # type: ignore[return-value]


    def createContentsMapByClassId(self, class_id: str, company_id: str) -> dict[str, str]:  # noqa: N802
        return self.containerOf(company_id).createContentsMapByClassId(class_id)


    def createContentsMapByResourceType(  # noqa: N802
        self, resource_type: I18NResourceType, company_id: str
    ) -> dict[str, str]:
        return self.containerOf(company_id).createContentsMapByResourceType(resource_type)

