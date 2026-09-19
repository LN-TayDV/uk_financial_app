# fn-apar-002 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
> Bổ sung [workflow.md](./workflow.md) — quét nhanh → surgical fix, không phá cả màn.
>
> ⚠️ **Chưa có API thật** — mọi "API-0X" là placeholder cho VM method sẽ dùng mock data,
> KHÔNG phải endpoint BE có thể gọi.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại — không được tạo) |

---

# Method-01 — `mount()` / load mock AP + tính bucket + lịch 7N

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V["apar002.a.vm.ts — ScreenModel"]
  V --> MOCK["Mock AP (4 hoá đơn, khớp data004.a.vm.ts)"]
  MOCK --> CALC["computeBucket(dpd) + weekWindow(asOf, asOf+7)"]
  CALC --> STATE[ref/computed state theo field BA §2]
  STATE --> P
```

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 1 | `mount()` | — → set mock AP + DPO 24M | Khởi tạo dữ liệu demo | ✅ |
| 2 | `apRows` (computed) | AP invoices + asOf → dpd/bucket | AP aging snapshot | ✅ |
| 3 | `weekSchedule` (computed) | AP invoices + asOf → lịch 7 ngày | "Đến hạn 7 ngày" | ✅ |
| 4 | `tietKiemCkSom` (computed) | Còn nợ × %CK sớm (từ `fn-apar-101`) | Mô phỏng tiết kiệm | ✅ |
| 5 | `dpo24m`/`dpoDelta*`/`dpoCagr` (computed) | mảng 24 tháng → Δ MoM/YoY/CAGR | Time-series DPO | ✅ |
| 6 | action handlers (BA §2.5) | user input → cập nhật state/điều hướng | Các nút hành động | ✅ |
| 7 | BE endpoint (BA §2.6) | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Bất kỳ `@RestController`/ctx module BE nào cho `apar` — chưa tồn tại, không được tạo trong task này.
- Số liệu AP trong `data004.a.vm.ts` — chỉ đọc lại, không sửa file đó.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/002/a/index.vue` | Method-01 |
| `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/002/a/apar002.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6 (xác nhận chưa có BE)
- [ ] Không tạo file Java/ctx module nào
- [ ] Không rewrite method/class ngoài scope BA
- [ ] Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern theo `view/data/004/a/` hoặc `view/cfo/001/a/`
- [ ] Test FE-only PASS (test-matrix.md)
