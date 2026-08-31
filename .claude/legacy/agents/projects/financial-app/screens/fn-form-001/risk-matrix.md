# fn-form-001 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend)

Màn `fn-form-001` **chưa có entity/API thật** — toàn bộ dữ liệu là mock hard-code trong `*.vm.ts`.

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-FN-FORM-001-01 | Scope creep khi Coder tự ý viết BE | Vi phạm luật cứng "new-logic → không tự code" |
| R-FN-FORM-001-02 | Bịa thêm công thức # ngoài `formulas-map.md` để "đủ 510" | Vi phạm luật cứng "không bịa số/tên CT" |
| R-FN-FORM-001-03 | Tính thử hiện số sai lệch với `data002.a.vm.ts`/`sys102.a.vm.ts` | Domino sai giữa các màn FORM/DATA/SYS |
| R-FN-FORM-001-04 | Tự dựng thư viện graph phụ thuộc mới | Vi phạm "component luôn dùng lại, không tạo mới" |
| R-FN-FORM-001-05 | Quên `npm run uk -- sync` sau khi thêm view mới | `@Bean` throw lỗi routing catalog lúc build/dev |

---

## 1. Sơ đồ phụ thuộc (không phải API domino — chưa có API)

```mermaid
flowchart LR
  SPEC["SPEC.md MAIN-FORM-01"] --> BA[business-analysis.md]
  BA --> VM["form001.a.vm.ts mock"]
  VM --> UI[index.vue]
  DATA02["data002.a.vm.ts (fe-built)"] -. số liệu duplicate .-> VM
  SYS102["sys102.a.vm.ts (fe-built)"] -. thueSuatTNDN .-> VM
  VM -->|Nhân bản| FORM002["fn-form-002"]
  VM -->|Biến đầu vào| FORM101["fn-form-101"]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi số 2026-Q2 trong `data002.a.vm.ts` | Tính thử FORM-01 lệch số | TM-05-01 |
| Đổi `thueSuatTNDN` trong `sys102.a.vm.ts` | #186/#187 lệch số | TM-05-01 |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" trong BA §5 | Chỉ tạo `index.vue` + `*.vm.ts` + `*.style.css` |
| X-03 | Đặt sai field/kiểu so với SPEC §5 | Map field ↔ SPEC | Copy đúng tên field |
| X-08 | Regression cả màn khi sau này nối BE thật | Ghi case ở business-analysis.md §6 | Giữ tên field ổn định |

---

## 3. Ma trận theo method (VM, không phải API)

### Method-01 — `mount()` / catalog mock

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R01-01 | `buildCatalog()` | Thiếu/sai công thức so `formulas-map.md` | Đối chiếu catalog nguồn | ✅ |
| R01-02 | `tinhThu()` | Sai số so DATA-02/SYS-102 | Đối chiếu §10 BA | ✅ |
| R01-03 | `nhanBan()`/`goToVariables()` | Điều hướng sai screenId | UAT tương ứng | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật**, xem workflow.md §1.6.

---

## 5. BA §9 template

- Risk ID: R-FN-FORM-001-01…05
- API regression: N/A — chưa có API
- I/O contract: giữ nguyên tên field mock theo SPEC §5
- 🔒 không đụng: mọi ctx module BE mới

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Field mock khớp tên trong SPEC §5
- [ ] Component tái dùng từ catalog `vue-ui`
- [ ] Số liệu khớp `data002.a.vm.ts`/`sys102.a.vm.ts`
- [ ] `npm run uk -- sync` đã chạy sau khi thêm view mới
- [ ] Test FE-only PASS
