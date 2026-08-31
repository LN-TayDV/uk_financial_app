# fn-form-001 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
> Bổ sung [workflow.md](./workflow.md) — quét nhanh → surgical fix, không phá cả màn.
>
> ⚠️ **Chưa có API thật** — mọi "API-0X" là placeholder cho VM method sẽ dùng mock data,
> KHÔNG phải endpoint BE có thể gọi.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại — không được tạo) |

---

# Method-01 — `mount()` / load catalog mock

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V["form001.a.vm.ts — ScreenModel"]
  V --> CAT["buildCatalog() — 39 công thức curated"]
  CAT --> STATE["ref catalog + computed filtered()"]
  STATE --> P
```

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 1 | `buildCatalog()` | — → `Form001Formula[]` | Catalog 39 CT, nguồn `formulas-map.md` | ✅ |
| 2 | `filtered` (computed) | boLocNhom + tuKhoa → list | Lọc nhóm/tìm kiếm | ✅ |
| 3 | `tinhThu()` | `selected.compute()` → `Form001ComputeStep` | Tính thử — chỉ P1 + #186/#187 có `compute` | ✅ |
| 4 | `nhanBan()` | — → `navigateToScreenId('FORM002_A')` | Nút Nhân bản | ✅ |
| 5 | `toggleDongBang()` | maCongThuc → đổi `trangThai` | Đóng băng/Bỏ đóng băng | ✅ |
| 6 | BE endpoint (BA §2.4) | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Bất kỳ `@RestController`/ctx module BE nào cho `form` — chưa tồn tại.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `uk.fn/.../view/form/001/a/index.vue` | Method-01 |
| `uk.fn/.../view/form/001/a/form001.a.vm.ts` | Method-01 |
| `uk.fn/.../view/form/001/a/form001.a.style.css` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] Không rewrite method/class ngoài scope BA
- [ ] Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern theo `view/cf/101/a/` hoặc `view/gov/001/a/`
- [ ] Số liệu Tính thử khớp `data002.a.vm.ts`/`sys102.a.vm.ts` — không tự bịa số khác
- [ ] Test FE-only PASS (test-matrix.md) + `npm run uk -- sync` + vue-tsc + build-layers
