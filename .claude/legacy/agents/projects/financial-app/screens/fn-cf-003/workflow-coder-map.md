# fn-cf-003 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../framework/process/bareme.md)
>
> ⚠️ **Chưa có API thật.** Điểm cần cẩn trọng nhất của màn này: **dual view đã chốt (G4)** —
> `RANGE_5Y` (mặc định, 5 cột năm) và `FILING_2COL` (2 cột, dùng khi xuất PDF) — Coder **không được**
> chỉ implement 1 view rồi gọi là xong.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại) |

---

# Method-01 — `setViewMode()` / dual view RANGE_5Y ↔ FILING_2COL

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[cf003.a.vm.ts]
  V --> MODE{viewMode}
  MODE -->|RANGE_5Y| M5[matrixRows 5 năm + line + waterfall]
  MODE -->|FILING_2COL| M2[filingRows Năm nay/Năm trước]
  V --> PDF[exportPdf luôn build FILING_2COL cho kyBaoCao]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `kyBaoCao`, `phuongPhap`, `viewMode` | `matrixRows[]` (5Y) hoặc `filingRows[]` (2 cột) |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|-----------------|-----------|---------|
| 1 | `Cf003A.mount()` | — → mock 5 năm B03 | Khởi tạo dữ liệu demo | ✅ |
| 2 | `Cf003A.setViewMode(mode)` | mode → đổi hiển thị, giữ `kyBaoCao` | Đổi ViewMode | ✅ |
| 3 | `Cf003A.exportPdf()` | `kyBaoCao` → build FILING_2COL mock, xuất file | Xuất PDF luôn 2 cột | ✅ |
| 4 | BE endpoint `/cf/b03*` | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Mọi ctx module BE cho `cf`/BCTC B03.
- `uk.fn/fn.ctx/ffr`.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/cf/003/a/index.vue` | Method-01 |
| `view/cf/003/a/cf003.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] Cả 2 view `RANGE_5Y` (5 cột năm thật, không rút gọn) và `FILING_2COL` đều có trong mock
- [ ] `exportPdf()` luôn build FILING_2COL bất kể viewMode UI đang ở đâu
- [ ] Test FE-only PASS
