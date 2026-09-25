# Form & SET master-detail

> Nguồn: `/fn-set` + `SPACE-009/010` + `LAW.md` MUST. Canonical rule: [`../RULES.md`](../RULES.md) §2, §3.

---

## 1. SoT (không re-litigate)

| Chủ đề | Nguồn |
|--------|-------|
| Gold MD | `LAW.md` (B2 · cards · 1400 SET) |
| Label + chrome | `LAW.md` B2 + help/unit |
| Field width | **S-UK-005** — `NtsTextEditor` dùng **prop `width`**; `maxLength` ≠ UI width |
| Form label SoT | `vue-ui/.../forms-shim.scss` |
| Header list | `"Mã"` ngắn trong master grid; form giữ `vm.codeLabel`; wrap ở `tgrid-uk-app.scss` |

---

## 2. Cấu trúc SET master-detail

```text
┌──────────────┬───────────────────────────────┐
│ MASTER (360) │ DETAIL                        │
│ code + label │ Form chrome                   │
│ + search     │ + #actions                    │
└──────────────┴───────────────────────────────┘
```

- Page `:max-width="1400"` — **không** 2400
- Master `:master-width="360"` **và** CSS master column `360` (cấm lệch 400)
- Vai trò: `set-modal` từ Main (`NAV-004`)

---

## 3. Checklist mỗi màn SET

1. **Page** `:max-width="1400"` — không 2400.
2. **Master** `:master-width="360"` + CSS column `360` (không lệch 400).
3. **Labels** `.uk-app-form-row > .nts-form-label` → `start` + `left` + `nowrap`. **Không bao giờ** `end`/`right`.
4. **Form CSS** — không `width: max-content` trên detail form/row. Control column cố ý (~340).
5. **Widths theo tier:**
   | Tier | Width |
   |------|-------|
   | code | ~110 |
   | token / combo | ~300 |
   | tên / mô tả | ~340 |

   Dùng `:width` trên `nts-text-editor` / `nts-combo-box` — **ưu tiên prop** hơn hack CSS.
6. **Master columns** tổng ≤ pane (~348). Header `"Mã"` nếu `codeLabel` dài. **Không** clip glyph đầu.
7. **Không** right-align tiền trong bảng/KPI khi đang sửa label.

**Gold references:** `form/101` · `cf/101`–`103` · label left: `forms-shim.scss` + `*.style.css` màn.

---

## 4. Form grammar

### Thứ tự field

```text
Identity → Context → Core → Optional → Advanced → Notes
```

**Cấm** theo thứ tự DB / API / DTO / Java (`SPACE-010`).
Nhóm theo nghĩa user: Account = bank / number / branch / currency.

### Chiến lược căn label

**Một** chiến lược cho cả form:
- **label-left ‖ input** (SET MD — theo `LAW.md` B2)
- **label-top** (criteria / inquiry)

**Cấm** trộn tùy tiện. **Cấm** `flex-direction: column` cho cặp nhãn+control trong form chi tiết (R-body-09b) — dùng `.uk-app-form-row`. Escape `.uk-app-field--stack` cho textarea nhiều dòng.

### Field width

- Input ngắn (tiền tệ, ngày, trạng thái, tài khoản, NH, chi nhánh) → width vừa, **không** kéo dài
- **Cấm** form 4 field ngắn full-viewport
- Width là quyết định thiết kế, không phải "cho đầy"

### Unit & help (theo `LAW.md`)

- **Đơn vị:** TRONG ô number (`symbol-char`, phải). **Cấm** span đơn vị ngoài editor. Trong bảng: đơn vị trên header.
- **Help:** không phải first-child của value-cell; không đặt trong `.nts-input`. Concept → cạnh label. Value → sau box. `position="right center"` = popup.
- **B2:** label trái, control phải; editor/help/unit bọc `.uk-app-value-cell`; host `nts-*` = `display:contents`.

### Validation

- Nhãn lỗi cạnh field, không phải banner chung
- Lỗi cần quyết định → dialog (`IX-002`)
- **Cấm** bỏ trống state submit (button disabled mà không giải thích)

---

## 5. Form trong criteria / inquiry row

→ [`../design/spatial-relational.md`](../design/spatial-relational.md) § CRITERIA-GAP-001

Tóm tắt: mọi field + nút cùng gap token · `align-items: flex-end` · cùng cao `BTN-HEIGHT-001` · field = label|spacer + control.

---

## 6. Workflow

1. Resolve screens dưới `view/{form, sys, cf/10x, data/10x, apar/101, cfo/10x}/`.
2. Áp checklist. Ưu tiên prop `:width` hơn CSS-only hack.
3. Sửa `NtsTextEditor` / tgrid / forms-shim → `npm run vite:common`.
4. Validate theo `VALIDATE.md` § SET.
5. Báo cáo + **không commit** trừ khi được yêu cầu.

---

## 7. Checklist trước khi PASS

- [ ] Page 1400
- [ ] Master 360 khớp cả prop và CSS
- [ ] Label `start` + `left` + `nowrap` — không `end`/`right`
- [ ] Không `width: max-content` trên form
- [ ] Width tier đúng (110 / 300 / 340)
- [ ] Master columns tổng ≤ pane, không clip glyph đầu
- [ ] Thứ tự field theo nghĩa user, không theo DB
- [ ] Một chiến lược căn label
- [ ] Đơn vị trong ô / trên header — không span ngoài
- [ ] Help đúng vị trí
- [ ] Có empty / loading / error / disabled
- [ ] `vite:common` đã chạy nếu đụng SoT
