---
name: s11-i18n
description: I18N bundle (vi.json + en.json) maintenance cho mọi màn hình uk.fn. Đọc UC names, enum values, DTO field labels, validation error messages từ s5-domain-design, output là i18n key bundle khớp với HTML mock (s7-screen-design) + Vue code (s10-implementation). Đảm bảo §36D i18n compliance: no dev shorthand, vi/en keys khớp nhau, value user-facing. Dùng cho /fn-i18n, khi tạo i18n bundle mới, sync giữa vi/en, audit i18n.
---

# s11-i18n — I18N Bundle Maintainer

## Purpose

`s11-i18n` duy trì **i18n bundle** (`vi.json` + `en.json`) cho mọi màn hình uk.fn.

Mục tiêu: **mọi user-visible text đều có key, value = ngôn ngữ người dùng cuối hiểu.**

```
s5-domain-design (UC + enum + DTO + rule)
  + s7-screen-design (HTML mock text)
  ──────────────────────────────
  ↓
i18n bundle
  - vi.json
  - en.json
  + key ordering theo screen layout
  + sync check giữa vi/en
  + §36D compliance
```

Nguyên tắc cốt lõi: **i18n là user-facing, không phải developer-facing.** Mọi giá trị i18n phải là ngôn ngữ người dùng cuối hiểu được:
- ✅ `DPO` (key) → `"Kỳ trả nợ bình quân"` (value)
- ❌ `"DPO"` (value — dev shorthand)

## When to Use

Tạo i18n bundle mới, sync giữa vi/en, audit i18n. Lệnh: `/fn-i18n {SCREEN_ID}`, `/fn-i18n-sync`, `/fn-i18n-fix`, `/fn-i18n-export`.

## Workflow — 6 Step

### Step 1: READ INPUT

Đọc 4 artifact: `domain/design.md §4` (UC list), `domain/design.md §3` (BR/INV/V rules — lấy error message), `domain/entity/design.md` (enum values), `domain/dto/*.ts` (DTO field names), `{ctx-nnn}.html` (HTML mock text), `SPEC.md §3` wireframe (layout order), existing `i18n/vi.json` + `en.json`. Nếu thiếu → STOP, quay lại skill owner.

### Step 2: KEY INVENTORY

Tạo danh sách key cần có, theo layout order (page title → breadcrumb → function area → criteria/filter → table headers → form fields → status/badge → empty/error/loading → modal/confirmation → misc). Format: `{CTX}{NNN}_{N}` hoặc `{CTX}{NNN}_{N}_{M}` (sub-key). KHÔNG dùng hậu tố section (`_HEADER`, `_FOOTER`).

Checklist: mỗi key trace được về UI element trong mock; mỗi key có user-facing value; key ordering theo screen layout; đủ state (loading, empty, error).

### Step 3: VI.JSON

Tạo `vi.json` theo key inventory. Đúng JSON format (no trailing comma, proper escape); mỗi key có value (không empty/null); value user-facing language; special chars escaped đúng.

### Step 4: EN.JSON

Tạo `en.json` song song. Cùng key set với vi.json (100% match); cùng nghĩa (translation chính xác); value user-facing language; giữ interpolation `{var}` syntax.

### Step 5: SYNC CHECK

Chạy sync check giữa vi/en: vi key set = en key set (100%); mỗi key có value ở cả 2 file; interpolation vars match giữa vi/en; plural form keys match.

### Step 6: §36D AUDIT (tự chạy)

- §36D-1 User-facing language: grep i18n value cho dev shorthand (DPO, asOf, #19, DATA-04, BQ, CERT, TC-01…). Nếu có → fix.
- §36D-2 HTML mock dùng i18n: grep HTML cho hardcode text ngoài `data-i18n` attribute. Nếu có → wrap với `data-i18n="KEY"`.
- §36D-3 vi/en keys khớp: chạy sync check (Step 5).
- §36D-4 Key ordering: thứ tự key trong JSON match screen layout order.

**GATE Pipeline:** DONE khi Step 1 read đủ artifact, Step 2 key inventory đầy đủ, Step 3 vi.json tạo xong, Step 4 en.json tạo xong, Step 5 sync check pass (0 mismatch), Step 6 §36D audit pass (0 dev shorthand, 0 hardcode).

## Rules and Constraints

- KHÔNG thêm business rule mới, KHÔNG đổi UC name, KHÔNG sửa HTML mock, KHÔNG sửa Vue code.
- ĐƯỢC: tạo key mới cho text mới, sync vi/en, refactor key ordering, suggest thay thế dev shorthand → user-facing.
- Cùng key set giữa vi/en; thêm key mới = update cả 2 file; xoá key = xoá ở cả 2 file.
- Value = user-facing language, không dev shorthand. Cấm: DPO, DSO, CCC, asOf, #N, BQ, DATA-NN, ? DPO, CERT, TC-0N.
- Enum value = label đầy đủ (`Trong hạn`, không `CURRENT`).
- Mọi user-visible text trong HTML/Vue = `t('KEY')` hoặc `data-i18n`; KHÔNG hardcode text.
- KHÔNG thêm key không có trong mock (quay lại s7-screen-design); KHÔNG đổi UC name (quay lại s5-domain-design); KHÔNG xoá key đang dùng.

## Output and Validation

Deliverable: `view/{CTX}/{NNN}/i18n/vi.json`, `view/{CTX}/{NNN}/i18n/en.json`, `view/{CTX}/{NNN}/i18n-mapping.md` (optional).

File ownership: `i18n/vi.json` (s11-i18n), `i18n/en.json` (s11-i18n), `i18n-mapping.md` (s11-i18n, optional).

## Handoff Contract

**→ s7-screen-design:** i18n bundle (vi/en), sẵn sàng cho HTML mock dùng (`data-i18n="KEY"` hoặc `i18n.getText('KEY')`).

**→ s10-implementation:** i18n bundle đã approved, sync; import vi.json + en.json vào main.ts, setup `createI18n`, dùng `useI18n()`.

**→ s12-review-audit:** cung cấp vi.json + en.json + key mapping table; s12-review-audit chạy §36D audit.

## Stop Condition

Step 1 read đủ 4 artifact AND Step 2 key inventory đầy đủ AND Step 3 vi.json tạo xong AND Step 4 en.json tạo xong AND Step 5 sync check pass (0 mismatched) AND Step 6 §36D audit pass.

→ STOP & chuyển s7-screen-design/s10-implementation.

## References

- `.claude/governance/LAW.md` — living UI SoT
- `s5-domain-design/SKILL.md` — UC, enum, DTO field, validation (depends_on)
- `s7-screen-design/SKILL.md` — HTML mock text, wireframe (depends_on)
- `s12-review-audit/SKILL.md` — §36D audit (depends_on)
