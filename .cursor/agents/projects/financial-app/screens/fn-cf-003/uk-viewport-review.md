# UK Viewport Review — fn-cf-003 (CF B03 / thiếu kỳ)

> **Status:** DRAFT  
> **FN path:** `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/003/a/`  
> **UK twin:** マトリクス — criteria mỏng + 1 grid  
> **Archetype (16):** C-Matrix  
> **Priority wave:** P2  
> **Conflict:** File này thắng chi tiết viewport màn; `16` thắng archetype; `00` thắng shell.  
> **Skill:** `Skill(uk-viewport-upgrade)`

## 0. Twin mapping

| | UK | FN hiện tại |
|--|----|-------------|
| Tên / mục đích | マトリクス — criteria mỏng + 1 grid | CF B03 / thiếu kỳ |
| Layout family | C-Matrix | page+table-ADR |
| Master-detail | Không / N/A | — |
| Grid | tGrid / list UK | không / ADR table |
| ADR-FE-07 table | — | YES — giữ tạm |
| Ghi chú | — | ADR-FE-07 table — ticket convert riêng |

**Ảnh twin:** gắn path vào `./refs/` khi user cung cấp (wave READY). Tham chiếu bộ ảnh chat 2026-08-07 (Kinjiro).

## 1. Anatomy (bắt buộc khớp)

```
[pg-name]
[#actions…]
[criteria 0–2 hàng mỏng]
[nts-t-grid FILL phần còn lại — scroll trong grid]
[+ optional paging/sheet/summary nếu blotter]
```

**Scroll owner:** list/grid panel — không cuộn cả page trừ form dài bắt buộc.

## 2. UK rules bắt buộc trên màn này

- **R-shell:** title từ shell; CRUD chỉ `#actions` (R-UK-01…03 / `16`).
- **R-grid:** `nts-t-grid` + `createTGridOptions`; `fillParent` + `stretch:'fill'`; host `.uk-app-grid-host`.
- **R-density:** phẳng, hairline; không soft-card 16px shadow (trừ ADR-FE-06 hub được phép dashboard).




## 3. Gap audit (FN vs UK)

| # | UK | FN hiện | Severity | Fix |
|---|----|---------|----------|-----|
| G1 | Anatomy 1-viewport UK twin | Wave E/F partial (shell/tGrid) | P2 | Đối chiếu §1–§2 vs ảnh twin |
| G7 | Business list = nts-t-grid | Chưa / ADR table | P2 | Ticket convert hoặc giữ ADR |
| G8 | ADR-FE-07 matrix table | Giữ table tạm | P2 | Ticket riêng — không gộp wave viewport |

## 4. Component map

| UK nhìn thấy | Tag FN | Cấm |
|--------------|--------|-----|
| 新規/登録/削除 | `#actions` + `nts-button` variants | Nút CRUD dưới body |
| List/master | `nts-t-grid` row mode | `nts-grid-list`, v-for list |
| Form label+(必須) | `nts-form-label` `required` + `.uk-app-field` | Label chồng cột |
| Tab / switch | `nts-tab-panel` / `nts-switch-button` | Section stack dài |
| MD khung | `app-master-detail-layout` | Soft-card MD |

## 5. Checklist PASS (sau refactor)

- [ ] Anatomy §1 khớp UK twin
- [ ] Gap P0 = 0
- [ ] `#actions`: Thêm → Lưu primary → Xóa danger → phụ (nếu màn có CRUD)
- [ ] Grids: `nts-t-grid` + `createTGridOptions` + `.uk-app-grid-host`
- [ ] Master (nếu MD): `selectionMode:'row'` + `@row-click`
- [ ] Không port header xanh Kinjiro
- [ ] Screenshot tự đối chiếu twin

## 6. Out of scope / ADR

- **ADR-FE-07:** giữ `<table>` matrix/editor cho đến ticket convert riêng.

- Không port logo/header xanh Kinjiro.
- Không đổi BA/mock số liệu.

## CHANGELOG

- 2026-08-07 — DRAFT generate từ catalog + Wave E/F state; chờ gắn ảnh twin → READY.