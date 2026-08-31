"""nts.arc.web.app.ResolvedWebAppRequest."""
from __future__ import annotations

from dataclasses import dataclass

from nts.arc.web.app.web_app_id import WebAppId
from nts.arc.web.app.web_app_route_type import WebAppRouteType


@dataclass(frozen=True, slots=True)
class ResolvedWebAppRequest:
    app_id: WebAppId
    web_app_name: str
    route_type: WebAppRouteType | None
    api_servlet_path: str | None
    view_resource_path: str | None
    path_rewritten: bool

    # Java record accessors
    def appId(self) -> WebAppId:  # noqa: N802
        return self.app_id

    def webAppName(self) -> str:  # noqa: N802
        return self.web_app_name

    def routeType(self) -> WebAppRouteType | None:  # noqa: N802
        return self.route_type

    def apiServletPath(self) -> str | None:  # noqa: N802
        return self.api_servlet_path

    def viewResourcePath(self) -> str | None:  # noqa: N802
        return self.view_resource_path

    def pathRewritten(self) -> bool:  # noqa: N802
        return self.path_rewritten

    @staticmethod
    def webApi(app_id: WebAppId, web_app_name: str, api_servlet_path: str) -> ResolvedWebAppRequest:
        return ResolvedWebAppRequest(
            app_id, web_app_name, WebAppRouteType.WEBAPI, api_servlet_path, None, True
        )

    @staticmethod
    def view(app_id: WebAppId, web_app_name: str, view_resource_path: str) -> ResolvedWebAppRequest:
        return ResolvedWebAppRequest(
            app_id, web_app_name, WebAppRouteType.VIEW, None, view_resource_path, False
        )

    @staticmethod
    def headerOnly(app_id: WebAppId, web_app_name: str) -> ResolvedWebAppRequest:
        return ResolvedWebAppRequest(app_id, web_app_name, None, None, None, False)

