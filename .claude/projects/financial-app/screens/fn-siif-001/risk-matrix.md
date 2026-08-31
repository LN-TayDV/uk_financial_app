# fn-siif-001 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (Hub P-Explore, port nguyên mock HTML)

Màn `fn-siif-001` là màn Hub **đầu tiên** của module SIIF — khác HOME-00/GOV-01 (tổng hợp từ màn
khác đã bootstrap), SIIF **không có nguồn thật nào khác để đối chiếu** — nguồn duy nhất là mock
`index.html`. Rủi ro chính KHÔNG phải "sai logic nghiệp vụ SIIF thật" (chưa có, `new-logic`) mà là:

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-SIIF001-01 | Cộng dồn 5 layer thành 1 điểm tổng hiển thị | Vi phạm trực tiếp SPEC §8 rule 1 — phá vỡ nguyên tắc "không giả-chính-xác" của cả domain SIIF |
| R-SIIF001-02 | Hiện `%` ở Layer 4 (Địa kinh tế) | Vi phạm rule 2 (nguyên tắc Knightian — GĐ1/8 domain reference), gán số giả cho rủi ro không đo lường được bằng xác suất |
| R-SIIF001-03 | Đổi dropdown hồ sơ (Quốc gia/Loại dự án/Khung thời gian) không thật sự đổi số liệu | Vi phạm rule 5 + chuẩn "Interactive Prototype" của dự án — nút trang trí |
| R-SIIF001-04 | Chain hiển thị thiếu nhãn 🔶/🔷 hoặc vẽ như quan hệ nhân quả đã chứng minh | Vi phạm rule 3 — SIIF domain reference nhấn mạnh mọi chain là giả thuyết chưa kiểm định thống kê |
| R-SIIF001-05 | Bịa thêm nước thứ 4/loại dự án thứ 6 không có trong `index.html` | Không port đúng mock nguồn — SPEC §12 ghi rõ 3 nước là giới hạn hiện tại, mở rộng chờ SET-SIIF-01 thật |
| R-SIIF001-06 | 5 card quyết định/nút cấu hình có `navigateToScreenId` thật | 6 màn đích chưa tồn tại (`MAIN-SIIF-01…05`/`SET-SIIF-01` chưa bootstrap) → lỗi runtime hoặc điều hướng vào màn không tồn tại |
| R-SIIF001-07 | Tạo component mới thay vì tái dùng `app-dashboard-layout`/`nts-combo-box`/`nts-chart` | Vi phạm CLAUDE.md "component luôn dùng lại" |

---

## 1. Sơ đồ phụ thuộc (port từ mock HTML, không phải API domino)

```mermaid
flowchart LR
  SPEC[SPEC.md MAIN-SIIF-00] --> BA[business-analysis.md]
  HTML[index.html — COUNTRIES/PROJECT_EMPHASIS/HORIZON_EMPHASIS/CHAIN_META] --> BA
  BA --> VM[siif001.a.vm.ts]
  VM --> UI[index.vue]
  UI -->|goTo, no-op| S1[SIIF001_A]
  UI -->|goTo, no-op| S2[SIIF002_A]
  UI -->|goTo, no-op| S3[SIIF003_A]
  UI -->|goTo, no-op| S4[SIIF004_A]
  UI -->|goTo, no-op| S5[SIIF005_A]
  UI -->|goTo, no-op| SET[SIIFSET001_A]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi hằng số nước trong `index.html` (SPA mock gốc, tài liệu tham khảo — không phải code) | `siif001.a.vm.ts` không tự đồng bộ, phải Coder sửa tay | Đối chiếu thủ công `siif001.a.vm.ts` vs `index.html` |
| Bootstrap 1 trong 6 màn `MAIN-SIIF-01…05`/`SET-SIIF-01` sau này | `goTo` cần đổi từ no-op sang `navigateToScreenId` thật | Grep `navigateToScreenId` trong `siif001.a.vm.ts` khi màn đích tồn tại |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE cho SIIF | Ghi rõ "chỉ FE mock port từ index.html" trong BA §5 | Chỉ tạo `index.vue` + `*.vm.ts` |
| X-02 | Tự thiết kế taxonomy/domain mới thay vì port mock | Ghi rõ SPEC §12 không áp dụng ở task port này | Copy đúng 5 giá trị taxonomy có sẵn |
| X-03 | Đặt sai field/kiểu so với SPEC | Map field ↔ SPEC §5 | Copy đúng tên field |
| X-08 | Regression khi SIIF-01…05 bootstrap sau này (screenId từ no-op → thật) | Ghi case ở business-analysis.md §6 | Giữ tên field/`goTo` ổn định, dễ đổi 1 chỗ |

---

## 3. Ma trận theo method

### Method-01 — Nạp mock (constructor/field init `Siif001A`)

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | `COUNTRIES` (3 nước, port từ `index.html`) | 1 | Lệch số/taxonomy so với mock nguồn | Đối chiếu business-analysis.md §1.2 | ✅ |
| R01-02 | `PROJECT_EMPHASIS`/`HORIZON_EMPHASIS`/`CHAIN_META` | 2 | Sai nội dung ghi chú theo loại dự án/khung thời gian, hoặc thiếu icon 🔶/🔷 | Đối chiếu SPEC §5 + `index.html` | ✅ |

### Method-02 — `render()`/`computed` khi đổi hồ sơ

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R02-01 | `layers` computed theo `hoSoQuocGia` | 3 | Card không đổi khi đổi Quốc gia (vi phạm rule 5) | Test đổi dropdown, quan sát số liệu | ✅ |
| R02-02 | Layer 4 — không gắn `%` | 4 | Lộ `%` trong template | Đối chiếu SPEC §8 rule 2 | ✅ |
| R02-03 | `activeChains` computed (`c.chains` + luôn `c5`) | 5 | Thiếu chain, thiếu icon trạng thái | Đối chiếu `CHAIN_META` | ✅ |

### Method-03 — `goTo(screenId)`

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R03-01 | Guard no-op cho 6 screenId chưa bootstrap | 6 | Gọi `navigateToScreenId` thật → lỗi runtime | Test bấm cả 6 card, không throw | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật**, xem workflow.md §1.6.

---

## 5. BA §9 template

- Risk ID: R-SIIF001-01…07
- API regression: N/A — chưa có API
- I/O contract: giữ nguyên tên field mock theo business-analysis.md §2
- 🔒 không đụng: mọi ctx module BE mới cho `siif`; không tự tạo `MAIN-SIIF-01…05`/`SET-SIIF-01`

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Field mock khớp tên trong business-analysis.md §2
- [ ] Component tái dùng từ catalog `vue-ui` (`app-dashboard-layout`, `nts-combo-box`, `nts-chart`)
- [ ] Dữ liệu 3 nước/5 layer/5 chain port đúng nguyên văn `index.html`, có comment trỏ nguồn
- [ ] Rule 1/2/3/4/5 (SPEC §8) đều implement đúng — đây là tiêu chí PASS quan trọng nhất của màn này
- [ ] 6 card điều hướng giữ no-op, không throw lỗi
- [ ] Test FE-only PASS
