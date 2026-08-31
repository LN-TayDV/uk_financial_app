# fn-sys-104 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
>
> ⚠️ **Chưa có API/RBAC thật.** Ma trận phân quyền chỉ mock cấp module (8 dòng), 3 nút
> (Lưu/Hủy/Khôi phục mặc định) đều phải phản hồi thật trên mock state. Rule cứng: QTV không được
> tự thu hẹp quyền.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE/RBAC thật (chưa tồn tại) |

---

# Method-01 — Ma trận phân quyền (mock)

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[sys104.a.vm.ts]
  V --> MATRIX[Mock matrix 8 module × 4 vai trò]
  MATRIX -->|Đổi ô| CHECK{role === QTV bị thu hẹp?}
  CHECK -->|Có| BLOCK[Chặn + lỗi 'Không thể thu hẹp QTV']
  CHECK -->|Không| MATRIX
  MATRIX -->|Lưu| STATE[Ghi mock state]
  MATRIX -->|Khôi phục mặc định| DEFAULT[Reset defaultMatrix factory]
  MATRIX -->|Hủy| ORIGINAL[Reset originalMatrix]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `matrix[]`, `originalMatrix[]`, `defaultMatrix[]` | mock state cập nhật |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|-----------------|-----------|---------|
| 1 | `Sys104A.updatePermission(module, role, value)` | module+role+value → cập nhật ô, chặn nếu thu hẹp QTV | Đổi ô | ✅ |
| 2 | `Sys104A.savePermissionMatrix()` | `matrix[]` → ghi mock state | Lưu | ✅ |
| 3 | `Sys104A.restoreDefaultMatrix()` | — → `matrix = defaultMatrix` | Khôi phục mặc định | ✅ |
| 4 | `Sys104A.cancelEdit()` | — → `matrix = originalMatrix` | Hủy | ✅ |
| 5 | BE endpoint `/settings/sys/permissions` | — | — | 🔒 Cấm tạo |
| 6 | RBAC runtime thật (`invalidate session cache`) | — | — | 🔒 Cấm — thuộc platform `uk.core`, ngoài scope |

### 🔒 Không đụng

- Mọi ctx module BE cho `sys`.
- Cơ chế RBAC/permission cache thật của `uk.core`.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/sys/104/a/index.vue` | Method-01 |
| `view/sys/104/a/sys104.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] Ma trận đủ 8 dòng module (gồm APAR)
- [ ] QTV không thể bị thu hẹp — validate chặn đúng
- [ ] Cả 3 nút (Lưu/Hủy/Khôi phục mặc định) phản hồi thật
- [ ] Test FE-only PASS
