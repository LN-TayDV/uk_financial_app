# fn-cfo-011 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
> Bổ sung [workflow.md](./workflow.md).
>
> ⚠️ **Chưa có API thật.** Màn này **KHÔNG cross-screen** — chỉ 1 Method, 3 file mới, không sửa file khác.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| 🔒 | **Cấm đụng** — BE thật; mọi file ngoài `view/cfo/011/a/` (không cross-screen như 2 task trước) |

---

# Method-01 — `mount()` / load mock lịch sử gọi vốn (EVIDENCED 100%)

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V["cfo011.a.vm.ts — ScreenModel"]
  V --> MOCK["Mock 4 vòng gọi vốn — copy nguyên business-analysis.md §2.2/§2.3"]
  MOCK --> STATE[ref/computed state theo field BA §2.1]
  STATE --> P
```

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 1 | `mount()` | — → set mock 4 vòng gọi vốn + Exit scenario | Khởi tạo dữ liệu | ✅ |
| 2 | `capitalHistoryRows` (computed hoặc const) | mock → bảng §2.2 | Bảng lịch sử gọi vốn | ✅ |
| 3 | `exitScenarioRows` (computed hoặc const) | mock → bảng §2.3 | Bảng Exit + ROI | ✅ |
| 4 | `tongVonDaHuyDong`/`dinhGiaVongGanNhat`/`soHuuNhaSangLap`/`roiExitGiaDinh` (computed) | dòng dữ liệu → 4 KPI card | KPI strip | ✅ |
| 5 | action handlers (BA §2.6) | user input → cập nhật state/điều hướng | Các nút hành động | ✅ |
| 6 | BE endpoint (BA §2.7) | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Bất kỳ `@RestController`/ctx module BE nào — chưa tồn tại, không được tạo.
- **Mọi file ngoài `view/cfo/011/a/`** — kể cả `cfo009.a.vm.ts` (chỉ điều hướng TỚI, không sửa).

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `uk.fn/.../view/cfo/011/a/index.vue` | Method-01 |
| `uk.fn/.../view/cfo/011/a/cfo011.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA §1.2 (khung diễn giải) trước khi viết bất kỳ text nào lên UI
- [ ] Không tạo file Java/ctx module nào
- [ ] Số liệu §2.2/§2.3 copy CHÍNH XÁC — không tính lại, không làm tròn khác
- [ ] Ghi chú USD/giả định xuất hiện đúng vị trí (BA §2.5 quy tắc 3-4)
- [ ] Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern theo `view/apar/003/a/` hoặc `view/cfo/010/a/`
- [ ] **KHÔNG có file nào khác trong diff** — `git diff --stat` chỉ được liệt kê 3 file mới dưới `view/cfo/011/a/`
- [ ] Test FE-only PASS
