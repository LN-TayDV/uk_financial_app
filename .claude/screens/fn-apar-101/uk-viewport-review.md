# UK Viewport Review — fn-apar-101 (SET — APAR master)

> **Status:** DRAFT  
> **FN path:** `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/101/a/`  
> **UK twin:** MD + aging subgrid  
> **Archetype (16):** A-MD  
> **Priority wave:** P0  
> **Conflict:** File này thắng chi tiết viewport màn; `16` thắng archetype; `00` thắng shell.  
> **Skill:** `Skill(uk-viewport-upgrade)`

## 0. Twin mapping

| | UK | FN hiện tại |
|--|----|-------------|
| Tên / mục đích | MD + aging subgrid | SET — APAR master |
| Layout family | A-MD | master-detail+subgrid |
| Master-detail | Có | app-master-detail-layout |
| Grid | tGrid / list UK | nts-t-grid |
| ADR-FE-07 table | — | No |
| Ghi chú | — | — |

**Ảnh twin:** gắn path vào `./refs/` khi user cung cấp (wave READY). Tham chiếu bộ ảnh chat 2026-08-07 (Kinjiro).

## 1. Anatomy (bắt buộc khớp)

```
[pg-name]
[#actions: Thêm | Lưu primary | Xóa danger | phụ…]
[app-master-detail ~320px | flex]
  MASTER: search + Lọc/絞り込み + ×
          nts-t-grid 2–3 cột (header xám đậm), scroll trong list
  DETAIL: form nhãn‖control ngang; (必須); optional sub-grid
```

**Scroll owner:** list/grid panel — không cuộn cả page trừ form dài bắt buộc.

## 2. UK rules bắt buộc trên màn này

- **R-shell:** title từ shell; CRUD chỉ `#actions` (R-UK-01…03 / `16`).
- **R-grid:** `nts-t-grid` + `createTGridOptions`; `fillParent` + `stretch:'fill'`; host `.uk-app-grid-host`.
- **R-density:** phẳng, hairline; không soft-card 16px shadow (trừ ADR-FE-06 hub được phép dashboard).
- **R-MD:** master ≤3 cột; filter search+Lọc+×; detail nhãn‖control ngang; input rộng theo nội dung.
- **R-select:** `selectionMode:'row'` + `selectedRowId` + `@row-click`.



## 3. Gap audit (FN vs UK)

| # | UK | FN hiện | Severity | Fix |
|---|----|---------|----------|-----|
| G1 | Anatomy 1-viewport UK twin | Wave E/F partial (shell/tGrid) | P0 | Đối chiếu §1–§2 vs ảnh twin |
| G2 | Search + 絞り込み + × trên master | Filter text có; icon/spacing UK chưa chứng minh | P0 | Match UK MD filter row |
| G3 | Header list xám đậm + chữ trắng; row select | nts-t-grid theme — verify visual | P1 | Theme token + selectionMode row |
| G4 | Form (必須) đỏ + nhãn‖input ngang hẹp | nts-form-label required — verify density | P1 | Field width theo nội dung |
| G7 | tGrid fillParent + stretch fill đầy pane | ~~P0~~ VERIFIED 2026-09-04 (T-029, aging reference grid only — master grid was clean per T-027) | Root cause KHÔNG phải fillParent — agingGrid's watcher gán `maxRows=Math.max(n,4)=5` (n=5 dòng AGING_STANDARD cố định) trong khi `minRows=10` — mâu thuẫn. Sửa: `autoFitWindow:true` + `minRows:10/maxRows:15` hằng số. Verify MCP: floor-to-10 đúng (362px), header đầy đủ, master grid (KH real CRUD, T-025) không đụng tới. Xem `docs/research/system_audit/T029_TGRID_FLEET_AUDIT.md`. |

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