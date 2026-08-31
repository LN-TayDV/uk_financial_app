"""application.web.navigation.dto.NavigationTreeDto."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any

from application.web.navigation.dto.navigation_group_dto import NavigationGroupDto
from application.web.navigation.dto.navigation_link_dto import NavigationLinkDto
from application.web.navigation.dto.navigation_master_dto import NavigationMasterDto
from application.web.navigation.dto.navigation_sub_group_dto import NavigationSubGroupDto


@dataclass(frozen=True, slots=True)
class NavigationTreeDto:
    masters: list[NavigationMasterDto]
    groups: list[NavigationGroupDto]
    subGroups: list[NavigationSubGroupDto]
    links: list[NavigationLinkDto]
    linksBySubGroup: dict[str, list[str]]

    def toDict(self) -> dict[str, Any]:
        return {
            "masters": [m.toDict() for m in self.masters],
            "groups": [g.toDict() for g in self.groups],
            "subGroups": [sg.toDict() for sg in self.subGroups],
            "links": [lnk.toDict() for lnk in self.links],
            "linksBySubGroup": self.linksBySubGroup,
        }
