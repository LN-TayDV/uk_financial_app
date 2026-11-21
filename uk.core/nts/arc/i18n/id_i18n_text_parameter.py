"""nts.arc.i18n.IdI18NTextParameter."""
from __future__ import annotations


class IdI18NTextParameter:
    def __init__(self, id_: str) -> None:
        self.id = id_

    def getText(self) -> str:
        from nts.arc.i18n.i18n_text import I18NText

        return I18NText.getText(self.id)
