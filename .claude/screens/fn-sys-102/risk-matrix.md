# fn-sys-102 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + bảng đa năm)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-SYS102-01 | Scope creep — Coder tự viết BE/nối SET-CFO-01 thật | Vi phạm luật cứng new-logic; CFO chưa bootstrap |
| R-SYS102-02 | Cho sửa % năm quá khứ (phải readonly) | Sai lệch số liệu lịch sử |
| R-SYS102-03 | Không validate % trong khoảng 0–50 | Dữ liệu bất hợp lý (SPEC §8) |
| R-SYS102-04 | Lùi bảng đa năm về scalar 1 field (đi ngược quyết định SPEC §6) | Mất tính năng lộ trình ưu đãi thuế |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC[SPEC.md SET-SYS-02] --> BA[business-analysis.md]
  BA --> VM[sys102.a.vm.ts mock — Phase 2]
  VM --> UI[index.vue]
  VM -. "feed thiết kế, KHÔNG nối thật" .-> CFO01[SET-CFO-01 — chưa bootstrap]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi bảng thuế TNDN | Form/bảng sai đồng bộ | TM-01-* |
| Đổi cờ readonly năm | Cho sửa nhầm quá khứ | TM-01-03 |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE/CFO thật | Ghi rõ "chỉ FE mock, không nối CFO" | Chỉ `index.vue` + `*.vm.ts` |
| X-02 | Sửa được năm quá khứ | Yêu cầu rõ cờ readonly | UAT-SETSYS02-02 |
| X-03 | Bảng lùi về scalar | Ghi rõ trong BA §2 giữ bảng đa năm | Giữ nguyên cấu trúc `taxTable[]` |

---

## 3. Ma trận theo method (VM)

### Method-01 — Bảng thuế TNDN theo năm (mock)

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | updateTaxRate | 1 | Cho sửa năm readonly / % ngoài 0–50 | UAT-SETSYS02-02 | ✅ |
| R01-02 | saveTaxModel | 2 | Không lưu đúng bảng | UAT-SETSYS02-01 | ✅ |
| R01-03 | cancelEdit | 3 | Không reset đúng bảng ban đầu | — | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-SYS102-01…04
- API regression: N/A
- I/O contract: giữ cấu trúc bảng đa năm đúng SPEC §5–§6
- 🔒 không đụng: BE mới, kết nối thật SET-CFO-01

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] 2 năm quá khứ readonly, không cho sửa
- [ ] % validate 0–50
- [ ] Test FE-only PASS
