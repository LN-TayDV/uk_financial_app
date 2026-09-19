# fn-cfo-001 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend)

Màn `fn-cfo-001` **chưa có entity/API thật** — toàn bộ dữ liệu là mock hard-code trong `*.vm.ts`.
Rủi ro chính KHÔNG phải "sửa sai logic nghiệp vụ" (chưa có) mà là:

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-FN-CFO-001-01 | **Scope creep khi Coder tự ý viết BE** | Vi phạm luật cứng "new-logic → không tự code"; phải dừng và hỏi user |
| R-FN-CFO-001-02 | Mock data trông "giả quá thật" khiến review sau nhầm là đã nối API | Đặt tên field/biến rõ ràng là mock, ghi chú trong VM |
| R-FN-CFO-001-03 | Sau này nối API thật, contract field đổi tên | Giữ đúng tên field theo SPEC §5 ngay từ Phase 2 để giảm rework |
| R-FN-CFO-001-04 | Tạo component mới thay vì tái dùng catalog `vue-ui` | Vi phạm CLAUDE.md "component luôn dùng lại" |
| R-FN-CFO-001-05 | Số liệu mock lệch với màn CFO khác hoặc lệch module DATA/SYS đã bootstrap | Xem "Ghi chú độ đủ dữ liệu / cross-reference" ở business-analysis.md §10 |

---

## 1. Sơ đồ phụ thuộc (không phải API domino — chưa có API)

```mermaid
flowchart LR
  SPEC["SPEC.md MAIN-CFO-01"] --> BA[business-analysis.md]
  BA --> VM["cfo001.a.vm.ts mock — Phase 2"]
  VM --> UI[index.vue]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi field mock trong VM | UI hiển thị sai nếu tên field lệch SPEC | TM-01-* (test-matrix.md) |
| Đổi số cross-reference (WACC/thuế suất/TS-NV/spine kỳ) | Lệch số với màn CFO khác dùng chung số liệu | Xem BA §10 — đối chiếu trước khi đổi |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" trong BA §5 | Chỉ tạo `index.vue` + `*.vm.ts` |
| X-03 | Đặt sai field/kiểu so với SPEC §5 | Map field ↔ SPEC | Copy đúng tên field |
| X-05 | Bịa số liệu độc lập thay vì dùng cross-reference đã chốt | Ghi rõ số cụ thể ở BA §10 | Copy đúng số, không tự tính lại |
| X-08 | Regression cả màn khi sau này nối BE thật | Ghi case ở business-analysis.md §6 | Giữ tên field ổn định |

---

## 3. Ma trận theo method (VM, không phải API)

### Method-01 — `mount()` / mock data

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R01-01 | Load mock | Field thiếu so SPEC §5 | Đối chiếu bảng field | ✅ |
| R01-02 | Action handlers | Sai xử lý theo BA §2.3 | UAT tương ứng (BA §8) | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật**, xem workflow.md §1.6.

---

## 5. BA §9 template

- Risk ID: R-FN-CFO-001-01…05
- API regression: N/A — chưa có API
- I/O contract: giữ nguyên tên field mock theo SPEC §5 (chuẩn bị cho nối BE sau)
- 🔒 không đụng: mọi ctx module BE mới

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Field mock khớp tên trong SPEC §5
- [ ] Component tái dùng từ catalog `vue-ui`
- [ ] Số liệu cross-reference khớp BA §10 (WACC/thuế suất/TS-NV/spine…)
- [ ] Test FE-only PASS
