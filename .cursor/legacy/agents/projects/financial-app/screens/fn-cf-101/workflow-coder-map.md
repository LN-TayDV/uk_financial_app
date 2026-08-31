# fn-cf-101 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../framework/process/bareme.md)
>
> ⚠️ **Chưa có API thật.** Đây là màn CRUD form — 5 nút (Sửa/Xóa/Kiểm tra kết nối/Lưu/Hủy) đều phải
> thật sự phản hồi trên mock local state (bài học từ SPA gốc: SPEC §12 mục 2 ghi nhận bản đầu có
> 0 `<script>`, tất cả nút "chết" — phải tránh lặp lại khi Vue hoá).

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại) |

---

# Method-01 — CRUD tài khoản mock

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[cf101.a.vm.ts]
  V --> LIST[Mock accounts list]
  LIST -->|Sửa| FORM[Nạp dòng vào formModel]
  FORM -->|Lưu| LIST
  LIST -->|Xóa + confirm modal| LIST2[Xóa dòng khỏi list]
  FORM -->|Kiểm tra kết nối| TEST[Mock loading → success]
  FORM -->|Hủy| RESET[Reset formModel ban đầu]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `formModel`, `editingId` | `accounts[]` cập nhật |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|-----------------|-----------|---------|
| 1 | `Cf101A.editAccount(id)` | id → nạp `formModel` | Sửa | ✅ |
| 2 | `Cf101A.deleteAccount(id)` | id + confirm → xóa khỏi `accounts[]` | Xóa | ✅ |
| 3 | `Cf101A.testConnection()` | — → mock loading/success | Kiểm tra kết nối | ✅ |
| 4 | `Cf101A.saveAccount()` | `formModel` → ghi đè/thêm `accounts[]`, mặc định `TenChuTK=TenDoanhNghiep` | Lưu | ✅ |
| 5 | `Cf101A.cancelEdit()` | — → reset `formModel` | Hủy | ✅ |
| 6 | BE endpoint `/settings/cf/accounts*` | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Mọi ctx module BE cho `cf`/Open Banking.
- `uk.fn/fn.ctx/ffr`.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/cf/101/a/index.vue` | Method-01 |
| `view/cf/101/a/cf101.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] Cả 5 nút (Sửa/Xóa/Kiểm tra kết nối/Lưu/Hủy) đều phản hồi thật trên mock state
- [ ] `TenChuTK` mặc định = tên DN, cho phép sửa
- [ ] Test FE-only PASS
