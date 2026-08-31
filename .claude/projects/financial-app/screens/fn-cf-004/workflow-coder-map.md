# fn-cf-004 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../framework/process/bareme.md)
>
> ⚠️ **Chưa có API thật.** Điểm cần cẩn trọng: badge "Trạng thái hợp lệ TCTD" (VB-17) là trọng tâm
> UAT của màn — mock phải có ít nhất 1 hợp đồng KHÔNG hợp lệ để test có ý nghĩa, không để tất cả
> mock đều "Hợp lệ" cho gọn.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại) |

---

# Method-01 — `mount()` / đối chiếu TCTD mock

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[cf004.a.vm.ts]
  V --> MOCK_C[Mock danh mục hợp đồng]
  V --> MOCK_T[Mock danh sách TCTD cấp phép — cục bộ]
  MOCK_C --> CHECK{TCTD trong danh sách?}
  MOCK_T --> CHECK
  CHECK -->|Có| OK[trangThaiTCTD = Hợp lệ]
  CHECK -->|Không| WARN[trangThaiTCTD = Cảnh báo + banner toàn màn]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | Mock `contracts[]`, mock `authorizedCounterparties[]` | `contracts[].trangThaiTCTD`, `hasUnverified: boolean` |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|-----------------|-----------|---------|
| 1 | `Cf004A.mount()` | — → mock KPI + contracts + authorizedCounterparties | Khởi tạo dữ liệu demo | ✅ |
| 2 | `Cf004A.checkContractStatus()` | contract.TCTDDoiTac vs mock list → trangThaiTCTD | Đối chiếu VB-17 | ✅ — **phải có case cảnh báo thật trong mock** |
| 3 | `Cf004A.exportExcel()` | mock contracts → file | Xuất Excel | ✅ |
| 4 | BE endpoint `/cf/fx/*`, `/settings/cf/authorized-fx-counterparties` | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Mọi ctx module BE cho `cf`/phái sinh ngoại hối.
- `uk.fn/fn.ctx/ffr`.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/cf/004/a/index.vue` | Method-01 |
| `view/cf/004/a/cf004.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] Mock có ít nhất 1 hợp đồng TCTD chưa xác minh để badge cảnh báo có ý nghĩa test
- [ ] Test FE-only PASS
