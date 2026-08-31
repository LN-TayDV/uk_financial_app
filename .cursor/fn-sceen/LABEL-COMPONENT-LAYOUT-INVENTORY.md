# Label → Component layout inventory

Scope: Dòng tiền · Công nợ · Phân tích CFO · Nguồn dữ liệu · Chốt số & tuân thủ · Hệ thống.

## Decision rule

| Workflow | Layout |
|---|---|
| Select one entity then inspect/edit its persistent record | Table–detail |
| Analyze/decide from criteria, results, grids and charts | Detail |
| Criteria + result grid without persistent right pane | Detail (Inquiry subtype) |

Criteria always uses **label above control**. Detail always uses **label left of component**; detail rows run top → bottom.

## Screen classification

| Group | Screen | Current layout | Recommended | Reason |
|---|---|---|---|
| CF | CF-01 Vị thế tiền mặt | Portfolio mixed KPI cards + pair; Accounts MD | Detail; Accounts facet = Table–detail | Portfolio is an analysis canvas; account record selection is a separate mode |
| CF | CF-02 Dự báo dòng tiền | Criteria + KPI cards + table/chart | Detail | Scenario and period drive one forecast decision canvas |
| CF | CF-03 Báo cáo lưu chuyển tiền tệ | Inquiry/report desk | Detail | Report analysis, table/chart dual view |
| CF | CF-04 Phòng ngừa FX | Decision desk | Detail | Hedge decision canvas |
| CF | CF-101 / CF-102 / CF-103 | Entity list/form | Table–detail | Bank source, scenario, or TCTD is a selected editable entity |
| APAR | APAR-01 / APAR-02 / APAR-03 | Criteria + KPI cards + table/chart | Detail | Aging, due schedule, and inventory are analysis canvases |
| APAR | APAR-101 Hạn mức | Entity list/form | Table–detail | Select counterparty/limit then edit terms |
| CFO | CFO-01 / 02 / 04 / 05 / 07 / 08 / 09 / 10 / 11 | Analysis tabs or decision desks | Detail | Metrics, scenario, or comparison decides on one canvas |
| CFO | CFO-03 Dự án đầu tư / CFO-06 M&A | Project/deal record selection | Table–detail | Select project/deal then calculate and edit its detail |
| CFO | CFO-101 WACC / CFO-104 threshold | Enterprise parameter form | Detail | One enterprise parameter set |
| CFO | CFO-102 covenant / CFO-103 TCTD | Entity list/form | Table–detail | Select covenant or institution then edit |
| DATA | DATA-01…06 | Readiness/import/inquiry desks | Detail | Readiness, import, source data, and operating assumptions are desks/inquiries |
| DATA | DATA-101 / 102 / 103 | Connection/mapping record selection | Table–detail | Select source connection, mapping, or stale threshold to edit |
| GOV | GOV-01 Chốt số kỳ | Certify wizard/checklist | Detail | One certify wizard/checklist |
| SYS | SYS-101 / 102 / 104 / 105 / 106 | Single enterprise form or role matrix | Detail | Single enterprise form or role matrix |
| SYS | SYS-103 | Redirect stub | Redirect stub | CRUD belongs to CF-101 Table–detail |

## Progress

| Screen | Status |
|---|---|
| CF-01 | Done — portfolio B1/B2 + flexible table‖chart; Accounts MD kept; gap = --uk-app-gap |
| CF-02 | Done — criteria B1; KPI/result B2; forecast split; gap = --uk-app-gap |
| CF-03 | Done — B03 hug max-content‖chart; CHI_TIEU_W 470; criteria field nới; gap = --uk-app-gap |
| CF-04 | Done — overview form desk B2 (đơn vị + KPI); contracts criteria B1; gap = --uk-app-gap; max-width 1400 |
| CF-101 / CF-102 / CF-103 | Done — MD A=list ‖ B=form; gap = --uk-app-gap |
| APAR-01 / APAR-02 / APAR-03 | Done — criteria B1; KPI B2; DSO/DPO hug split; gap = --uk-app-gap |
| APAR-101 | Done — MD đồng thời; gap = --uk-app-gap |
| CFO-01…11 / 101…104 | Done — B1/B2; table‖chart hug where applicable; gap = --uk-app-gap |
| CFO-03 / CFO-06 / 102 / 103 | Done — MD A=list ‖ B=form; B2 wrap; gap = --uk-app-gap |
| DATA-01…06 | Done — B1/B2; alerts trong pane liên quan; gap = --uk-app-gap |
| DATA-101…103 | Done — MD đồng thời; B2 wrap; gap = --uk-app-gap |
| GOV-01 | Done — criteria Kỳ chốt B1; checklist/KPI B2; gap = --uk-app-gap |
| SYS-101…106 | Done — Detail/criteria B1/B2; gap = --uk-app-gap |
| Platform `--uk-app-gap` | Done — SSOT 15px; form-row / page / split inherit |
| Criteria chrome (border+radius) | Done — platform rule; SYS-103 wrap; CFO-101/104 view-mode criteria-row |
| Fleet CSS gap normalize | Complete — CF + APAR/CFO + DATA/GOV/SYS local CSS dùng token |
| WS-A tab-scoped chrome | Done — controls 1 tab → trong pane; CF-004 đơn vị trên tab (cả màn) |
| WS-B CF-003 B03 | Done — hug split; CHI_TIEU_W 470; criteria nới |
| WS-C/D column-gap + hug | Done |
| Review batch A–E | Complete |

## First refactor wave

1. CF-01 portfolio: criteria remains label-above; KPI/table/chart becomes label-left detail. ✅
2. CFO-01, APAR-01, CF-02: same detail contract. ✅ — APAR-02 / CF-03 / CFO-02 next.
3. Data main desks: criteria above; result grid/table/chart label-left.
4. Settings and project/deal screens: keep/convert to Table–detail where persistent entity selection exists.
