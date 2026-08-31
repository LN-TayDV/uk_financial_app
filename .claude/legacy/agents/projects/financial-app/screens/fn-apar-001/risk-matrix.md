# fn-apar-001 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend)

Màn `fn-apar-001` **chưa có entity/API thật** — toàn bộ dữ liệu là mock hard-code trong `*.vm.ts`,
nhưng phần AR **phải khớp chính xác** với `fn-data-004` (đã bootstrap thật). Rủi ro chính:

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-FN-APAR-001-01 | Scope creep khi Coder tự ý viết BE | Vi phạm luật cứng "new-logic → không tự code" |
| R-FN-APAR-001-02 | Số liệu AR lệch với `fn-data-004` | Phá "nguồn dữ liệu thật" đã tuyên bố — khác hẳn mock độc lập thông thường |
| R-FN-APAR-001-03 | Bịa DIO để tính CCC | Vi phạm "cấm bịa số liệu" — CCC phải hiển thị N/A |
| R-FN-APAR-001-04 | DSO kỳ hiện tại lệch 52 (giá trị đã dùng ở `fn-cfo-007`) | Phá vòng lặp canonical hai màn đã tham chiếu nhau |
| R-FN-APAR-001-05 | Tạo component mới thay vì tái dùng catalog `vue-ui` | Vi phạm CLAUDE.md "component luôn dùng lại" |
| R-FN-APAR-001-06 | Σ 5 bucket ≠ TongPhaiThu | Vi phạm UAT-APAR01-04 |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC["SPEC.md MAIN-APAR-01"] --> BA[business-analysis.md]
  DATA004["data004.a.vm.ts (AR_INVOICES)"] --> BA
  CFO007["cfo007.a.vm.ts (DSO=52)"] --> BA
  BA --> VM["apar001.a.vm.ts mock"]
  VM --> UI[index.vue]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi số liệu AR trong VM | Lệch với `data004.a.vm.ts` → phá cam kết "nguồn thật" | TM-01-* |
| Đổi DSO kỳ hiện tại | Lệch với `cfo007.a.vm.ts` metric `dso` | TM-01-* |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" trong BA §5 | Chỉ tạo `index.vue` + `*.vm.ts` |
| X-03 | Đặt sai field/kiểu so với SPEC §5 | Map field ↔ SPEC | Copy đúng tên field |
| X-08 | Regression cả màn khi sau này nối BE thật | Ghi case ở business-analysis.md §6 | Giữ tên field ổn định |

---

## 3. Ma trận theo method (VM, không phải API)

### Method-01 — `mount()` / mock AR + bucket

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R01-01 | Load mock AR | Số liệu lệch `data004` | Đối chiếu §2.2 business-analysis.md | ✅ |
| R01-02 | Tính bucket | Sai công thức dpd/cutoffs | So khớp §5.1 SPEC | ✅ |
| R01-03 | DSO 24M | Kỳ hiện tại ≠ 52 | So khớp `cfo007.a.vm.ts` | ✅ |
| R01-04 | CCC | Bịa DIO | Hiển thị N/A | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật**, xem workflow.md §1.6.

---

## 5. BA §9 template

- Risk ID: R-FN-APAR-001-01…06
- API regression: N/A — chưa có API
- I/O contract: giữ nguyên tên field mock theo SPEC §5
- 🔒 không đụng: mọi ctx module BE mới; số liệu gốc trong `data004.a.vm.ts`/`cfo007.a.vm.ts`

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Field mock khớp tên trong SPEC §5
- [ ] Số liệu AR khớp `data004.a.vm.ts`; DSO hiện tại = 52 khớp `cfo007.a.vm.ts`
- [ ] CCC = N/A, không bịa DIO
- [ ] Component tái dùng từ catalog `vue-ui`
- [ ] Test FE-only PASS
