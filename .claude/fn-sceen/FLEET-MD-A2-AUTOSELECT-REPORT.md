# List–Detail A2 + auto-select + control-by-meaning

**Date:** 2026-08-09 · **Commit:** không  
**SoT:** `15-component-selection-matrix` · `fn-component-selection` · CF-001 MD / CF-103 gold A2

## Validate CF-103

| Check | OK |
|-------|-----|
| Mở màn → dòng 1 selected + form B | ✅ `ensureListSelection` |
| List chỉ cột TCTD | ✅ |
| Loại hình = enum multi đóng | ✅ `nts-multi-checkbox` |
| Xóa đỏ `#actions` | ✅ |
| Xóa → select dòng còn lại; list rỗng → B empty | ✅ |
| CF-001 desk A1 không cắt cột | ✅ |

## Report

| screenId | A1/A2 | cột list | control | auto-select | residual |
|----------|-------|----------|---------|-------------|----------|
| CF103_A | A2 | TCTD | multi-checkbox loại hình | yes | enum đóng → check group |
| CF102_A | A2 | Tên + Mặc định | % ở detail | yes | — |
| CF101_A | A2 | NH + Số TK + Trạng thái | — | yes | — |
| CFO102_A | A2 | tên NH | ICR/% → form | yes | — |
| CFO103_A | A2 TCTD | tenTCTD | — | yes | roadmap tab |
| DATA101_A | A2 | kênh + trạng thái | list-box multi | yes | — |
| DATA102_A | A2 map | mã + nhãn | list-box multi pack | yes | pack-rules tab |
| FORM101_A | A2 | mã + tên | — | yes | — |
| APAR101_A | A2 hạn mức | đối tác | — | yes | aging tab |
| FORM001_A | A2 Main | # + tên + nhóm | — | yes | search Main |
| CF001_A | A1 desk / A2 accounts | **không cắt** | — | accounts gold | — |
| CF002_A | A1 | **không cắt** | — | — | — |
| CFO101/104 · DATA103 | N/A form-only | — | — | — | — |
