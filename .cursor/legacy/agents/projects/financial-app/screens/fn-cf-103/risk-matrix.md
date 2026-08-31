# fn-cf-103 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + gap thiết kế modal ở SPA gốc)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-CF103-01 | Scope creep — Coder tự viết BE cho `/settings/cf/authorized-fx-counterparties` | Vi phạm luật cứng new-logic |
| R-CF103-02 | **Thiếu modal Thêm/Sửa thật** (gap thiết kế đã ghi ở SPEC §12 mục 2, không chỉ thiếu JS) | Nếu Vue hoá chỉ port bảng tĩnh mà không có modal, lặp lại gap này |
| R-CF103-03 | Xóa 1 TCTD ảnh hưởng badge ở `fn-cf-004` (SPEC §8 quy tắc 3) nhưng 2 màn dùng mock độc lập | Ghi chú rõ trong BA để tránh hiểu nhầm đã liên kết thật |
| R-CF103-04 | QTV tự thêm TCTD chưa thực sự được NHNN cấp phép (SPEC §8 quy tắc 1 — trách nhiệm QTV) | Đây là rủi ro nghiệp vụ thật, không phải bug — FE chỉ ghi chú, không validate được |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC[SPEC.md SET-CF-03] --> BA[business-analysis.md]
  BA --> VM[cf103.a.vm.ts mock — Phase 2]
  VM --> UI[index.vue]
  VM -. "mock độc lập" .-> CF004[fn-cf-004 — mock TCTD riêng]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi mock counterparties CRUD | Danh sách/modal sai đồng bộ | TM-01-*, TM-02-* |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" | Chỉ `index.vue` + `*.vm.ts` |
| X-02 | Thiếu modal thật | Yêu cầu rõ modal phải hoạt động | UAT-SETCF03-01 |
| X-03 | Field sai SPEC §5 | Đối chiếu bảng field | Giữ đúng tên field |

---

## 3. Ma trận theo method (VM)

### Method-01 — CRUD TCTD qua modal

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | addCounterparty/editCounterparty | 1, 2 | Modal không mở/không nạp đúng | UAT-SETCF03-01 | ✅ |
| R01-02 | saveCounterparty | 3 | Không thêm/ghi đè đúng dòng | UAT-SETCF03-01/02 | ✅ |
| R01-03 | saveBienDo | 4 | Biên độ không lưu | — | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-CF103-01…04
- API regression: N/A
- I/O contract: giữ field CRUD đúng SPEC §5
- 🔒 không đụng: BE mới

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Modal Thêm/Sửa TCTD hoạt động thật
- [ ] Test FE-only PASS
