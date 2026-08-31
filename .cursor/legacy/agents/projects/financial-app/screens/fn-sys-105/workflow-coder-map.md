# fn-sys-105 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
>
> ⚠️ **Chưa có API thật.** Kỳ hiện tại + hạn nộp là form Setting đơn giản — 2 nút (Lưu/Hủy). Badge
> trạng thái chỉ mock cố định (module DATA chưa bootstrap). **Không** đụng topbar `UI-PERIOD-BAR`.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại) hoặc `UI-PERIOD-BAR` topbar |

---

# Method-01 — Kỳ phân tích hiện tại (mock)

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[sys105.a.vm.ts]
  V --> SPINE[Mock periodSpine + kyHienTai]
  SPINE -->|Đổi kỳ| SPINE
  SPINE -->|Nhập hạn nộp| DEADLINE[hanNopBctcNam]
  SPINE -->|Lưu| STATE[Ghi mock state]
  SPINE -->|Hủy| RESET[Reset về ban đầu]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `kyHienTai`, `hanNopBctcNam`, `periodSpine[]` | mock state cập nhật |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|-----------------|-----------|---------|
| 1 | `Sys105A.selectPeriod(periodId)` | periodId → `kyHienTai` (chỉ từ `periodSpine`) | Đổi kỳ | ✅ |
| 2 | `Sys105A.updateDeadline(date)` | date → `hanNopBctcNam` | Nhập hạn nộp | ✅ |
| 3 | `Sys105A.saveCurrentPeriod()` | state → ghi mock | Lưu | ✅ |
| 4 | `Sys105A.cancelEdit()` | — → reset ban đầu | Hủy | ✅ |
| 5 | BE endpoint `/settings/sys/current-period` | — | — | 🔒 Cấm tạo |
| 6 | `UI-PERIOD-BAR`/topbar toàn hệ thống | — | — | 🔒 Cấm — gap riêng, ngoài scope task này |

### 🔒 Không đụng

- Mọi ctx module BE cho `sys`.
- Component/composable topbar `UI-PERIOD-BAR` dùng chung toàn hệ thống.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/sys/105/a/index.vue` | Method-01 |
| `view/sys/105/a/sys105.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] `KyHienTai` chỉ chọn từ `periodSpine` mock hợp lệ
- [ ] Badge trạng thái chỉ mock cố định
- [ ] Không đụng `UI-PERIOD-BAR`/topbar
- [ ] Test FE-only PASS
