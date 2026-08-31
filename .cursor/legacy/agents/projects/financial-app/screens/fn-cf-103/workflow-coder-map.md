# fn-cf-103 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../framework/process/bareme.md)
>
> ⚠️ **Chưa có API thật.** Bản gốc SPA (SPEC §12 mục 2) từng thiếu hẳn khối modal add/edit (gap
> thiết kế, không chỉ thiếu JS) — khi Vue hoá phải có form/modal thật để Thêm/Sửa hoạt động, không
> chỉ hiển thị bảng tĩnh.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại) |

---

# Method-01 — CRUD TCTD mock qua modal

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[cf103.a.vm.ts]
  V --> LIST[Mock counterparties list]
  LIST -->|Thêm/Sửa| MODAL[Modal form: tên + checkbox loại hình + ghi chú]
  MODAL -->|Lưu| LIST
  MODAL -->|Hủy| CLOSE[Đóng modal, không đổi list]
  V --> BIENDO[bienDoGiaoDich — Lưu/Hủy riêng]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `formModel` (modal), `bienDoGiaoDich` | `counterparties[]`, `bienDoGiaoDich` cập nhật |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|-----------------|-----------|---------|
| 1 | `Cf103A.addCounterparty()` | mở modal rỗng → dòng mới sau Lưu | Thêm TCTD | ✅ |
| 2 | `Cf103A.editCounterparty(id)` | id → nạp modal | Sửa TCTD | ✅ |
| 3 | `Cf103A.saveCounterparty()` | `formModel` → ghi đè/thêm `counterparties[]` | Lưu TCTD | ✅ |
| 4 | `Cf103A.saveBienDo()` | `bienDoGiaoDich` → cập nhật state | Lưu biên độ | ✅ |
| 5 | BE endpoint `/settings/cf/authorized-fx-counterparties` | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Mọi ctx module BE cho `cf`/VB-17.
- `uk.fn/fn.ctx/ffr`.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/cf/103/a/index.vue` | Method-01 |
| `view/cf/103/a/cf103.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] Modal Thêm/Sửa TCTD thật sự tồn tại và hoạt động (không lặp gap thiết kế của SPA gốc)
- [ ] Test FE-only PASS
