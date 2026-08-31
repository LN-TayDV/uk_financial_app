"""nts.arc.diagnose.rewrite.DynamicRewriteWebService."""
from __future__ import annotations

from nts.arc.diagnose.rewrite.dynamic_rewrite import DynamicRewrite

_REWRITE = DynamicRewrite()


class DynamicRewriteWebService:
    def put(self, from_path: str, to_path: str) -> dict[str, str]:
        _REWRITE.put(from_path, to_path)
        return {"from": from_path, "to": to_path}

    def resolve(self, path: str) -> dict[str, str]:
        return {"path": _REWRITE.resolve(path)}

    def clear(self) -> dict[str, str]:
        _REWRITE.clear()
        return {"status": "OK"}
