# fn-form-002 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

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

# Method-01 — `mount()` / prefill mock

```mermaid
flowchart TD
  P[index.vue] --> V["form002.a.vm.ts — ScreenModel"]
  V --> PRE["Prefill 'bản sao #30 Dupont ROE' (field init)"]
  PRE --> STATE[ref state]
  STATE --> P
```

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|----------------|-----------|---------|
| 1 | field init | — → prefill demo | Khởi tạo dữ liệu demo | ✅ |
| 2 | `kiemTraCuPhap()` | `bieuThuc` → `syntaxOk`/`errorMessage` | Validate ngoặc + biến | ✅ |
| 3 | `luuNhap()`/`luuVaKichHoat()` | — → `trangThai` | Đổi trạng thái | ✅ |
| 4 | `chayThu()`/`huy()` | — → `navigateToScreenId` | Điều hướng | ✅ |
| 5 | BE endpoint | — | — | 🔒 Cấm tạo |

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `uk.fn/.../view/form/002/a/index.vue` | Method-01 |
| `uk.fn/.../view/form/002/a/form002.a.vm.ts` | Method-01 |
| `uk.fn/.../view/form/002/a/form002.a.style.css` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] Danh mục biến khớp `form101.a.vm.ts` — không bịa biến
- [ ] Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern theo `view/cf/101/a/`
- [ ] `npm run uk -- sync` + Test FE-only PASS
