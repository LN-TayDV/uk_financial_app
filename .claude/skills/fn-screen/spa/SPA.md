# SPA — Hỗ trợ quyết định DN Việt Nam

> **Mở (xem):** [`spa.html`](./spa.html) — artifact build  
> **Sửa (SSOT):** [`_src/`](./_src/) → `_tools/build-spa.ps1` · xem [`_src/README.md`](./_src/README.md)  
> **Bản đồ repo:** [`../../STRUCTURE.md`](../../STRUCTURE.md)

## Design Language (bắt buộc trước khi sửa UI)

| Tài liệu | |
|----------|--|
| [`_shared/design-language/DESIGN-LANGUAGE-STANDARD.md`](./_shared/design-language/DESIGN-LANGUAGE-STANDARD.md) | Luật chung |
| [`_shared/design-language/UI-LANGUAGE-DICTIONARY.md`](./_shared/design-language/UI-LANGUAGE-DICTIONARY.md) | Dictionary |
| [`_shared/design-language/dictionary.json`](./_shared/design-language/dictionary.json) | Mapping máy |
| [`_shared/design-language/COMPONENT-STANDARD.md`](./_shared/design-language/COMPONENT-STANDARD.md) | Tên component |
| [`_shared/design-language/CONSISTENCY-SCAN-REPORT.md`](./_shared/design-language/CONSISTENCY-SCAN-REPORT.md) | Kết quả scan |

**Quy trình:** cập nhật dictionary → `python _shared/design-language/apply-and-scan.py` → sửa nhóm màn theo báo cáo.  
**Cấm:** dịch ad-hoc từng màn lệch dictionary.

## Truth / Presentation

| File | Vai trò |
|------|---------|
| `truth-layer/truth-store.js` | Domain data |
| `truth-layer/presentation-model.js` | Domain → VI (theo dictionary) |
| `truth-layer/bind-ui.js` | Banner + `#OBSERVE-00` |

## Điều hướng

```
spa.html#HOME-00      → Tình hình doanh nghiệp
spa.html#OBSERVE-00   → Hỗ trợ quyết định
```
