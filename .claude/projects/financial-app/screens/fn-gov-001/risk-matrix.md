# fn-gov-001 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend)

Màn `fn-gov-001` **chưa có entity/API thật** — toàn bộ dữ liệu (ma trận sẵn sàng, certification,
audit log) là mock hard-code trong `gov001.a.vm.ts`. Rủi ro chính KHÔNG phải "sửa sai logic nghiệp
vụ chốt sổ thật" (chưa có) mà là:

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-GOV001-01 | **Scope creep khi Coder tự ý viết BE certification** | Vi phạm luật cứng "new-logic → không tự code"; phải dừng và hỏi user |
| R-GOV001-02 | Ma trận kỳ trong wizard bịa dải số riêng, không khớp `fn-data-001` spine | Domino sang mọi màn tham chiếu kỳ 2024-Q3 "Trống" — phải dùng lại đúng data001 |
| R-GOV001-03 | Rule block (Thiếu/Lỗi) chỉ cảnh báo bằng UI mà không thật sự disable nút | Vi phạm SPEC §8 rule 1/2 — cho phép chốt số sai kỳ chưa đủ dữ liệu |
| R-GOV001-04 | Mở lại (single/dải) không bắt buộc lý do | Vi phạm SPEC §5 `LyDoMoLai` required + rule audit trail |
| R-GOV001-05 | Bulk certify rollback nhầm kỳ đã OK khi có 1 kỳ lỗi | Vi phạm SPEC §8 rule 4 "partial success — không tự rollback" |
| R-GOV001-06 | Tạo component mới thay vì tái dùng `app-approval-layout`/`nts-wizard` | Vi phạm CLAUDE.md "component luôn dùng lại" |

---

## 1. Sơ đồ phụ thuộc (không phải API domino — chưa có API)

```mermaid
flowchart LR
  SPEC[SPEC.md MAIN-GOV-01] --> BA[business-analysis.md]
  SPINE[fn-data-001 spine 10 quý] --> VM[gov001.a.vm.ts mock]
  BA --> VM
  VM --> UI[index.vue]
  UI -->|Mở DATA-01/DATA-06| DATA[fn-data-001 / fn-data-006]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi field mock trong VM | UI hiển thị sai nếu tên field lệch SPEC | TM-01-*, TM-02-01 (test-matrix.md) |
| Đổi dải spine 10 quý | Lệch với ma trận đã hiển thị ở `fn-data-001` tab "Lịch sử đa kỳ" | Đối chiếu thủ công 2 màn |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE certification | Ghi rõ "chỉ FE mock" trong BA §5 | Chỉ tạo `index.vue` + `*.vm.ts` |
| X-03 | Đặt sai field/kiểu so với SPEC §5 | Map field ↔ SPEC | Copy đúng tên field |
| X-08 | Regression cả màn khi sau này nối BE thật | Ghi case ở business-analysis.md §6 | Giữ tên field ổn định |

---

## 3. Ma trận theo method (VM, không phải API)

### Method-01 — `mount()` / mock ma trận kỳ

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | Load `periodMatrix` | 1 | Lệch spine `fn-data-001` | Đối chiếu 10 kỳ + gap 2024-Q3 | ✅ |
| R01-02 | `selectedChecklist` derive | 2 | Sai suy luận Đủ/Thiếu/Stale | UAT-GOV-01/02 | ✅ |

### Method-02 — `certifySingle()` / `confirmReopenSingle()`

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R02-01 | Block khi `hasBlockingChecklist` | 3 | Cho chốt kỳ thiếu dữ liệu | UAT-GOV-02 | ✅ |
| R02-02 | Confirm dialog khi Stale | 4 | Chốt thẳng không hỏi | SPEC §8 rule 3 (áp dụng tương tự single) | ✅ |
| R02-03 | Yêu cầu lý do khi Mở lại | 5 | Cho xác nhận lý do rỗng | UAT-GOV-03 | ✅ |

### Method-03 — `runBulkCertify()` / wizard

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R03-01 | `wizardMatrix` packStatus | 6 | Warn/Thiếu tính sai | UAT-GOV-05 | ✅ |
| R03-02 | Partial success không rollback | 7 | Rollback nhầm kỳ OK khi có lỗi | UAT-GOV-06 | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật**, xem workflow.md §1.6.

---

## 5. BA §9 template

- Risk ID: R-GOV001-01…06
- API regression: N/A — chưa có API
- I/O contract: giữ nguyên tên field mock theo SPEC §5 (chuẩn bị cho nối BE sau)
- 🔒 không đụng: mọi ctx module BE mới cho `gov`, dải spine 10 quý gốc của `fn-data-001`

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Field mock khớp tên trong SPEC §5
- [ ] Component tái dùng từ catalog `vue-ui` (`app-approval-layout`, `nts-wizard`)
- [ ] Ma trận kỳ khớp spine `fn-data-001`
- [ ] Test FE-only PASS
