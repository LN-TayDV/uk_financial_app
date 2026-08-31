"""nts.arc.i18n.I18NText."""
from __future__ import annotations

from typing import Any, Optional

from nts.arc.i18n.i18n_resources import FallbackI18NResources, I18NResources
from nts.arc.i18n.id_i18n_text_parameter import IdI18NTextParameter
from nts.arc.i18n.raw_i18n_text_parameter import RawI18NTextParameter


class I18NText:
    _resources: I18NResources | None = None
    _FALLBACK = FallbackI18NResources()

    def __init__(self, main_text_id: str, parameters: list[Any]) -> None:
        self._mainTextId = main_text_id
        self.parameters = list(parameters)

    @property
    def mainTextId(self) -> str:
        return self._mainTextId

    @staticmethod
    def main(main_text_id: str) -> "I18NText.Builder":
        return I18NText.Builder(main_text_id)

    @classmethod
    def _getResources(cls) -> I18NResources:
        if cls._resources is None:
            try:
                from nts.arc.spring.bean_locator import BeanLocator

                found = BeanLocator.find(I18NResources)  # type: ignore[arg-type]
                cls._resources = found if found is not None else cls._FALLBACK
            except Exception:
                cls._resources = cls._FALLBACK
        return cls._resources

    @classmethod
    def setResources(cls, resources: I18NResources | None) -> None:
        cls._resources = resources

    @classmethod
    def getText(cls, resource_id: str, *params: str) -> str:
        if len(params) == 1 and isinstance(params[0], list):
            param_list: list[str] = params[0]  # type: ignore[assignment]
        else:
            param_list = list(params)
        result = cls._getResources().localize(resource_id, param_list)
        return result if result is not None else resource_id

    def buildMessage(self) -> str:
        texts = [p.getText() for p in self.parameters]
        result = self._getResources().localize(self.mainTextId, texts)
        return result if result is not None else "can not found message id"

    class Builder:
        def __init__(self, main_text_id: str) -> None:
            self._mainTextId = main_text_id
            self.parameters: list[Any] = []

        @property
        def mainTextId(self) -> str:
            return self._mainTextId

        def addId(self, id_: str) -> "I18NText.Builder":
            self.parameters.append(IdI18NTextParameter(id_))
            return self

        def addIds(self, *ids: str) -> "I18NText.Builder":
            for id_ in ids:
                self.addId(id_)
            return self

        def addRaw(self, value: Any) -> "I18NText.Builder":
            self.parameters.append(RawI18NTextParameter(value))
            return self

        def build(self) -> "I18NText":
            return I18NText(self.mainTextId, self.parameters)
