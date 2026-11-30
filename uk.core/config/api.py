from __future__ import annotations

from ninja import NinjaAPI, Router
from ninja.errors import HttpError, ValidationError

from accounts.api import router as accounts_router
from application.web.api.i18n_screen_router import router as i18n_screen_router
from application.web.api.jobs_router import compat_router as jobs_compat_router
from application.web.api.jobs_router import router as jobs_router
from application.web.api.navigation_router import NAV_TREE
from application.web.api.navigation_router import router as core_router
from application.web.api.platform_compat_router import router as platform_router

# Bounded-context WS — routers only from ffr.ws / fml.ws (+ platform above)
from ffr.ws.apar import router as apar_router
from ffr.ws.cashflow import compat_router as cf_compat_router
from ffr.ws.cashflow import router as cashflow_router
from ffr.ws.datahub import router as datahub_router
from ffr.ws.setting import router as setting_router
from ffr.ws.decision import router as decision_router
from ffr.ws.cash_position import router as cash_position_router
from ffr.ws.bank_account import router as bank_account_router
from ffr.ws.cash_forecast import router as cash_forecast_router
from ffr.ws.b03_report import router as b03_report_router
from fml.ws.ai import router as ai_router
from fml.ws.cbm import router as cbm_router
from fml.ws.cfo import router as cfo_router
from fml.ws.customer import compat_router as customer_compat_router
from fml.ws.customer import router as customer_router
from fml.ws.econometrics import compat_router as econometrics_compat_router
from fml.ws.econometrics import router as econometrics_router
from fml.ws.formula import compat_router as formulas_compat_router
from fml.ws.formula import router as formulas_router
from fml.ws.governance import router as governance_router
from fml.ws.insight import compat_router as insight_compat_router
from fml.ws.insight import router as insight_router
from fml.ws.invoice import compat_router as invoice_compat_router
from fml.ws.invoice import router as invoice_router
from fml.ws.sbiz import compat_router as sbiz_compat_router
from fml.ws.sbiz import router as sbiz_router
from fml.ws.syssettings import router as sys_router
from fml.ws.dat.readiness_api import router as dat_readiness_router

api = NinjaAPI(
    title="UK FN API",
    version="1.0.0",
    urls_namespace="api",
    docs_url="/api/v1/docs",
    openapi_url="/api/v1/openapi.json",
)

health_router = Router(tags=["health"])


@health_router.get("/healthz")
def root_healthz(request):
    return {"status": "ok"}


@api.exception_handler(HttpError)
def on_http_error(request, exc: HttpError):
    message = exc.message
    if isinstance(message, dict):
        return api.create_response(request, message, status=exc.status_code)
    return api.create_response(
        request,
        {"code": "HTTP_ERROR", "message": str(message)},
        status=exc.status_code,
    )


@api.exception_handler(ValidationError)
def on_validation_error(request, exc: ValidationError):
    return api.create_response(
        request,
        {"code": "VALIDATION_ERROR", "message": "Dữ liệu không hợp lệ", "details": exc.errors},
        status=422,
    )


api.add_router("", health_router)
api.add_router("/api/v1", core_router)

api.add_router("/api/v1/auth", accounts_router)
api.add_router("/api/v1/sys", sys_router)
api.add_router("/api/v1/cf", cashflow_router)
api.add_router("/api/v1/settings", setting_router)
api.add_router("/api/v1/home", decision_router)
api.add_router("/api/v1/cashposition", cash_position_router)
api.add_router("/api/v1/bankaccount", bank_account_router)
api.add_router("/api/v1/cashforecast", cash_forecast_router)
api.add_router("/api/v1/b03report", b03_report_router)
api.add_router("/api/v1/data", datahub_router)
api.add_router("/api/v1/data", dat_readiness_router)
api.add_router("/api/v1/apar", apar_router)
api.add_router("/api/v1/cfo", cfo_router)
api.add_router("/api/v1/insight", insight_router)
api.add_router("/api/v1/formulas", formulas_router)
api.add_router("/api/v1/econometrics", econometrics_router)
api.add_router("/api/v1/governance", governance_router)
api.add_router("/api/v1/jobs", jobs_router)
api.add_router("/api/v1/ai", ai_router)
api.add_router("/api/v1/cbm", cbm_router)
api.add_router("/api/v1/sbiz", sbiz_router)
api.add_router("/api/v1/invoice", invoice_router)
api.add_router("/api/v1/customer", customer_router)

api.add_router("/nts.uk.fn.web/webapi/ctx/fml/insight", insight_compat_router)
api.add_router("/nts.uk.fn.web/webapi/ctx/fml/sbiz", sbiz_compat_router)
api.add_router("/nts.uk.fn.web/webapi/ctx/fml/invoice", invoice_compat_router)
api.add_router("/nts.uk.fn.web/webapi/ctx/fml/customer", customer_compat_router)
api.add_router("/nts.uk.fn.web/webapi/ctx/fml/formula", formulas_compat_router)
api.add_router("/nts.uk.fn.web/webapi/ctx/fml/econometrics", econometrics_compat_router)
api.add_router("/nts.uk.fn.web/webapi/ctx/ffr/cashflow", cf_compat_router)
api.add_router("/nts.uk.fn.web/webapi/ntscommons/arc/task/async", jobs_compat_router)
api.add_router("/nts.uk.fn.web/webapi/ntscommons/arc", platform_router)
# FE `loadI18nResources` chèn <script src="/{webApp}/webapi/i18n/resources/screen">
api.add_router("/nts.uk.fn.web/webapi/i18n", i18n_screen_router)

# Compat navigation (ProgramsManager parity) — separate routers (Ninja cannot dual-mount one instance)
nav_compat_fn = Router(tags=["navigation-compat"])
nav_compat_com = Router(tags=["navigation-compat-com"])


@nav_compat_fn.get("/navigation/tree")
@nav_compat_fn.post("/navigation/tree")
def compat_nav_fn(request):
    return NAV_TREE


@nav_compat_com.get("/navigation/tree")
@nav_compat_com.post("/navigation/tree")
def compat_nav_com(request):
    return NAV_TREE


api.add_router("/nts.uk.fn.web/webapi", nav_compat_fn)
# COM path fallback (legacy FE ajax('com') / multi-webapp stacks)
api.add_router("/nts.uk.com.web/webapi", nav_compat_com)
