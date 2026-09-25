# UK viewport — nâng cấp 1 màn theo UK twin

> Nguồn: `uk-viewport-upgrade` + `constitution/09-responsive`. Canonical rule: [`../RULES.md`](../RULES.md) §5.

---

## 1. SoT

| Tầng | Path |
|------|------|
| **Global archetype** | `.claude/archive/fn-screen/vue-ui-components/16-uk-classic-viewport.md` |
| **Per-screen (thắng chi tiết màn)** | `KHÔNG-CÒN (C-08)screens/fn-{id}/uk-viewport-review.md` |
| **Fleet index / prompt** |  |
| **Living UI rule** | [`.claude/LAW.md`](../../../LAW.md) |
| Shell / Area | [`../implementation/ui-stack.md`](../implementation/ui-stack.md) |

---

## 2. Khi nào bắt buộc

- User bảo: refactor · nâng cấp · "giống UK" · "theo review" một hoặc nhiều màn FN
- Diff `uk.fn/**/view/{cfo,cf,data,apar,gov,form,sys,home}/**`

**Không** dùng cho polish CSS hằng ngày → [`../workflow/implementation.md`](../workflow/implementation.md).

---

## 3. Quy trình (không bỏ bước)

1. **Xác định Screen ID** (`fn-cf-101`, `fn-cfo-001`, …).
2. **Đọc** `screens/{id}/uk-viewport-review.md`.
   - **Không có file → DỪNG**: tạo review (Status DRAFT) trước, không sửa Vue.
   - Status `PASS` và user không yêu cầu rework → hỏi trước khi đụng.
3. **Đọc** ảnh UK twin trong §0 (nếu có path) + archetype trong `16`.
4. **Chỉ sửa gap P0 → P1** trong bảng §3 của review. Không lan màn khác. Không "cleanup SoT" ngoài gap.
5. **Giữ BA/mock số liệu.** Không port header xanh Kinjiro branding.
6. Xong: tick checklist §5; cập nhật Status `READY`→`PASS` hoặc ghi gap còn lại + severity.

---

## 4. Cấm

| ID | Cấm |
|----|-----|
| RESP-06 (M) | Batch >3 màn trong một turn, trừ khi user dán **REFACTOR-ALL-PROMPT** và chỉ định wave |
| RESP-05 (M) | Port logo / global header Kinjiro · bỏ số liệu BA/mock |
| RESP-04 (M) | Sửa ngoài bảng gap P0→P1 của review · mở feature mới khi UI đã ổn |
| RESP-07 (M) | Đổi tag sang `nts-t-grid` mà bỏ anatomy (filter 絞り込み, `(必須)`, `#actions`, nested grid…) |
| — | Mở ADR-FE-01…03. Giữ ADR-FE-07 `<table>` trừ khi review ghi "convert ticket" |

---

## 5. Definition of done (một màn)

- [ ] Anatomy §1 khớp UK twin (zones / scroll owner)
- [ ] Gap P0 = 0 trong review
- [ ] `#actions` order: Thêm → Lưu primary → Xóa danger → phụ
- [ ] Business grid = `nts-t-grid` + `createTGridOptions` (`fillParent`/`stretch`) trong `.uk-app-grid-host`
- [ ] Master: `selectionMode:'row'` + `selectedRowId` + `@row-click`
- [ ] Checklist §5 đã tick; Status cập nhật

---

## 6. Orchestration

- Trước khi coder Vue: đọc file này **và** [`../implementation/ui-stack.md`](../implementation/ui-stack.md).
- Fleet: làm theo wave trong `REFACTOR-ALL-PROMPT.md`.
- Fleet gap index: `FLEET-UK-GAP.md` trong cùng thư mục.

---

## 7. Kiến trúc UK mà ta học (không clone)

UK Classic viewport bắt buộc 5 vùng theo thứ tự:

```text
Page Header → Function Area → Input/Setting → Status/Warning
  → Key Information → View Switch → Table/Detail → Supporting
```

Điều kiện bắt buộc:

| Vùng | Nội dung |
|------|----------|
| Page Header | Câu hỏi / tên màn, ink đậm — **không** bar xanh full |
| Function Area | `#actions` — primary + secondary + support link |
| Input/Setting | Criteria B1 / filter |
| Status/Warning | `#alert` / `c-error` / error dialog |
| Key Information | KPI / signal |
| View Switch | Tabs / mode |
| Table/Detail | Vùng dữ liệu chính — scroll owner duy nhất |
| Supporting | Thông tin phụ dưới / tab con |

`16-uk-classic-viewport.md` thắng khi Wave D gắn tab/switch mà master-detail vẫn "card SaaS".

---

## 8. Evidence bắt buộc

| ID | Rule |
|----|------|
| QA-07 (M) | UK Pattern ID → Rule → Screen → Component → Decision. Không có pattern ID = không được claim "đã áp UK" |
| QA-08 (M) | Claim "đã phân tích UK" chỉ hợp lệ khi `UK-VIEW-COVERAGE.md` có `NOT_ANALYZED = 0` |

**Cấm:** sample 3–5 màn UK rồi tạo rule ("đọc 3 màn rồi kết luận" = absolute prohibition).
