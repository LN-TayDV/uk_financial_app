# fn-form-102 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-FN-FORM-102-01 | Scope creep khi Coder tự ý viết BE | Vi phạm luật cứng "new-logic → không tự code" |
| R-FN-FORM-102-02 | `compute()`/`buoc()` lệch logic thật của `form001.a.vm.ts` | Test case FAIL sai/PASS sai, mất niềm tin engine |
| R-FN-FORM-102-03 | Giá trị biến mặc định lệch `data002.a.vm.ts PERIOD_VALUES['2026-Q2']` | Domino sai khi so kỳ vọng với Excel/BCTC thật |
| R-FN-FORM-102-04 | `EPSILON_PERCENT` đổi tuỳ tiện | Sai lệch định nghĩa PASS/FAIL SPEC §8 rule 1 |
| R-FN-FORM-102-05 | Quên `npm run uk -- sync` | `@Bean` throw lỗi routing catalog |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC["SPEC.md SET-FORM-02"] --> BA[business-analysis.md]
  BA --> VM["form102.a.vm.ts mock"]
  VM --> UI[index.vue]
  FORM001["form001.a.vm.ts (fe-built) — compute()/buoc() nguồn"] -. tập con 5 công thức .-> VM
  DATA02["data002.a.vm.ts PERIOD_VALUES 2026-Q2"] -. giá trị mặc định .-> VM
  FORM001 -->|Tính thử nâng cao liên kết tới| VM
  FORM002["fn-form-002"] -->|Chạy thử liên kết tới| VM
```

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" trong BA §5 | Chỉ tạo `index.vue` + `*.vm.ts` + `*.style.css` |
| X-03 | Đặt sai field/kiểu so với SPEC §5 | Map field ↔ SPEC | Copy đúng tên field |

---

## 3. Ma trận theo method (VM)

### Method-01 — Chọn công thức & nạp biến mặc định

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R01-01 | `chonCongThuc()` | Không reset kết quả/log cũ | BA §2.2 rule 4 | ✅ |
| R01-02 | `defaultValuesFor()` | Sai giá trị mặc định so `data002.a.vm.ts` | BA §2.1 | ✅ |

### Method-02 — Chạy thử & PASS/FAIL

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R02-01 | `chayThu()` | Bỏ qua validate thiếu biến | UAT-SETFORM02-02, BA §2.2 rule 3 | ✅ |
| R02-02 | `passFail` computed | Sai ngưỡng epsilon hoặc chia 0 khi kỳ vọng = 0 | BA §2.2 rule 1 | ✅ |

### Method-03 — Lưu test case

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R03-01 | `luuTestCase()` | Lưu được khi `daChayThu = false` | BA §2.3 | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-FN-FORM-102-01…05
- API regression: N/A
- I/O contract: giữ nguyên tên field mock theo SPEC §5

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] 5 công thức + `compute()`/`buoc()` khớp `form001.a.vm.ts`
- [ ] Giá trị mặc định khớp `data002.a.vm.ts PERIOD_VALUES['2026-Q2']`
- [ ] `chonCongThuc()` reset đúng trạng thái
- [ ] `luuTestCase()` chặn khi chưa chạy thử
- [ ] `npm run uk -- sync` đã chạy
- [ ] Test FE-only PASS
