# UK Viewport Review — fn-data-003 (DATA pack / validate)

> **Status:** DRAFT  
> **FN path:** `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/003/a/`  
> **UK twin:** Blotter + criteria  
> **Archetype (16):** F-Blotter  
> **Priority wave:** P1  
> **Conflict:** File này thắng chi tiết viewport màn; `16` thắng archetype; `00` thắng shell.  
> **Skill:** `Skill(uk-viewport-upgrade)`

## 0. Twin mapping

| | UK | FN hiện tại |
|--|----|-------------|
| Tên / mục đích | Blotter + criteria | DATA pack / validate |
| Layout family | F-Blotter | page+grids |
| Master-detail | Không / N/A | — |
| Grid | tGrid / list UK | nts-t-grid |
| ADR-FE-07 table | — | No |
| Ghi chú | — | — |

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
| G1 | Anatomy 1-viewport UK twin | Wave E/F partial (shell/tGrid) | P1 | Đối chiếu §1–§2 vs ảnh twin |
| G5 | Switch/tab thay vùng; không stack SaaS cards | Meta-row/switch đã có một phần | P1 | Bỏ card mềm còn sót; 1 work panel |
| G7 | tGrid fillParent + stretch fill đầy pane | ~~P0~~ VERIFIED 2026-09-04 (T-029) | Root cause thật KHÔNG phải fillParent — 3 grid màn này (accountsGrid, txnGrid, historyGrid). accountsGrid/historyGrid có `minRows:10` vs `maxRows:4/5` mâu thuẫn tĩnh + watcher gán `maxRows=n`. txnGrid có công thức clamp riêng (`min(n,16)/max(n,8)`) tái tạo conflict khi lọc <8 giao dịch — đã bỏ, thay hằng số 10/15. Verify MCP: accountsGrid/historyGrid floor-to-10 đúng (362px); txnGrid mặc định 13 dòng (không cần floor, đúng công thức min(max(13,10),15)=13) — nhánh lọc <8 dòng chưa tự verify được qua MCP (combo filter custom khó tự động hoá trong lượt này) nhưng sửa đúng theo cơ chế đã xác nhận ở các màn khác. Xem `docs/research/system_audit/T029_TGRID_FLEET_AUDIT.md`. |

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

- Không ADR table trên màn này.

- Không port logo/header xanh Kinjiro.
- Không đổi BA/mock số liệu.

## CHANGELOG

- 2026-08-07 — DRAFT generate từ catalog + Wave E/F state; chờ gắn ảnh twin → READY.