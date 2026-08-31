# test-case-catalog — com-demo-001

> Nguồn test case agent — **không** tạo `*Test.java` ở Phase 0.

## TM-DP-01 — Datepicker

| # | Mô tả | Expected |
|---|-------|----------|
| D1 | Input `09/04/2026` | Valid, model `2026/04/09` |
| D2 | Popup đóng sau pick | Không mở lại programmatic focus |
| D3 | min/max error | Message dd/MM/yyyy |

## TM-GR-01 — Grid date

| # | Mô tả | Expected |
|---|-------|----------|
| D1 | Display `20240608` | `08/06/2024` |
| D2 | Store normalize `08/06/2024` | `20240608` |

Chạy: `vue-ui/src/vue/datepicker/test/*.test.ts`, `vue-ui/src/vue/tgrid/test/grid-date-format.test.ts`
