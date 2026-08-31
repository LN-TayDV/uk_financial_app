# fn-cfo-010 — Ma trận test theo thao tác màn hình

> **BA + Coder dùng chung** — vì chưa có backend, mọi test ở đây là **FE-only**: render đúng
> field/layout theo business-analysis.md, KHÔNG phải test tính đúng nghiệp vụ (chưa có logic thật để test).
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Xem bảng roll-forward 8 quý | `rollForwardRows` computed | P-02 verify công thức |
| OP-05 | Xuất Excel / Mở DATA-02 / → CFO-04 | tương ứng BA §2.4 | P-03 mock action / điều hướng thật |
| OP-06 | **Regression `data002`/`data102`** — EBIT/LNST/CF đầu tư không đổi | N/A — kiểm tra màn khác sau khi sửa | P-04 regression |
| OP-07 | Empty state / Nguyên giá=0 | — | P-05 empty state / chia-0 |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-01-01 | Mock đủ field BA §2.1 | Mở màn | Hiển thị đủ 4 KPI card + bảng 8 quý (11 cột: Kỳ, Nguyên giá mở/CAPEX/đóng, Hao mòn LK mở/Khấu hao/đóng, Net PP&E, % đã khấu hao, Δ QoQ, Nguồn — cột % đã khấu hao bắt buộc theo BA §2.3 rule 4, bảng mẫu §2.2 thiếu cột này) | Thiếu field | 🟠 | FE render |
| TM-01-02 | Net PP&E/CAPEX khớp `data002.a.vm.ts` | Mở màn | 2026-Q2: Net PP&E=140 tỷ, CAPEX=8,0 tỷ; 2026-Q1: 135 tỷ/7,5 tỷ | Số liệu lệch nguồn | 🔴 | FE render |
| TM-01-03 | KPI hiện tại | Mở màn | Hệ số tái đầu tư=2,67x, ΔQoQ=+5,0 tỷ (+3,7%) | Sai công thức | 🟠 | FE render |

### OP-02 — Bảng roll-forward

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-02-01 | 8 dòng bảng | Xem bảng | Mỗi dòng: Đóng(Nguyên giá)=Mở+CAPEX; Đóng(Hao mòn LK)=Mở+Khấu hao; Net=Đóng NG−Đóng HMLK | Công thức sai ở bất kỳ dòng nào | 🔴 | FE render |
| TM-02-02 | 8 dòng bảng | Xem bảng | 2 dòng cuối (2026-Q1/Q2) badge "Thật", 6 dòng đầu badge "Minh hoạ" | Không phân biệt | 🟡 | FE render |

### OP-05 — Action chính

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-05-01 | Đang mở màn | Bấm "Mở nguồn dữ liệu" | Điều hướng `DATA002_A` thật | Điều hướng sai/no-op | 🟡 | FE render |
| TM-05-02 | Đang mở màn | Bấm "→ Thuê vs Mua tài sản mới" | Điều hướng `CFO004_A` thật | Điều hướng sai/no-op | 🟡 | FE render |

### OP-06 — Regression `data002`/`data102` (⚠️ bắt buộc)

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-06-01 | Sau khi sửa `data002.a.vm.ts` (field phẳng) | Mở `fn-data-002` tab "Bộ chỉ tiêu phẳng" | Field cũ còn nguyên + 4 field mới xuất hiện đúng | Field cũ mất/lỗi | 🔴 | FE render |
| TM-06-02 | Sau khi thêm dòng memo B02 | Mở `fn-data-002` tab B02 (KQHĐ) | **EBIT/Lợi nhuận sau thuế giống hệt trước khi sửa** + dòng "Trong đó: Khấu hao TSCĐ" xuất hiện | EBIT/LNST bị đổi | 🔴 | FE render |
| TM-06-03 | Sau khi thêm dòng memo B03 | Mở `fn-data-002` tab B03 (LCTT) | **Tổng dòng `II.` giống hệt trước khi sửa** + dòng "Trong đó: Mua sắm TSCĐ" xuất hiện | Tổng dòng II bị đổi | 🔴 | FE render |
| TM-06-04 | Sau khi sửa `data102.a.vm.ts` | Mở `fn-data-102` | Bảng map + Pack field rules render đủ dòng cũ + 4 dòng mới + pack `CAPEX-PPE` | Dòng cũ mất/lỗi | 🔴 | FE render |
| TM-06-05 | Sau toàn bộ task | Mở `fn-cfo-004` | **Không có gì thay đổi** — file không bị sửa | File bị sửa ngoài phạm vi | 🔴 | Git diff check |

### OP-07 — Empty state / Nguyên giá=0

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-07-01 | Mock rỗng | Mở màn | Empty state đúng copy business-analysis.md §2.6 | Thiếu link/copy sai | 🟡 | FE render |
| TM-07-02 | Nguyên giá kỳ = 0 (thử edge case) | Xem % đã khấu hao | Hiện "—", không lỗi/Infinity | Chia 0 crash | 🟠 | FE render |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Mock data VM màn mới (roll-forward) | TM-01-*, TM-02-* |
| Điều hướng | TM-05-* |
| `data002.a.vm.ts`/`data102.a.vm.ts` | **TM-06-*** (bắt buộc, không được bỏ qua — đặc biệt TM-06-02/03 vì rủi ro đổi EBIT/LNST/CF cao nhất task này) |
| Empty state / chia-0 | TM-07-* |

---

## 4. Cách BA/Coder dùng khi task

**BA §9 thêm:**

```markdown
- OP liên quan: OP-0X
- TM regression: TM-xx, TM-yy (đặc biệt TM-06-02/03 nếu đụng data002 B02/B03)
- Risk ID: R-FN-CFO-010-xx
```

**Coder sau code:**

- [ ] Chạy TM BA liệt kê (manual — chưa có Gradle task riêng)
- [ ] **Bắt buộc chạy TM-06-* (regression `data002`/`data102`) — đặc biệt so số EBIT/LNST/CF trước-sau**
- [ ] Không TM 🔴 fail
