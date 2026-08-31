# fn-sys-106 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
>
> ⚠️ **Chưa có API thật.** 3/4 field là **label readonly MVP-lock** — chỉ `DonViTienMacDinh` chỉnh
> được. Coder **không** được biến 3 label kia thành input.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại) hoặc mở khóa 3 label MVP |

---

# Method-01 — Locale VN cố định (mock)

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[sys106.a.vm.ts]
  V --> LOCK["3 label MVP-lock (hard-code, không state)"]
  V --> CUR[donViTienMacDinh — dropdown]
  CUR -->|Đổi| CUR
  CUR -->|Lưu| STATE[Ghi mock state]
  CUR -->|Hủy| RESET[Reset về ban đầu]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `donViTienMacDinh` | mock state cập nhật |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|-----------------|-----------|---------|
| 1 | `Sys106A.selectCurrency(code)` | code → `donViTienMacDinh` | Đổi đơn vị tiền | ✅ |
| 2 | `Sys106A.saveLocale()` | state → ghi mock | Lưu | ✅ |
| 3 | `Sys106A.cancelEdit()` | — → reset ban đầu | Hủy | ✅ |
| 4 | Render `NgonNgu`/`DinhDangNgay`/`DinhDangTien` | — → label readonly cố định | MVP lock | ⚠️ chỉ sửa nếu bug hiển thị, không thêm input |
| 5 | BE endpoint `/settings/sys/locale` | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Mọi ctx module BE cho `sys`.
- Không dựng input cho 3 label MVP-lock.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/sys/106/a/index.vue` | Method-01 |
| `view/sys/106/a/sys106.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] 3 label MVP-lock render readonly, không phải input
- [ ] `DonViTienMacDinh` mặc định VND, chỉnh được
- [ ] Test FE-only PASS
