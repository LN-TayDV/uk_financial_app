# fn-home-001 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (hub tổng hợp, không phải nguồn dữ liệu gốc)

Màn `fn-home-001` **không sở hữu dữ liệu riêng** — toàn bộ số liệu là tái tạo lại (hard-code) từ
5 màn đã bootstrap thật: `fn-cf-002`, `fn-data-001`, `fn-cfo-001`, `fn-cfo-002`, `fn-gov-001`. Rủi
ro chính KHÔNG phải "sai logic nghiệp vụ HOME thật" (chưa có) mà là:

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-HOME001-01 | **Bịa số liệu không khớp 5 VM nguồn** | Vi phạm chỉ đạo "phải đọc file .vm.ts thật lấy đúng số liệu" — làm HOME hiển thị số khác màn nguồn, mất tin cậy hub |
| R-HOME001-02 | Copy nguyên số minh hoạ cũ của SPA gốc (VD "đáy 144,9 tỷ", "watch 15%") thay vì tái tạo thật | Số SPA gốc là placeholder trước khi 5 màn nguồn có mock thật — giữ nguyên sẽ sai lệch hoàn toàn với CF-02/CFO-02 hiện tại |
| R-HOME001-03 | R4 (APAR)/G0 (macro) có `navigateToScreenId` thật dù module chưa bootstrap | Lỗi runtime hoặc điều hướng tới màn không tồn tại |
| R-HOME001-04 | Input Hub bịa thêm pack không có trong `data001.a.vm.ts` `buildMatrix()` | Không khớp domino với DATA-01 — hub mất vai trò "tổng hợp trung thực" |
| R-HOME001-05 | Sửa 1 trong 5 VM nguồn (VD đổi ROE canonical CFO-01) mà không đồng bộ lại hằng số tương ứng trong `home001.a.vm.ts` | HOME hiển thị số cũ, lệch với màn nguồn đã sửa |
| R-HOME001-06 | Tạo component mới thay vì tái dùng `app-dashboard-layout`/`app-metric-strip-layout`/`app-metric-card` | Vi phạm CLAUDE.md "component luôn dùng lại" |

---

## 1. Sơ đồ phụ thuộc (đọc lại 5 VM nguồn, không phải API domino)

```mermaid
flowchart LR
  SPEC[SPEC.md HOME-00] --> BA[business-analysis.md]
  CF02[cf002.a.vm.ts] --> VM[home001.a.vm.ts]
  DATA01[data001.a.vm.ts] --> VM
  CFO01[cfo001.a.vm.ts] --> VM
  CFO02[cfo002.a.vm.ts] --> VM
  GOV01[gov001.a.vm.ts] --> VM
  BA --> VM
  VM --> UI[index.vue]
  UI -->|goTo| CF02S[CF002_A]
  UI -->|goTo| DATA01S[DATA001_A]
  UI -->|goTo| CFO01S[CFO001_A]
  UI -->|goTo| CFO02S[CFO002_A]
  UI -->|goTo| GOV01S[GOV001_A]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi hằng số canonical trong 1 trong 5 VM nguồn | HOME hiển thị số cũ nếu không đồng bộ | Đối chiếu thủ công `home001.a.vm.ts` vs file nguồn đã sửa |
| Đổi `screenId` (`@Bean`/`defineScreenRegistration`) của 1 trong 5 màn nguồn | `navigateToScreenId` trong HOME trỏ sai | Grep `navigateToScreenId('...')` trong `home001.a.vm.ts` |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE cho HOME | Ghi rõ "chỉ FE mock tái tạo" trong BA §5 | Chỉ tạo `index.vue` + `*.vm.ts` |
| X-03 | Đặt sai field/kiểu so với SPEC | Map field ↔ SPEC | Copy đúng tên field |
| X-08 | Regression cả màn khi sau này nối BE thật (hoặc khi 5 màn nguồn đổi mock) | Ghi case ở business-analysis.md §6 | Giữ tên field ổn định, comment rõ nguồn từng hằng số |

---

## 3. Ma trận theo method

### Method-01 — Nạp mock (constructor/field init `Home001A`)

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | Hằng số `CFO01_ROE_*`/`CFO02_Z_*`/`CFO02_DSCR_*`/`CF02_*`/`DATA01_*`/`GOV01_*` | 1 | Lệch số so với VM nguồn thật | Đối chiếu business-analysis.md §1.2 | ✅ |
| R01-02 | `priorities`/`pulseCards`/`riskRadar`/`inputHubPacks` (ref init) | 2 | Sai tone/label/targetScreenId | Đối chiếu SPEC + BA §2 | ✅ |

### Method-02 — `goTo(screenId)`

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R02-01 | Guard `if (!screenId) return;` | 3 | Gọi `navigateToScreenId(undefined)` gây lỗi | Test R4/G0 bấm không crash | ✅ |
| R02-02 | `certStatusTone` (computed) | 4 | Sai tone theo `certStatus` | Đối chiếu `gov001.a.vm.ts` | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật**, xem workflow.md §1.6.

---

## 5. BA §9 template

- Risk ID: R-HOME001-01…06
- API regression: N/A — chưa có API
- I/O contract: giữ nguyên tên field mock theo business-analysis.md §2
- 🔒 không đụng: mọi ctx module BE mới cho `home`; **không sửa** 5 file `.vm.ts` nguồn
  (`cf002.a.vm.ts`/`data001.a.vm.ts`/`cfo001.a.vm.ts`/`cfo002.a.vm.ts`/`gov001.a.vm.ts`) — chỉ đọc
  lại giá trị

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Field mock khớp tên trong business-analysis.md §2
- [ ] Component tái dùng từ catalog `vue-ui` (`app-dashboard-layout`, `app-metric-strip-layout`, `app-metric-card`)
- [ ] Mọi hằng số đối chiếu đúng 5 VM nguồn, có comment trỏ file nguồn
- [ ] R4/G0 giữ `targetScreenId=undefined`, nút disabled
- [ ] Test FE-only PASS
