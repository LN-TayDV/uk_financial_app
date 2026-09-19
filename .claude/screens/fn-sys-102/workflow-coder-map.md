# fn-sys-102 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
>
> ⚠️ **Chưa có API thật.** Bảng thuế TNDN theo năm — 2 năm quá khứ **phải** readonly, năm hiện tại
> + 2 năm tới sửa được. Không nối "feed SET-CFO-01" thật (module CFO chưa bootstrap).

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại) |

---

# Method-01 — Bảng thuế TNDN theo năm (mock)

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[sys102.a.vm.ts]
  V --> TABLE[Mock taxTable năm × %]
  TABLE -->|Sửa % năm hiện tại/tương lai| TABLE
  TABLE -->|Lưu| STATE[Ghi đè mock state]
  TABLE -->|Hủy| RESET[Reset taxTable ban đầu]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `taxTable[]`, `phuongPhapVat`, `kyKeKhaiVat` | mock state cập nhật |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|-----------------|-----------|---------|
| 1 | `Sys102A.updateTaxRate(year, rate)` | year+rate → cập nhật `taxTable[]` (chỉ năm không-readonly) | Sửa % năm | ✅ |
| 2 | `Sys102A.saveTaxModel()` | `taxTable[]`+meta → ghi đè mock state | Lưu | ✅ |
| 3 | `Sys102A.cancelEdit()` | — → reset `taxTable[]`/meta | Hủy | ✅ |
| 4 | BE endpoint `/settings/sys/tax-model` | — | — | 🔒 Cấm tạo |
| 5 | Kết nối thật `SET-CFO-01` | — | — | 🔒 Cấm — module CFO chưa bootstrap |

### 🔒 Không đụng

- Mọi ctx module BE cho `sys`.
- Bất kỳ liên kết thật tới màn/module CFO (chưa tồn tại).

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/sys/102/a/index.vue` | Method-01 |
| `view/sys/102/a/sys102.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] 2 năm quá khứ readonly, 3 năm còn lại sửa được
- [ ] Không tạo liên kết thật tới SET-CFO-01
- [ ] Test FE-only PASS
