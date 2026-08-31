"""application.web.api — thin platform web services (Java class-name parity)."""
from __future__ import annotations

from application.web.advice import ArcServerErrorProblemDetails, WebExceptionHandler, errorBody, mapException
from application.web.api.hc_share_file_web_service import HcShareFileWebService
from application.web.api.image_editor_web_service import ImageEditorWebService
from application.web.api.jobs_router import enqueue, router as jobs_router
from application.web.api.language_change_web_service import LanguageChangeWebService
from application.web.api.navigation_router import NAV_TREE, router as navigation_router
from application.web.api.platform_compat_router import router as platform_compat_router
from application.web.api.server_time_web_service import ServerTimeWebService
from application.web.api.shr_infra_file_storage_web_service import ShrInfraFileStorageWebService
from application.web.navigation.programs import Program, ProgramsManager
from nts.arc.i18n import LanguageMasterDto, LanguageWebService
from nts.arc.layer.infra.file.storage import FileGate, StoredFileInfo
from nts.arc.task.webapi import AsyncTaskInfoWebService

__all__ = [
    "ArcServerErrorProblemDetails",
    "AsyncTaskInfoWebService",
    "FileGate",
    "HcShareFileWebService",
    "ImageEditorWebService",
    "LanguageChangeWebService",
    "LanguageMasterDto",
    "LanguageWebService",
    "NAV_TREE",
    "Program",
    "ProgramsManager",
    "ServerTimeWebService",
    "ShrInfraFileStorageWebService",
    "WebExceptionHandler",
    "enqueue",
    "error_body",
    "jobs_router",
    "map_exception",
    "navigation_router",
    "platform_compat_router",
]
