# fn-cf-003 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + dual view G4)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-CF003-01 | Scope creep — Coder tự viết BE cho `/cf/b03*` | Vi phạm luật cứng new-logic |
| R-CF003-02 | **Bỏ sót 1 trong 2 view (G4 đã chốt)** — chỉ làm FILING_2COL hoặc chỉ RANGE_5Y | Đảo ngược quyết định BA đã chốt 19/07/2026, phải giữ nguyên |
| R-CF003-03 | `RANGE_5Y` bị rút còn 2 cột (vi phạm SPEC §8 quy tắc 4: luôn đúng 5 cột năm) | Sai claim "insight 5 năm" |
| R-CF003-04 | `exportPdf()` xuất nhầm RANGE_5Y thay vì luôn FILING_2COL | Sai định dạng nộp báo cáo (dù chỉ là mock) |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC[SPEC.md MAIN-CF-03] --> BA[business-analysis.md]
  BA --> VM[cf003.a.vm.ts mock — Phase 2]
  VM --> RANGE[RANGE_5Y view]
  VM --> FILING[FILING_2COL view]
  FILING --> PDF[exportPdf — luôn FILING_2COL]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi mock 5 năm | Cả 2 view sai lệch dữ liệu | TM-01-*, TM-02-* |
| Đổi exportPdf | Xuất sai view | TM-03-* |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" | Chỉ `index.vue` + `*.vm.ts` |
| X-02 | Rút gọn dual view | Nhắc lại quyết định G4 trong BA §5 | Giữ đủ 2 view |
| X-03 | Field/số liệu sai SPEC §5 | Đối chiếu bảng field | Giữ đúng tên field |

---

## 3. Ma trận theo method (VM)

### Method-01 — `setViewMode()` / dual view

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | mount (mock 5 năm) | 1 | Thiếu năm/dữ liệu sai | Đối chiếu SPEC §5.1 | ✅ |
| R01-02 | setViewMode | 2 | Mất `kyBaoCao` khi đổi view | UAT-CF03-03/04 | ✅ |
| R01-03 | exportPdf | 3 | Xuất sai view (không phải FILING_2COL) | UAT-CF03-04 | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-CF003-01…04
- API regression: N/A
- I/O contract: giữ dual view RANGE_5Y (5 cột năm) + FILING_2COL (2 cột) đúng SPEC §5.1
- 🔒 không đụng: BE mới

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Cả 2 view đều được implement, không rút gọn
- [ ] `exportPdf()` luôn build FILING_2COL
- [ ] Test FE-only PASS
