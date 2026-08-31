# fn-form-002 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-FN-FORM-002-01 | Scope creep khi Coder tự ý viết BE hoặc editor kéo-thả đầy đủ | SPEC đã đánh dấu THIN/DEFER P2 — vượt scope MVP |
| R-FN-FORM-002-02 | Danh mục biến lệch `form101.a.vm.ts` | Validate cú pháp báo sai/thiếu |
| R-FN-FORM-002-03 | Tự chế cơ chế truyền query-param công thức nguồn phức tạp | Ngoài scope BA — MVP chỉ prefill demo cố định |
| R-FN-FORM-002-04 | Quên `npm run uk -- sync` | `@Bean` throw lỗi routing catalog |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC["SPEC.md MAIN-FORM-02"] --> BA[business-analysis.md]
  BA --> VM["form002.a.vm.ts mock"]
  VM --> UI[index.vue]
  FORM101["fn-form-101 (fe-built)"] -. KNOWN_VARIABLES .-> VM
  VM -->|Chạy thử| FORM102["fn-form-102"]
  VM -->|Hủy| FORM001["fn-form-001"]
```

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE/editor đầy đủ | Ghi rõ THIN/DEFER trong BA §1 | Chỉ MVP nhân bản + đổi nhãn |
| X-03 | Đặt sai field/kiểu so với SPEC §5 | Map field ↔ SPEC | Copy đúng tên field |

---

## 3. Ma trận theo method (VM)

### Method-01 — `kiemTraCuPhap()`

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R01-01 | Regex ngoặc | Sai kết quả OK/lỗi | UAT-FORM02-01/02 | ✅ |
| R01-02 | `KNOWN_VARIABLES` | Danh mục lệch SET-FORM-01 | Đối chiếu form101 | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-FN-FORM-002-01…04
- API regression: N/A
- I/O contract: giữ nguyên tên field mock theo SPEC §5

---

## 6. Coder checklist

- [ ] Không tạo file BE nào, không dựng editor kéo-thả đầy đủ (ngoài scope THIN/DEFER)
- [ ] `KNOWN_VARIABLES` khớp `form101.a.vm.ts`
- [ ] `npm run uk -- sync` đã chạy
- [ ] Test FE-only PASS
