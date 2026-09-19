# fn-sys-101 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
>
> ⚠️ **Chưa có API thật.** Đây là màn form Setting đơn giản — 2 nút (Lưu/Hủy) + 1 modal cảnh báo
> (đổi Thông tư). Modal chỉ text tĩnh vì `SET-DATA-02` chưa bootstrap.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại) |

---

# Method-01 — Form DN & chế độ BCTC (mock)

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[sys101.a.vm.ts]
  V --> FORM[formModel 7 field]
  FORM -->|Đổi CheDoKeToan| WARN[showRemapWarning = true — text tĩnh]
  FORM -->|Lưu| STATE[Ghi đè mock state]
  FORM -->|Hủy| RESET[Reset formModel ban đầu]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `formModel` | mock state cập nhật |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|-----------------|-----------|---------|
| 1 | `Sys101A.onChangeCheDoKeToan()` | giá trị mới → `showRemapWarning=true` | Cảnh báo remap | ✅ |
| 2 | `Sys101A.saveCompanyInfo()` | `formModel` → ghi đè mock state | Lưu | ✅ |
| 3 | `Sys101A.cancelEdit()` | — → reset `formModel` | Hủy | ✅ |
| 4 | BE endpoint `/settings/sys/company` | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Mọi ctx module BE cho `sys`.
- Bất kỳ navigate thật tới `SET-DATA-02` (chưa bootstrap).

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/sys/101/a/index.vue` | Method-01 |
| `view/sys/101/a/sys101.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] `NamTaiChinhBatDau` = `<input type="number" min="1" max="12">`
- [ ] Đổi `CheDoKeToan` → modal cảnh báo remap hiện đúng (text tĩnh)
- [ ] Test FE-only PASS
