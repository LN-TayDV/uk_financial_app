# `_bundle` — Artifact mirror

File `decision-analytics-bundle.html` là **bản sao** của `spa.html` sau build.

```powershell
powershell -NoProfile -File ..\_tools\sync-spa-to-bundle.ps1
```

Không sửa bundle tay. Không regenerate từ 46 HTML rời (`_legacy`).
