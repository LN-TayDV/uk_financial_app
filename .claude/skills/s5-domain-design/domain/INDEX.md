# `s5-domain-design/domain/` — Damodaran BC extraction pack

> Cập nhật: 2026-11-04. 4 file, đọc theo thứ tự plan → evidence → bc-domain → audit.
> Đây là **design artifact** (entity/VO/enum/UC/DTO/rule), không phải runtime code.

| File | Dòng | Nội dung | Đọc khi |
|------|------|----------|---------|
| `damodaran-research-plan.md` | 132 | Research objectives · metrics matrix · nguồn (Excel templates + FormulaCatalog + extraction artifacts) · questions cho user · "cần tìm thêm (gọi uk-doc)" | Trước khi bắt đầu/hiểu scope research |
| `damodaran-research-evidence.md` | 217 | Evidence chain E1–E8: E1 FCFF formula, E2 EVA reconciliation, E3 terminal value, E4 capital invested; E5 WACC, E6 Hamada beta lever/unlever, E7 synthetic rating, E8 market value of debt | Cần nguồn + chứng cứ cho metric |
| `damodaran-bc-domain.md` | 1352 | **Core**: BC-3 FIRM VALUATION (FCFF) + BC-1 COST OF CAPITAL — bounded context, entity, VO, enum, domain event; methodology note | Thiết kế entity/rule cho FCFF/WACC/EVA |
| `damodaran-domain-audit.md` | 855 | STEP 2 audit (existing code vs required, MISSING artifacts), STEP 3 use cases UC-DAMO-001…005 (ComputeFCFFValuation, ComputeWACC, AssignSyntheticRating, ComputeMarketValueOfDebt, ReconcileFCFFWithEVA), STEP 4 DTO design · §BA-5 P0 lint | Soát UC/DTO + gap |

## Lặp lại với BR-07 (work/)

`work/evidence/book-research/BR-07-domain-models/{wacc,portfolio-varcov,backtest-risk}/`
nằm ngoài pack này (thuộc work/ evidence, xem `work/DOMAIN_INDEX.md`) — **không** copy vào
đây; hai bên giữ ranh giới: pack = design artifact active, BR-07 = evidence + framework.

## Quy tắc

- Không phát minh entity/rule không có trong 4 file này; metric phải trace về evidence E1–E8
  hoặc `fn-formula.md` (FormulaCatalog #1–521).
- Khi cần thêm BC mới → mở rộng `damodaran-bc-domain.md`, không tạo file song song.
- Conflict với ARCHITECTURE.md (s4) → s4 thắng (business), pack này chỉ là extraction profile.
