from __future__ import annotations

from nts.arc.error import BusinessException
from nts.arc.layer.ws.exception import ServerBusinessError
from nts.arc.scoped import ArcScopedValues, ScopedContext
from nts.arc.security.csrf import CsrfProtectionFilter, NoCheck
from nts.arc.web.app import WebAppId, WebAppRoutingFilter, WebApps


def test_web_app_id_and_names():
    assert WebAppId.fn.name == "fn"
    assert WebApps.nameOf(WebAppId.fn) == "nts.uk.fn.web"
    assert WebApps.fromName("nts.uk.fn.web") is WebAppId.fn
    assert WebApps.fromId("FN") is WebAppId.fn


def test_scoped_context_set_get():
    ctx = ScopedContext()
    ctx.put("k", "v")
    assert ctx.get("k") == "v"

    def _inner() -> str:
        ArcScopedValues.boundRequestOrNull().put("a", 1)  # type: ignore[union-attr]
        return ArcScopedValues.boundRequestOrNull().get("a")  # type: ignore[union-attr]

    out = ArcScopedValues.callWith(ScopedContext(), ScopedContext(), None, None, _inner)
    assert out == 1


def test_csrf_nocheck_never_required():
    assert NoCheck().isCheckRequired(object()) is False
    filt = CsrfProtectionFilter()  # defaults to NoCheck
    called = {"ok": False}

    def nextHandler(_req):
        called["ok"] = True
        return {"status": 200}

    result = filt.process(type("R", (), {"headers": {}})(), nextHandler)
    assert called["ok"] is True
    assert result == {"status": 200}


def test_server_business_error_fields():
    ex = BusinessException(message_id="Msg_1", parameters=["a"], supplements={"x": 1})
    # Vietnamese-friendly raw message path
    ex_vi = BusinessException("Số dư không đủ.")
    err = ServerBusinessError(ex)
    assert err.isBusinessException is True
    assert err.message_id == "Msg_1"
    assert err.parameter_ids == ["a"]
    assert err.supplements == {"x": 1}
    assert err.getResponseStatus() == 200

    err_vi = ServerBusinessError(ex_vi)
    assert "không đủ" in err_vi.message.lower() or err_vi.message_id


def test_web_app_routing_filter_strip_prefix():
    assert (
        WebAppRoutingFilter.stripWebapiPrefix("/nts.uk.fn.web/webapi/foo/bar")
        == "/foo/bar"
    )
    assert WebAppRoutingFilter.stripWebapiPrefix("/nts.uk.fn.web/webapi") == "/"
    assert WebAppRoutingFilter.stripWebapiPrefix("/unknown/webapi/x") is None

    resolved = WebAppRoutingFilter.resolveWebAppFromPath(
        "/nts.uk.fn.web/webapi/cashflow/list"
    )
    assert resolved is not None
    assert resolved.app_id is WebAppId.fn
    assert resolved.api_servlet_path == "/cashflow/list"
