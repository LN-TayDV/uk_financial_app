# fn-form-101 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-FN-FORM-101-01 | Scope creep khi Coder tự ý viết BE | Vi phạm luật cứng "new-logic → không tự code" |
| R-FN-FORM-101-02 | `duongDanBCTC` lệch field flat thật của `data002.a.vm.ts` | Domino sai khi FORM-01 dùng số này để Tính thử |
| R-FN-FORM-101-03 | Xoá biến đang dùng công thức Hoạt động mà không chặn | Vi phạm SPEC §8 rule 3 |
| R-FN-FORM-101-04 | Quên `npm run uk -- sync` | `@Bean` throw lỗi routing catalog |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC["SPEC.md SET-FORM-01"] --> BA[business-analysis.md]
  BA --> VM["form101.a.vm.ts mock"]
  VM --> UI[index.vue]
  DATA02["data002.a.vm.ts (fe-built)"] -. duongDanBCTC .-> VM
  SYS102["sys102.a.vm.ts (fe-built)"] -. ThueSuatTNDN .-> VM
  VM -->|dùng bởi| FORM001["fn-form-001"]
  VM -->|dùng bởi| FORM002["fn-form-002"]
  VM -->|dùng bởi| FORM102["fn-form-102"]
```

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" trong BA §5 | Chỉ tạo `index.vue` + `*.vm.ts` |
| X-03 | Đặt sai field/kiểu so với SPEC §5 | Map field ↔ SPEC | Copy đúng tên field |

---

## 3. Ma trận theo method (VM)

### Method-01 — CRUD biến số

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R01-01 | `saveVariable()` | Bỏ qua validate unique/BCTC | UAT-SETFORM01-02 | ✅ |
| R01-02 | `deleteVariable()` | Xoá biến đang dùng | SPEC §8 rule 3 | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-FN-FORM-101-01…04
- API regression: N/A
- I/O contract: giữ nguyên tên field mock theo SPEC §5

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] `duongDanBCTC` khớp field flat `data002.a.vm.ts`/`sys102.a.vm.ts`
- [ ] `deleteVariable()` chặn đúng theo `dungBoiCongThuc`
- [ ] `npm run uk -- sync` đã chạy
- [ ] Test FE-only PASS
