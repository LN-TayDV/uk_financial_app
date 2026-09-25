# Interaction — keyboard · focus · selection · state

> Nguồn: `slash/fn-component-interaction.md` + `constitution/08-interaction.md`.
> Canonical rule: [`../RULES.md`](../RULES.md) §3, §4.

> Chuẩn ngoài: WAI-ARIA APG · React Aria · Primer states — **tham chiếu**, không port runtime vào màn.
> SoT chi tiết: `.claude/archive/fn-screen/vue-ui-components/12-component-interaction-behavior.md`

---

## 1. Hard rules R-ix

| ID | Rule | Cấp |
|----|------|-----|
| R-ix-01 | `IMP-07` — Composite = **1** Tab stop; mũi tên đi bên trong; **cấm** `tabindex>0` | M |
| R-ix-02 | Dùng `:focus-visible` — **không** chỉ `:focus` | M |
| R-ix-03 | Button: Enter + Space · Link: Enter · click = handler chính | M |
| R-ix-04 | States: rest/hover/focus-visible/active/disabled/**loading**/inactive — `loading ≠ disabled` | M |
| R-ix-05 | Master list selection **replace**; tách selection khỏi action | M |
| R-ix-06 | Focus: dialog trap/restore · đổi tab không nhảy chrome | M |
| R-ix-07 | Mọi click-action phải keyboard được (trừ ADR gesture) | M |
| IMP-08 | **Cấm** `@keydown` tự chế trong `view/`. Gap → sửa component hoặc viết ADR | M |

---

## 2. Focus

- Mở dialog → focus vào phần tử đầu có nghĩa (title → field đầu, hoặc nút chính theo loại dialog)
- Đóng dialog → **trả focus** về phần tử đã mở nó
- Focus **không** bị nuốt khi đổi tab
- Sau lỗi validation → focus về field lỗi đầu tiên, không nhảy đầu trang
- `:focus-visible` phải **nhìn thấy được** (ring ≥2px, contrast đủ)

---

## 3. Selection

| Loại list | Hành vi |
|-----------|---------|
| Master list | Chọn 1 dòng → `selectedRowId` đổi → detail cập nhật. **Replace**, không toggle |
| Filter list | Chọn → filter áp dụng ngay, detail vẫn theo selection gần nhất hợp lệ |
| Multi-select (nếu có) | Tách rõ **selection** (chọn) và **action** (thao tác trên tập đã chọn) |

**Cấm:** click vào dòng vừa toggle selection vừa chạy action.
**Cấm:** detail hiển thị object khác với dòng đang chọn.

---

## 4. States đầy đủ

```text
rest · hover · focus-visible · active · disabled · loading · inactive
```

| State | Yêu cầu |
|-------|---------|
| `disabled` | Chữ vẫn đọc được (contrast OK) — **không** làm mờ tới mất chữ (forms-shim.scss) |
| `loading` | Giữ label, thay phần tương tác. **Không** overlay full-screen tự chế — dùng `useAjax().loading` |
| `inactive` | Khác `disabled`: vẫn đọc, chỉ không click được (vd tab chưa load) |
| `empty` | Có hướng dẫn + bước kế tiếp, **không** chiếm cực lớn |

---

## 5. Đại tu màn (checklist)

- [ ] Navigate = `nts-link-button`; proceed = `nts-button` trong `#actions`
- [ ] Tabs = `nts-tab-panel`
- [ ] Master = row selection; chi tiết = `nts-t-grid` khi ≥5 cột
- [ ] Confirm/explain = dialog SoT
- [ ] Không click-only div
- [ ] Không `@keydown` homemade trong `view/`
- [ ] `uk-app-page--fill` khi tab/grid chính cần khung ổn định
- [ ] Gap control → sửa component hoặc viết ADR, **không** vá màn
- [ ] Đủ empty / loading / error / disabled ở vùng chính

---

## 6. Drill interaction

`IX-003 (R)`: decision → summary → why → evidence → raw.

Drill bằng switch/tab **cùng object**, hoặc row click → detail.
**KHÔNG** tạo Main mới cho mỗi tầng drill (PATTERN-008).

---

## 7. Khi nào sửa SoT

Được **chỉnh SoT `12`** khi thật cần:

1. Thêm CHANGELOG cuối file `12`
2. Cập nhật §5 gap registry
3. Không "đại tu ngầm" lệch rule
4. Cập nhật [`../RULES.md`](../RULES.md) nếu phát sinh rule mới
