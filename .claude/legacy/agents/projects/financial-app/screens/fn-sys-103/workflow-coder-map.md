# fn-sys-103 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
>
> ⚠️ **MERGE stub — không phải CRUD.** SPEC §12 mục 1 đã xác nhận (16/07/2026): CRUD tài khoản đầy
> đủ ở `SET-CF-01`/`fn-cf-101`. Màn này chỉ 1 dropdown "TK mặc định" + 1 link mở cấu hình chi tiết.
> Coder **không** dựng lại form CRUD 5 nút như `fn-cf-101`.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại) hoặc CRUD ở `fn-cf-101` |

---

# Method-01 — Chọn TK mặc định + link cấu hình (mock)

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[sys103.a.vm.ts]
  V --> LIST[Mock accountOptions — riêng, độc lập fn-cf-101]
  LIST -->|Chọn TK mặc định| SEL[taiKhoanMacDinh]
  SEL -->|Lưu| STATE[Ghi mock state]
  SEL -->|Hủy| RESET[Reset lựa chọn ban đầu]
  P -->|Mở cấu hình chi tiết| NAV[router.push '/view/cf/101/a' — route thật]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `taiKhoanMacDinh`, `mockAccountOptions[]` | mock state cập nhật |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|-----------------|-----------|---------|
| 1 | `Sys103A.selectDefaultAccount(id)` | id → `taiKhoanMacDinh` | Chọn TK | ✅ |
| 2 | `Sys103A.saveBankDefault()` | `taiKhoanMacDinh` → ghi mock state | Lưu | ✅ |
| 3 | `Sys103A.cancelEdit()` | — → reset lựa chọn | Hủy | ✅ |
| 4 | `Sys103A.openCf101()` | — → `router.push('/view/cf/101/a')` | Mở cấu hình chi tiết | ✅ |
| 5 | CRUD tài khoản đầy đủ | — | — | 🔒 Cấm — thuộc `fn-cf-101`, không dựng lại ở đây |
| 6 | BE endpoint `/settings/sys/bank-default` | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Mọi ctx module BE cho `sys`.
- CRUD tài khoản (Thêm/Sửa/Xóa/Kiểm tra kết nối) — thuộc `fn-cf-101`, không dựng lại.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/sys/103/a/index.vue` | Method-01 |
| `view/sys/103/a/sys103.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6 + SPEC §12 mục 1 (xác nhận MERGE stub)
- [ ] Không tạo file Java/ctx module nào
- [ ] Không dựng lại CRUD tài khoản (chỉ 1 dropdown + 1 link)
- [ ] Link "Mở cấu hình chi tiết" navigate đúng route thật `fn-cf-101`
- [ ] Test FE-only PASS
