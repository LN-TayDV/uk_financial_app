# SET entity = id (random) + code (UI) — fleet

**Date:** 2026-08-09 · **Commit:** không

## Model
- `id` = `newEntityId()` (UUID/random) — PK; không hiện làm mã
- `code` = `nextBusinessCode()` zero-pad 5 — UI; nhãn = `codeLabel` domain
- Helper: `@common/screen` → `newEntityId`, `nextBusinessCode`

## Report

| screenId | codeLabel | pad | residual |
|----------|-----------|-----|----------|
| CF101_A | Mã tài khoản nguồn | 5 | — |
| CF102_A | Mã kịch bản | 5 | — |
| CF103_A | Mã TCTD | 5 | — |
| DATA101_A | Mã nguồn dữ liệu | 5 | — |
| DATA102_A | Mã mapping | 5 | + field Mã chỉ tiêu (`maNoiBo`) mnemonic |
| DATA103_A | (catalog cố định BCTC/NH…) | n/a | không CRUD Thêm; đã có code |
| CFO102_A | Mã covenant | 5 | — |
| CFO103_A | Mã TCTD | 5 | — |
| APAR101_A | Mã đối tác | 5 | — |
| FORM101_A | Mã biến số | 5 | + Token công thức `{Ten}` |
| SYS10x | — | — | không master list CRUD |

## Validate
Thêm → `id` random khác nhau; list+detail hiện `code` 00001…; sau lưu code readonly.
BE: chưa có API persist — TODO khi có port fn.ctx.
