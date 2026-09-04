# UK Viewport Review — fn-cfo-011 (Capital structure / exit)

> **Status:** DRAFT  
> **FN path:** `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/011/a/`  
> **UK twin:** Switch + multi grids  
> **Archetype (16):** E-MAIN  
> **Priority wave:** P1  
> **Conflict:** File này thắng chi tiết viewport màn; `16` thắng archetype; `00` thắng shell.  
> **Skill:** `Skill(uk-viewport-upgrade)`

## 0. Twin mapping

| | UK | FN hiện tại |
|--|----|-------------|
| Tên / mục đích | Switch + multi grids | Capital structure / exit |
| Layout family | E-MAIN | switch+grids |
| Master-detail | Không / N/A | — |
| Grid | tGrid / list UK | nts-t-grid |
| ADR-FE-07 table | — | No |
| Ghi chú | — | — |

**Ảnh twin:** gắn path vào `./refs/` khi user cung cấp (wave READY). Tham chiếu bộ ảnh chat 2026-08-07 (Kinjiro).

## 1. Anatomy (bắt buộc khớp)

```
[pg-name]
[#actions…]
[switch hoặc tab — thay vùng làm việc]
[meta strip compact (không 6 metric-card)]
[1 chart HOẶC 1 tGrid work panel — không stack dài]
```

**Scroll owner:** list/grid panel — không cuộn cả page trừ form dài bắt buộc.

## 2. UK rules bắt buộc trên màn này

- **R-shell:** title từ shell; CRUD chỉ `#actions` (R-UK-01…03 / `16`).
- **R-grid:** `nts-t-grid` + `createTGridOptions`; `fillParent` + `stretch:'fill'`; host `.uk-app-grid-host`.
- **R-density:** phẳng, hairline; không soft-card 16px shadow (trừ ADR-FE-06 hub được phép dashboard).

- **R-MAIN:** switch/tab **thay** vùng; meta compact; cấm 6 metric-card + chart + grid cùng viewport.



## 3. Gap audit (FN vs UK)

| # | UK | FN hiện | Severity | Fix |
|---|----|---------|----------|-----|
| G1 | Anatomy 1-viewport UK twin | Wave E/F partial (shell/tGrid) | P1 | Đối chiếu §1–§2 vs ảnh twin |
| G5 | Switch/tab thay vùng; không stack SaaS cards | Meta-row/switch đã có một phần | P1 | Bỏ card mềm còn sót; 1 work panel |
| G7 | tGrid fillParent + stretch fill đầy pane | ~~P0~~ VERIFIED 2026-09-04 (T-029) | Root cause thật KHÔNG phải fillParent — cả 3 grid màn này (buildupGrid/capitalGrid/exitGrid) có `minRows:10` vs `maxRows:3/4/5` mâu thuẫn, mỗi grid có watcher riêng gán `maxRows=n` cố định. Sửa: `autoFitWindow:true` + `minRows:10/maxRows:15` hằng số cho cả 3. Verify MCP: cả 3 grid floor-to-10 đúng (362px), header đầy đủ. Xem `docs/research/system_audit/T029_TGRID_FLEET_AUDIT.md`. |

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