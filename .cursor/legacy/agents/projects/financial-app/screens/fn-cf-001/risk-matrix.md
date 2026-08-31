# fn-cf-001 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend)

Màn `fn-cf-001` **chưa có entity/API thật** — toàn bộ dữ liệu là mock hard-code trong `*.vm.ts`.
Rủi ro chính KHÔNG phải "sửa sai logic nghiệp vụ" (chưa có) mà là:

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-CF001-01 | **Scope creep khi Coder tự ý viết BE** | Vi phạm luật cứng "new-logic → không tự code"; phải dừng và hỏi user |
| R-CF001-02 | Mock data trông "giả quá thật" khiến review sau nhầm là đã nối API | Đặt tên field/biến rõ ràng là mock, ghi chú trong VM (giống comment đầu `fov001.a.vm.ts`) |
| R-CF001-03 | Sau này nối API thật, contract field (`TaiKhoanNH`, `HeSoThanhToanNhanh`, …) đổi tên | Giữ đúng tên field theo SPEC §5 ngay từ Phase 2 để giảm rework |
| R-CF001-04 | Tạo component mới thay vì tái dùng catalog `vue-ui` | Vi phạm CLAUDE.md "component luôn dùng lại" |

---

## 1. Sơ đồ phụ thuộc (không phải API domino — chưa có API)

```mermaid
flowchart LR
  SPEC[SPEC.md MAIN-CF-01] --> BA[business-analysis.md]
  BA --> VM[cf001.a.vm.ts mock — Phase 2]
  VM --> UI[index.vue]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi field mock trong VM | UI hiển thị sai nếu tên field lệch SPEC | TM-01-* (test-matrix.md) |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" trong BA §5 | Chỉ tạo `index.vue` + `*.vm.ts` |
| X-03 | Đặt sai field/kiểu so với SPEC §5 | Map field ↔ SPEC | Copy đúng tên field |
| X-08 | Regression cả màn khi sau này nối BE thật | Ghi case ở business-analysis.md §6 | Giữ tên field ổn định |

---

## 3. Ma trận theo method (VM, không phải API)

### Method-01 — `mount()` / mock data

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | Load mock | 1 | Field thiếu so SPEC §5 | Đối chiếu bảng field | ✅ |
| R01-02 | selectAccount | 2 | Sai filter theo tab | UAT-CF01-01 | ✅ |
| R01-03 | exportExcel | 3 | Thiếu cột trong file xuất | UAT-CF01-03 | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật**, xem workflow.md §1.6.

---

## 5. BA §9 template

- Risk ID: R-CF001-01…04
- API regression: N/A — chưa có API
- I/O contract: giữ nguyên tên field mock theo SPEC §5 (chuẩn bị cho nối BE sau)
- 🔒 không đụng: `uk.fn/fn.ctx/ffr`, mọi ctx module BE mới

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Field mock khớp tên trong SPEC §5
- [ ] Component tái dùng từ catalog `vue-ui`
- [ ] Test FE-only PASS
