# fn-cf-102 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + grid inline-edit)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-CF102-01 | Scope creep — Coder tự viết BE cho `/settings/cf/scenarios` | Vi phạm luật cứng new-logic |
| R-CF102-02 | **Nút "chết"** — Sửa/Thêm/Lưu/Hủy không phản hồi (bug đã từng ở SPA gốc) | Lặp lại lỗi đã biết |
| R-CF102-03 | Cho phép 2+ kịch bản `MacDinh=true` cùng lúc | Vi phạm SPEC §8 quy tắc 1, ảnh hưởng `fn-cf-002` chọn sai kịch bản mặc định |
| R-CF102-04 | Field gợi ý Miller-Orr/Baumol bị Coder tự tính công thức thật thay vì giữ mock readonly | Vượt phạm vi Phase 0/2 — công thức tài chính nên qua `fn-func` nếu cần chính xác, cần xác nhận riêng |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC[SPEC.md SET-CF-02] --> BA[business-analysis.md]
  BA --> VM[cf102.a.vm.ts mock — Phase 2]
  VM --> UI[index.vue]
  VM -. "mock độc lập" .-> CF002[fn-cf-002 — dùng kịch bản mock riêng]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi mock scenarios CRUD | Grid/form sai đồng bộ, sai mặc định | TM-01-*, TM-02-* |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" | Chỉ `index.vue` + `*.vm.ts` |
| X-02 | Nút không phản hồi | Yêu cầu rõ 4 nút phải wire | UAT-SETCF02-01 |
| X-03 | 2+ mặc định cùng lúc | Ghi rõ ràng buộc trong BA §5 | `saveScenario` phải unset others |

---

## 3. Ma trận theo method (VM)

### Method-01 — CRUD + ràng buộc mặc định

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | editScenario | 1 | Form không nạp đúng dòng | — | ✅ |
| R01-02 | addScenario | 2 | Dòng mới không nạp vào form | — | ✅ |
| R01-03 | saveScenario | 3 | Không unset mặc định cũ | UAT-SETCF02-01 | ✅ |
| R01-04 | Thiếu ngưỡng an toàn | — | Validation lỗi không hiện | UAT-SETCF02-02 | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-CF102-01…04
- API regression: N/A
- I/O contract: giữ field CRUD đúng SPEC §5
- 🔒 không đụng: BE mới, không tự implement công thức Miller-Orr/Baumol thật

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Cả 4 nút + tick Mặc định hoạt động thật
- [ ] Chỉ 1 mặc định tại 1 thời điểm
- [ ] Test FE-only PASS
