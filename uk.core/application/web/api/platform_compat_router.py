"""application.web.api.platform_compat_router — arc language / time / filegate Ninja surface."""
from __future__ import annotations

from ninja import File, Router
from ninja.files import UploadedFile

from nts.arc.i18n.resource.web.webapi.language_web_service import LanguageWebService
from nts.arc.layer.infra.file.storage.file_gate import FileGate
from nts.arc.time import nowIso, todayIso

router = Router(tags=["platform-compat"])

_languages = LanguageWebService()
_file_gate = FileGate()


@router.post("/language/findall")
@router.get("/language/findall")
def languageFindall(request):
    rows = _languages.findall()
    return [
        {
            "code": r["languageCode"],
            "name": r["languageName"],
            "default": r["languageCode"] == "vi",
            **r,
        }
        for r in rows
    ]


@router.get("/server/time/today")
@router.post("/server/time/today")
def serverToday(request):
    return {"today": todayIso()}


@router.get("/server/time/now")
@router.post("/server/time/now")
def serverNow(request):
    return {"now": nowIso()}


@router.get("/i18n/{lang}")
@router.post("/i18n/{lang}")
def i18nStub(request, lang: str):
    return {
        "lang": lang,
        "messages": {
            "Com_Ok": "OK",
            "Com_Cancel": "Hủy",
            "Com_Save": "Lưu",
        },
    }


@router.post("/filegate/upload")
def filegateUpload(request, file: UploadedFile = File(None)):  # noqa: B008
    if file is None:
        return {"ok": True, "fileId": "stub-empty", "fileName": None}
    data = file.read()
    result = _file_gate.upload(
        data,
        file.name or "upload.bin",
        mime_type=getattr(file, "content_type", None) or "application/octet-stream",
    )
    return {
        "ok": True,
        "fileId": result["id"],
        "fileName": file.name,
        "size": len(data),
        "id": result["id"],
    }
