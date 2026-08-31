# UK Viewport Review — fn-cf-101 (SET — Tài khoản NH)

> **Status:** READY  
> **FN path:** `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/101/a/`  
> **UK twin:** シフトの登録 · スケジュール取込設定 (Master–Detail)  
> **Archetype (16):** A-MD  
> **Priority wave:** P0 · **GOLD MD**  
> **Skill:** `Skill(uk-viewport-upgrade)`

## 0. Twin mapping

| | UK (シフト登録 / 取込設定) | FN cf/101 |
|--|---------------------------|-----------|
| Mục đích | Chọn mã trái → sửa form phải | Chọn TK NH → sửa form |
| Toolbar | 新規 \| 登録(green) \| 削除(red) \| phụ | Thêm \| Lưu \| Xóa \| Kiểm tra \| Hủy |
| Master | Search “コード・名称…” + 絞り込み + × | Search + Lọc + × |
| List | Header xám đậm, 2–4 cột, row select xám/xanh nhạt | `nts-t-grid` 3 cột, `selectionMode:row` |
| Detail | Nhãn trái + (必須) đỏ + input hẹp | `nts-form-label` + combo/text |
| Composite | 選択 + text tóm tắt bên phải | Chưa có (không cần nếu không BA) |

## 1. Anatomy

```
[pg-name: Tài khoản ngân hàng]
[#actions: Thêm | Lưu primary | Xóa danger | Kiểm tra | Hủy]
[app-master-detail master-width≈320]
  MASTER
    search placeholder · Lọc · ×
    nts-t-grid: Ngân hàng | Số TK | TT  (fillParent, rows≈16)
  DETAIL
    empty hint ← chọn dòng / Thêm
    hoặc form: Ngân hàng* · Số TK* · Chủ TK · API · TK KT · badge TT
```

## 2. Rules màn này

- R-MD-01 Master ≤3 cột nhận diện.  
- R-MD-02 Filter row sát list; không criteria card.  
- R-MD-03 Detail field ngang; input code hẹp, name vừa.  
- R-MD-04 Shell MD phẳng (hairline), không soft-card.  
- R-IX-01 `@row-click` → `editAccount`; `selectedRowId` sync highlight.

## 3. Gap audit

| # | UK | FN | Sev | Fix |
|---|----|----|-----|-----|
| G1 | Filter nút “絞り込み” cạnh search, compact | Có Lọc/× — verify spacing UK | P1 | CSS filter row |
| G2 | Header list charcoal + white | Theme tGrid — verify | P1 | Token header |
| G3 | (必須) đỏ cạnh label | `required` prop — verify visual badge | P1 | Match UK required mark |
| G4 | Empty state “chọn dòng” | Có hint | P2 | Copy tone UK |
| G5 | tGrid đầy master pane | fillParent default | P0 | Verify runtime sau engine fix |

## 4. Component map

| UK | FN |
|----|-----|
| List | `nts-t-grid` + `createTGridOptions` |
| Form | `app-form-layout` + `.uk-app-field` |
| MD | `app-master-detail-layout` |

## 5. Checklist PASS

- [ ] Anatomy §1
- [ ] Gap P0 = 0
- [ ] `#actions` order/variants
- [ ] Row select + highlight
- [ ] Không Kinjiro header
- [ ] Screenshot vs twin

## 6. Out of scope

- Không đổi mock số TK / ngân hàng.  
- Không port màu header xanh global.

## CHANGELOG

- 2026-08-07 — READY (GOLD MD) từ ảnh Kinjiro MD.
