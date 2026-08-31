# SET layer — no search · table‖detail ngang · form thẳng

**Date:** 2026-08-09 · **Commit:** không  
**Rules:** `fn-fleet-gold-and-settings` · `fn-pair-table-chart-detail` · `fn-md-chrome-and-form-align`

## Validate

| Check | Result |
|-------|--------|
| SET `*-master-filters` / `listQuery` (101–103 inventory) | **0** |
| SET edit via `app-shell-dialog` | **0** |
| List+form → `app-master-detail-layout` + pane B `uk-app-form-row` | **OK** |
| CF-001 / CF-002 | **không regress** |

## Report — screenId | đổi | residual

| screenId | đổi | residual |
|----------|-----|----------|
| CF101_A | MD 400; bỏ search/modal; Sửa=pane B form-row | — |
| CF102_A | MD 400; bỏ search/modal; Sửa=pane B form-row | — |
| CF103_A | TCTD MD; biên độ form-row; bỏ search/modal | biên độ facet (non-MD) |
| CFO101_A | — | ADR matrix (không list MD) |
| CFO102_A | covenant MD; legal form-row; bỏ search/modal | — |
| CFO103_A | TCTD MD; bỏ search/modal | roadmap ADR table |
| CFO104_A | form-row; bỏ card | facet switch |
| DATA101_A | MD; bỏ search/modal | — |
| DATA102_A | map MD; bỏ search/modal | pack-rules tab |
| DATA103_A | form-row + gap 12 | — |
| FORM101_A | MD; bỏ search/modal | — |
| APAR101_A | hạn mức MD; bỏ search/modal | aging tab |
| FORM102_A | form-row; bỏ card | switch facets |
| SYS101–106 | form-row (104 = matrix only) | SYS104 matrix ADR |
| FORM001_A | — (Main catalog) | search library giữ — không SET |

## Smoke CF-102

1. Không khung tìm  
2. List trái ‖ form phải  
3. Chọn dòng → B đổi; Thêm → pane B; label/control thẳng  
