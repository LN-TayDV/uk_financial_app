# fn-fov-001 (FOV001_A) — Code discovery report

> Generated: 2026-07-14 · Manifest: `projects/financial-app/manifest.yaml`
> Method: [codebase-scan-method.md](../../../framework/discovery/codebase-scan-method.md)

---

## 1. Screen ID parsed

| Field | Value |
|-------|-------|
| Screen ID | `fn-fov-001` (Bean id thật: `FOV001_A`) |
| screenFolder | `fov/001/a` |
| Route (expected) | `/fov/001/a` |
| FE view path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/fov/001/a/` |
| Status | **partial** — FE scaffold có, BE hoàn toàn chưa tồn tại |

---

## 2. Branch FE

### F1–F2 View + VM

| Path | Status | Notes |
|------|--------|-------|
| `view/fov/001/a/index.vue` | found | `app-dashboard-layout` + `app-metric-strip-layout` (5 đèn) + list thông báo, đọc `getModel('FOV001_A')` |
| `view/fov/001/a/fov001.a.vm.ts` | found | `Fov001A extends ScreenModel` — `signals` và `notifications` là **mock data hard-code**, `mount()` rỗng với TODO `// TODO BE: gọi API tổng hợp 5 đèn + thông báo theo company/period` |
| `view/fov/001/b/` | found | Setting: cấu hình dashboard & thông báo — cũng chỉ scaffold, chưa nối API |

### F3 Store / F4 API / F5 ENDPOINTS

| Path | Status | Notes |
|------|--------|-------|
| Vuex/store riêng | not_found | Screen dùng `ScreenModel` (MVVM hub), không có store riêng |
| API wrapper cho fov001 | not_found | Không có file gọi HTTP nào trong `view/fov/001/**` |
| ENDPOINTS block `fov001` | not_found | — |

---

## 3. Branch BE

### Ctx modules tồn tại trong `uk.fn/fn.ctx/`

| Module | Nội dung thực | Liên quan fov001? |
|--------|----------------|--------------------|
| `func` | Formula engine tổng quát (#1–510: NPV/WACC/Altman Z'/EOQ...), `FormulaWebService` generic evaluate — không có domain nghiệp vụ "5 đèn tín hiệu" | Gián tiếp — có thể dùng làm công thức tính, nhưng cần lớp domain riêng tổng hợp theo company/period |
| `ffr` | Chỉ có `FfrPubMarker` / `FfrPubImpMarker` — **module rỗng**, chưa có DOM/APP/WS thật | Không dùng được |

### WebServices found

| @Path | Class | Module |
|-------|-------|--------|
| — | — | Không có WebService nào cho `fov`, `frp`, `frs`, `fst` |

### Kết luận nhánh BE

- **Không tồn tại ctx module `fov`** (dashboard tổng hợp).
- **Không tồn tại ctx module `frp`/`frs`** — đây là nguồn dữ liệu cho 4/5 đèn (Thanh khoản, Hiệu quả, Đòn bẩy, Sinh lời đều đến từ BCTC ở `frp001` + đòn bẩy ở `frs001`; Tuân thủ pháp lý đến từ `frs001/c` trần lãi vay + `frs004` cảnh báo).
- `fn-func` chỉ là formula engine thuần túy (input → output theo công thức), không có domain lưu trữ/tổng hợp dữ liệu doanh nghiệp theo company/period.

→ **Nối API thật cho 5 đèn tín hiệu đòi hỏi dựng mới toàn bộ tầng BE domain** (ít nhất: nhập/lưu BCTC, tính chỉ số thanh khoản/đòn bẩy/sinh lời, ngưỡng cảnh báo, tổng hợp theo company/period) — không phải sửa surgical một API có sẵn.

---

## 4. API inventory (draft)

| # | ENDPOINTS key | HTTP | Full path | WebService | Finder/Handler | Module | FE |
|---|---|---|---|---|---|---|---|
| — | (không có) | — | — | — | — | — | `fov001.a.vm.ts` đang dùng mock data |

---

## 5. Gaps & questions for user

- [ ] Không có BE nào cho `fov`/`frp`/`frs`/`fst` — đây là **new-logic**, không phải bug/tính năng nhỏ trên nền có sẵn.
- [ ] Theo `CLAUDE.md`: *"Task phân loại `new-logic` → không tự code; dừng, chờ user tự làm hoặc hướng dẫn từng bước."* Cần bạn xác nhận hướng đi cụ thể trước khi có BA thật, vì scope hiện tại lớn hơn nhiều so với 1 task màn hình đơn lẻ.
- [ ] Gợi ý thu hẹp scope khả thi cho 1 vòng BA→Coder→Test:
  - **(a)** Chỉ nối 1/5 đèn (vd. Thanh khoản) bằng dữ liệu **nhập tay/giả lập** qua `fn-func` evaluate API có sẵn, để có luồng end-to-end thật đầu tiên — không cần dựng ctx `frp`/`frs`.
  - **(b)** Giữ nguyên mock nhưng làm **Setting `fov001/b`** hoạt động thật (bật/tắt đèn, ngưỡng) — phạm vi FE-only, không cần BE mới.
  - **(c)** Dựng ctx module `frp` (Báo cáo tài chính) trước làm nền — task lớn, nhiều BA/Coder cycle, cần lộ trình riêng.

---

## 6. Recommended Phase 0 plan

Chưa áp dụng — cần chốt hướng ở mục 5 trước khi copy templates, vì "Phase 0 bootstrap" giả định đã biết API inventory thật; ở đây API chưa tồn tại.

---

**⛔ User xác nhận discovery trước khi viết full agent docs?** (OK / sửa / thêm path)
