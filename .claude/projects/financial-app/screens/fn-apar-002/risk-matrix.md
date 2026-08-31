# fn-apar-002 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend)

Màn `fn-apar-002` **chưa có entity/API thật** — toàn bộ dữ liệu là mock hard-code, nhưng phần AP
**phải khớp chính xác** với `fn-data-004` (đã bootstrap thật). Rủi ro chính:

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-FN-APAR-002-01 | Scope creep khi Coder tự ý viết BE hoặc tạo lệnh chi thật | Vi phạm luật cứng "new-logic" và SPEC §8 "không tạo lệnh chi" |
| R-FN-APAR-002-02 | Số liệu AP lệch với `fn-data-004` | Phá "nguồn dữ liệu thật" đã tuyên bố |
| R-FN-APAR-002-03 | %CK sớm không khớp `fn-apar-101` | Hai màn tham chiếu chéo lệch số |
| R-FN-APAR-002-04 | Tạo component mới thay vì tái dùng catalog `vue-ui` | Vi phạm CLAUDE.md "component luôn dùng lại" |
| R-FN-APAR-002-05 | Σ 5 bucket ≠ TongPhaiTra | Vi phạm UAT-APAR02-05 |
| R-FN-APAR-002-06 | Lịch 7 ngày tính sai cửa sổ | Vi phạm KPI "Đến hạn 7 ngày" |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC["SPEC.md MAIN-APAR-02"] --> BA[business-analysis.md]
  DATA004["data004.a.vm.ts (AP_INVOICES)"] --> BA
  APAR101["apar101.a.vm.ts (%CK sớm)"] --> BA
  BA --> VM["apar002.a.vm.ts mock"]
  VM --> UI[index.vue]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi số liệu AP trong VM | Lệch với `data004.a.vm.ts` → phá cam kết "nguồn thật" | TM-01-* |
| Đổi %CK sớm | Lệch với `fn-apar-101` (SET-APAR-01) | TM-01-* |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE/lệnh chi thật | Ghi rõ "chỉ FE mock, không tạo lệnh chi" trong BA §5 | Chỉ tạo `index.vue` + `*.vm.ts` |
| X-03 | Đặt sai field/kiểu so với SPEC §5 | Map field ↔ SPEC | Copy đúng tên field |
| X-08 | Regression cả màn khi sau này nối BE thật | Ghi case ở business-analysis.md §6 | Giữ tên field ổn định |

---

## 3. Ma trận theo method (VM, không phải API)

### Method-01 — `mount()` / mock AP + bucket + lịch 7N

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R01-01 | Load mock AP | Số liệu lệch `data004` | Đối chiếu §2.2 business-analysis.md | ✅ |
| R01-02 | Tính bucket | Sai công thức dpd/cutoffs | So khớp §5.1 SPEC/`fn-apar-001` | ✅ |
| R01-03 | Lịch 7 ngày | Sai cửa sổ ngày | So khớp §2.2 business-analysis.md | ✅ |
| R01-04 | Tiết kiệm CK sớm | %CK không khớp `fn-apar-101` | So khớp §2.3 business-analysis.md | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật**, xem workflow.md §1.6.

---

## 5. BA §9 template

- Risk ID: R-FN-APAR-002-01…06
- API regression: N/A — chưa có API
- I/O contract: giữ nguyên tên field mock theo SPEC §5
- 🔒 không đụng: mọi ctx module BE mới; số liệu gốc trong `data004.a.vm.ts`/`apar101.a.vm.ts`

---

## 6. Coder checklist

- [ ] Không tạo file BE nào, không tạo lệnh chi/đề xuất EXP thật
- [ ] Field mock khớp tên trong SPEC §5
- [ ] Số liệu AP khớp `data004.a.vm.ts`; %CK sớm khớp `fn-apar-101`
- [ ] Component tái dùng từ catalog `vue-ui`
- [ ] Test FE-only PASS
