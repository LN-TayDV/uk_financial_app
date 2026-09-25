# Navigation · tab · function area · action

> Canonical rule: [`../RULES.md`](../RULES.md) §3 (NAV-*, IX-001/002/004/006, BTN-HEIGHT-001).

---

## 1. Nav

- **NAV-001 (M):** Nav theo **mental model người dùng**, không theo schema DB.
- **NAV-004 (M):** Settings = `set-modal` từ Main, không phải menu-first cho mọi màn cấu hình.

Màn mới cần hiện trên menu: `@Bean` + `index.vue`/`*.vm.ts` **chưa đủ** — phải đăng ký `ProgramsManager` (4 file Java trong `uk.com.web`). Dễ bỏ sót vì file nằm ở webapp khác.

---

## 2. Phân biệt NAV · TAB · RADIO · SEGMENTED · FILTER · ACTION

Không phải tất cả đều là "pill xanh". Mỗi loại trả lời câu hỏi khác nhau:

| Loại | Trả lời | Ví dụ |
|------|---------|-------|
| **NAV** | Đi đâu? | Menu trái, top nav |
| **TAB** | Xem góc nào của cùng object? | CFO-003: NPV / IRR |
| **RADIO / SEGMENTED** | Chọn 1 trong 2–5 lựa chọn rời nhau, đổi ngay cảnh | Kỳ: Q1/Q2/Q3 |
| **FILTER** | Lọc kết quả | Combo tiền tệ |
| **ACTION** | Làm gì | `Lưu` |

Trộn lẫn → user không biết cái nào điều hướng, cái nào thao tác.

---

## 3. Tab

| ID | Rule | Cấp |
|----|------|-----|
| NAV-002 | Tab chỉ khi: cùng đối tượng khái niệm · chuyển thường xuyên · các view **loại trừ nhau** | R |
| NAV-003 | **≥8 tab → review IA** (gom nhóm, tách màn, workflow, disclosure) | M |
| NAV-SCALE-001 | **Cấm** 1 tab/chip cho mỗi entity khi N có thể tăng (ngân hàng, khách hàng, sản phẩm). Dùng list có tìm / master-detail / combo | M |

**Anti-pattern:** AP-FUI-008 — tab `data-source` tăng theo danh sách entity; chip ngang mỗi bản ghi.
**Evidence:** CF-001 user critique 2026-08-07.

**Màu tab:** phân biệt trạng thái active bằng nhiều hơn màu (underline / viền / weight) — `A11Y-001`.

---

## 4. Function area — nút & link

```text
Function Area
┌───────────────────────────────────────────────────────────────┐
│ [Primary]  [Secondary]  [Secondary]   link · link              │
└───────────────────────────────────────────────────────────────┘
```

| ID | Rule |
|----|------|
| IX-001 (M) | Hành động chính trong `#actions` / function bar / dialog footer. **Cấm** nút mồ côi giữa grid |
| IX-006 (M) | **Cấm** 10–15 nút ngang trọng số một hàng → nhóm primary / secondary / destructive / overflow |
| REL-010 (M) | Hành động chính tác động lên result/selection **đang nhìn thấy** |
| BTN-HEIGHT-001 (M) | Chiều cao đồng nhất: `var(--uk-app-action-height, 30px)`. Hàng: `display:flex; align-items:center; gap: var(--uk-app-action-gap, 12px)` |

**Thứ tự nút trong `#actions`:** Thêm → Lưu (primary) → Xóa (danger) → phụ.
Nút chính trước, gap nhất quán từ container — **không** random margin.
Link hỗ trợ **ngay sau** cụm nút chính — không chen giữa nút chính, không `margin-left:auto` mồ côi ở mép chrome.

**Cấm** ép `width`/`height` toolbar kỳ dạng (vd 200×0).
**Cấm** `nts-button-link` khổng lồ cho nút `Lưu` — dùng `nts-button` primary.

### Khi nào được dùng `meta-row`?

- **Cấm** cho decision KPI (dùng `app-metric-strip-layout` + `app-metric-card`).
- Được cho nhóm link/điều hướng phụ.

---

## 5. Button size class

**Ngoại lệ** `BTN-HEIGHT-001`: `.small` / `.large` / `.link` tile / `.schedule` / `fit-to-editor` theo `_button.scss`, hoặc special có ADR.

---

## 6. Dialog

| ID | Rule |
|----|------|
| IX-002 (M) | Confirm / explain / error qua **dialog SoT**. **Cấm** `alert()` / `confirm()` |
| IX-004 (M) | Modal = confirm/sửa/chọn **ngắn**. Không nhét phân tích lớn / bảng lớn / mô phỏng nhiều bước |
| R-body-09b (M) | Nhãn — control **ngang**. **Cấm** `flex-direction: column` cho cặp nhãn+control trong CSS màn |

Dialog structure: title ‖ content ‖ footer. Focus trap + restore (xem [`../implementation/interaction.md`](../implementation/interaction.md)).
Cấm banner lỗi full-width cắt toolbar‖body (R-status-01).

Chi tiết modal 3 vùng: [`../design/visual-system.md`](../design/visual-system.md) §6.

---

## 7. Loading

- `IX-005` — Loading qua `useAjax().loading`. **Cấm** overlay full-screen tự chế
- `loading` ≠ `disabled`
- Focus sau lỗi về field lỗi, không nhảy về đầu trang

---

## 8. Checklist

- [ ] Nav theo mental model, không theo DB
- [ ] Đã phân biệt NAV/TAB/RADIO/FILTER/ACTION
- [ ] Không tab-per-entity
- [ ] <8 tab, hoặc đã review IA
- [ ] Mọi nút trong `#actions`, không mồ côi giữa grid
- [ ] Nút chính trước, gap từ container
- [ ] Tất cả nút cùng chiều cao token
- [ ] Không 10–15 nút ngang hàng
- [ ] Không `meta-row` cho decision KPI
- [ ] Confirm/error qua dialog, không `alert`
- [ ] Loading qua `useAjax().loading`
