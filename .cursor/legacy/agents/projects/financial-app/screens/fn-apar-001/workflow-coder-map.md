# fn-apar-001 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
> Bổ sung [workflow.md](./workflow.md) — quét nhanh → surgical fix, không phá cả màn.
>
> ⚠️ **Chưa có API thật** — mọi "API-0X" là placeholder cho VM method sẽ dùng mock data,
> KHÔNG phải endpoint BE có thể gọi. Coder Phase 2 chỉ viết `index.vue` + `*.vm.ts` với dữ liệu
> hard-code, không tạo route/@RestController nào.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại — không được tạo) |

---

# Method-01 — `mount()` / load mock AR + tính bucket

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V["apar001.a.vm.ts — ScreenModel"]
  V --> MOCK["Mock AR (5 hoá đơn, khớp data004.a.vm.ts)"]
  MOCK --> CALC["computeBucket(dpd) — cùng công thức data004"]
  CALC --> STATE[ref/computed state theo field BA §2]
  STATE --> P
```

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 1 | `mount()` | — → set mock AR + DSO 24M | Khởi tạo dữ liệu demo | ✅ |
| 2 | `arRows` (computed) | AR invoices + asOf → dpd/bucket | Aging snapshot | ✅ |
| 3 | `dso24m`/`dsoDelta*`/`dsoCagr` (computed) | mảng 24 tháng → Δ MoM/YoY/CAGR | Time-series DSO | ✅ |
| 4 | action handlers (BA §2.4) | user input → cập nhật state/điều hướng | Các nút hành động | ✅ |
| 5 | BE endpoint (BA §2.5) | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Bất kỳ `@RestController`/ctx module BE nào cho `apar` — chưa tồn tại, không được tạo trong task này.
- Số liệu AR trong `data004.a.vm.ts` — chỉ đọc lại, không sửa file đó.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/index.vue` | Method-01 |
| `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/apar001.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6 (xác nhận chưa có BE)
- [ ] Không tạo file Java/ctx module nào
- [ ] Không rewrite method/class ngoài scope BA
- [ ] Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern theo `view/data/004/a/` hoặc `view/cfo/007/a/`
- [ ] Test FE-only PASS (test-matrix.md)
