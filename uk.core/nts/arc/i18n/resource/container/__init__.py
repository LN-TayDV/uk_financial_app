"""nts.arc.i18n.resource.container."""
from __future__ import annotations

from nts.arc.i18n.resource.container.customized_i18n_resource_containers import (
    CustomizedI18NResourceContainers,
)
from nts.arc.i18n.resource.container.i18n_resource_container import I18NResourceContainer
from nts.arc.i18n.resource.container.i18n_resource_item import I18NResourceItem
from nts.arc.i18n.resource.container.i18n_resources_repository import I18NResourcesRepository
from nts.arc.i18n.resource.container.message_resource_item import MessageResourceItem
from nts.arc.i18n.resource.container.program_resource_item import ProgramResourceItem

__all__ = [
    "CustomizedI18NResourceContainers",
    "I18NResourceContainer",
    "I18NResourceItem",
    "I18NResourcesRepository",
    "MessageResourceItem",
    "ProgramResourceItem",
]
