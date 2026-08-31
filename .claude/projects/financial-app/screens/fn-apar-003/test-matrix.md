# fn-apar-003 — Ma trận test theo thao tác màn hình

> **BA + Coder dùng chung** — vì chưa có backend, mọi test ở đây là **FE-only**: render đúng
> field/layout theo business-analysis.md, KHÔNG phải test tính đúng nghiệp vụ (chưa có logic thật để test).
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Xem bảng xu hướng 8 quý | `trendRows` computed | P-02 tính Turnover/DIO |
| OP-05 | Xuất Excel / Mở DATA-02 / → APAR-01 | tương ứng BA §2.4 | P-03 mock action / điều hướng thật |
| OP-06 | **Regression 3 màn khác** (`data002`/`data102`/`apar001`) | N/A — kiểm tra màn khác sau khi sửa | P-04 regression |
| OP-07 | Empty state / GVHB=0 | — | P-05 empty state / chia-0 |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-01-01 | Mock đủ field BA §2.1 | Mở màn | Hiển thị đủ 4 KPI card + bảng 8 quý | Thiếu field | 🟠 | FE render |
| TM-01-02 | Tồn kho/GVHB khớp `data002.a.vm.ts` | Mở màn | 2026-Q2: Tồn kho=40 tỷ, GVHB=210 tỷ; 2026-Q1: 38 tỷ/199,5 tỷ | Số liệu lệch nguồn | 🔴 | FE render |
| TM-01-03 | KPI hiện tại | Mở màn | Vòng quay=5,38x, DIO=16,9 ngày, ΔQoQ=+5,3% | Sai công thức | 🟠 | FE render |

### OP-02 — Bảng xu hướng

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-02-01 | 8 dòng bảng | Xem bảng | 2 dòng cuối (2026-Q1/Q2) không có badge "Minh hoạ", 6 dòng đầu có | Không phân biệt thật/minh hoạ | 🟡 | FE render |

### OP-05 — Action chính

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-05-01 | Đang mở màn | Bấm "Mở nguồn dữ liệu" | Điều hướng `DATA002_A` thật | Điều hướng sai/no-op | 🟡 | FE render |
| TM-05-02 | Đang mở màn | Bấm "→ Xem CCC ở APAR-01" | Điều hướng `APAR001_A` thật | Điều hướng sai/no-op | 🟡 | FE render |

### OP-06 — Regression 3 màn khác (⚠️ bắt buộc, khác các coder-map thường)

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-06-01 | Sau khi sửa `data002.a.vm.ts` | Mở `fn-data-002` | "Bộ chỉ tiêu phẳng" render đủ field cũ + 2 field mới, không lỗi | Field cũ mất/lỗi | 🔴 | FE render |
| TM-06-02 | Sau khi sửa `data102.a.vm.ts` | Mở `fn-data-102` | Bảng mapping render đủ dòng cũ + 2 dòng mới | Dòng cũ mất/lỗi | 🔴 | FE render |
| TM-06-03 | Sau khi sửa `apar001.a.vm.ts` | Mở `fn-apar-001` | CCC = "32,9 ngày" (không còn "N/A"); toàn bộ TM-01-* cũ của `apar001` vẫn PASS | CCC sai hoặc phá layout/test cũ | 🔴 | FE render |

### OP-07 — Empty state / GVHB=0

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-07-01 | Mock rỗng | Mở màn | Empty state đúng copy business-analysis.md §2.6 | Thiếu link/copy sai | 🟡 | FE render |
| TM-07-02 | GVHB kỳ = 0 (thử edge case) | Xem KPI | Vòng quay/DIO hiện "—", không lỗi/Infinity | Chia 0 crash hoặc hiện `Infinity`/`NaN` | 🟠 | FE render |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Mock data VM màn mới (Tồn kho/GVHB/Turnover/DIO) | TM-01-*, TM-02-01 |
| Điều hướng | TM-05-* |
| `data002.a.vm.ts`/`data102.a.vm.ts`/`apar001.a.vm.ts` | **TM-06-*** (bắt buộc, không được bỏ qua) |
| Empty state / chia-0 | TM-07-* |

---

## 4. Cách BA/Coder dùng khi task

**BA §9 thêm:**

```markdown
- OP liên quan: OP-0X
- TM regression: TM-xx, TM-yy (đặc biệt TM-06-* nếu đụng 3 file cross-screen)
- Risk ID: R-FN-APAR-003-xx
```

**Coder sau code:**

- [ ] Chạy TM BA liệt kê (manual — chưa có Gradle task riêng)
- [ ] **Bắt buộc chạy TM-06-* (regression 3 màn khác)** — không được coi task xong nếu bỏ qua
- [ ] Không TM 🔴 fail
