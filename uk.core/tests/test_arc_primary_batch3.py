from __future__ import annotations

import time

from nts.arc.diagnose.observability import ArcMdcKeys
from nts.arc.diagnose.stopwatch import Stopwatch
from nts.arc.error import ErrorMessageId, OptimisticLockException, ThrowableAnalyzer
from nts.arc.i18n.format import DateTimeFormatDef, DateTimeFormatProvider, DateTimeTranscoderJP
from nts.arc.web.app import WebAppId
from nts.arc.web.app_context_filter import AppContextFilter
from nts.arc.context.app_context_filter import AppContextFilter as ContextAppContextFilter


def test_stopwatch_elapsed_positive():
    sw = Stopwatch("batch3", True)
    sw.start()
    time.sleep(0.01)
    sw.stop()
    assert sw.getTotalElapsedNanos() > 0
    assert sw.elapsed() > 0


def test_optimistic_lock_exception_is_exception():
    assert issubclass(OptimisticLockException, Exception)
    ex = OptimisticLockException()
    assert "Msg_1528" in ex.getMessageId() or "Msg_1528" in ex.getMessage()


def test_datetime_transcoder_or_format_provider_basic():
    jp = DateTimeTranscoderJP()
    assert jp.format(DateTimeFormatDef.SHORT_YMD, "2024-1-2").replace("-", "/") == "2024/1/2"
    provider = DateTimeFormatProvider.get("ja")
    assert provider.format(DateTimeFormatDef.LONG_YMD, "2024-03-05") == "2024年3月5日"


def test_web_app_id_enum_constants():
    assert WebAppId.fn.name == "fn"
    assert WebAppId.com.name == "com"
    assert "in" in {m.name for m in WebAppId}


def test_error_message_id_and_throwable_analyzer_smoke():
    mid = ErrorMessageId("Msg_Test")
    biz = mid.toBusinessException()
    assert biz.getMessageId() == "Msg_Test"

    nested = RuntimeError("outer")
    nested.__cause__ = OptimisticLockException()
    found = ThrowableAnalyzer(nested).findByClass(OptimisticLockException)
    assert found is not None
    assert isinstance(found, OptimisticLockException)


def test_arc_mdc_keys_constants_exist():
    assert ArcMdcKeys.REQUEST_ID == "requestId"
    assert ArcMdcKeys.WEB_APP_ID == "webAppId"
    assert ArcMdcKeys.COMPANY_ID == "companyId"
    assert ArcMdcKeys.PROGRAM_ID == "programId"


def test_app_context_filter_still_reexports():
    assert AppContextFilter is ContextAppContextFilter
