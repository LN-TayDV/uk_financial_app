# fn-sys-106 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + MVP lock)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-SYS106-01 | Scope creep — Coder tự viết BE thật | Vi phạm luật cứng new-logic |
| R-SYS106-02 | Vô tình dựng 3 label MVP-lock thành input cho sửa | Vi phạm rule cứng SPEC §8 mục 1 (MVP: không đổi sang kiểu Mỹ/EN) |
| R-SYS106-03 | `DonViTienMacDinh` không mặc định VND | Sai default theo SPEC §10 |
| R-SYS106-04 | Nhầm lẫn với bộ lọc tiền tệ đa dòng của `fn-cf-001` | 2 khái niệm khác nhau (SPEC §12 mục 1) — không tự đồng bộ |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC[SPEC.md SET-SYS-07] --> BA[business-analysis.md]
  BA --> VM[sys106.a.vm.ts mock — Phase 2]
  VM --> UI[index.vue]
  VM -. "ảnh hưởng thiết kế, chưa nối thật" .-> HOME[HOME — chưa bootstrap]
  VM -. "field khác nhau, không đồng bộ" .-> CF001[fn-cf-001 — bộ lọc tiền tệ USD tab]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi label MVP-lock | Vi phạm MVP lock nếu cho sửa | TM-01-01 |
| Đổi dropdown đơn vị tiền | Sai mặc định | TM-02-01 |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" | Chỉ `index.vue` + `*.vm.ts` |
| X-02 | Label MVP-lock thành input | Yêu cầu rõ readonly | UAT-SETSYS07-01 |
| X-03 | Sai mặc định VND | Ghi rõ trong BA §2 | Default `donViTienMacDinh='VND'` |

---

## 3. Ma trận theo method (VM)

### Method-01 — Locale VN cố định (mock)

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | render label MVP-lock | 4 | Dựng thành input | UAT-SETSYS07-01 | ✅ |
| R01-02 | selectCurrency | 1 | Không mặc định VND / option thiếu | — | ✅ |
| R01-03 | saveLocale | 2 | Không lưu đúng | — | ✅ |
| R01-04 | cancelEdit | 3 | Không reset đúng | — | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-SYS106-01…04
- API regression: N/A
- I/O contract: giữ đúng field SPEC §5 (3 readonly + 1 dropdown)
- 🔒 không đụng: BE mới, mở khóa 3 label MVP

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] 3 label MVP-lock render readonly
- [ ] `DonViTienMacDinh` mặc định VND
- [ ] Test FE-only PASS
