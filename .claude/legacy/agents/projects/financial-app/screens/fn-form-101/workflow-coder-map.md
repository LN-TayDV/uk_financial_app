# fn-form-101 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
> ⚠️ **Chưa có API thật** — mọi "API-0X" là placeholder cho VM method mock.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại) |

---

# Method-01 — CRUD biến số (list + form, pattern `cf101.a`)

```mermaid
flowchart TD
  P[index.vue] --> V["form101.a.vm.ts — ScreenModel"]
  V --> LIST["buildDefaultVariables() — 14 biến"]
  LIST --> STATE["ref variables"]
  STATE --> FORM["addNew()/editVariable()/saveVariable()/deleteVariable()"]
  FORM --> P
```

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|----------------|-----------|---------|
| 1 | `buildDefaultVariables()` | — → `Form101Variable[]` | Seed 14 biến chuẩn | ✅ |
| 2 | `saveVariable()` | form → validate + push/update | SPEC §8 rule 1/2 | ✅ |
| 3 | `deleteVariable()` | maBien → validate rule 3 | Chặn xoá nếu đang dùng | ✅ |
| 4 | BE endpoint (BA §2.4) | — | — | 🔒 Cấm tạo |

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `uk.fn/.../view/form/101/a/index.vue` | Method-01 |
| `uk.fn/.../view/form/101/a/form101.a.vm.ts` | Method-01 |
| `uk.fn/.../view/form/101/a/form101.a.style.css` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] 14 biến seed khớp field flat `data002.a.vm.ts`/`sys102.a.vm.ts`
- [ ] Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern theo `view/cf/101/a/`
- [ ] `npm run uk -- sync` + Test FE-only PASS
