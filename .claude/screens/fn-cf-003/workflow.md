# fn-cf-003 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/MAIN-CF-03/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-03/SPEC.md)

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-cf-003` |
| Tên | Báo cáo Lưu chuyển Tiền tệ (B03) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/003/a/` |
| ScreenModel (VM, dự kiến) | `cf003.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Lập/xem báo cáo lưu chuyển tiền tệ B03 theo VAS 03 (TT200/99). **Dual view**
đã chốt (G4): `RANGE_5Y` (mặc định — bảng dòng B03 × 5 năm + line tiền cuối kỳ + waterfall, dùng cho
insight/quyết định) và `FILING_2COL` (Năm nay | Năm trước, dùng khi đọc mẫu nộp hoặc xuất PDF — PDF
luôn render 2 cột bất kể UI đang ở view nào).

## 1.3 Bố cục UI

```
┌─ UI-PERIOD-BAR (grain Y) + Phương pháp [TT|GT] + ViewMode [RANGE 5Y ▼ | 2 cột] ──┐
│ Chế độ KT: TT 99/2025 (readonly, từ SET-SYS-01 — mock local)                    │
├─ RANGE_5Y: bảng dòng B03 × 5 cột năm | Line cf.b03.cash_end 5Y | Waterfall kỳ neo┤
├─ FILING_2COL: bảng dòng × (Năm nay | Năm trước) — layout mẫu B03 chuẩn          │
└─ [Tạo báo cáo] [Xuất PDF → luôn FILING_2COL] [Đối chiếu CF-01] ─────────────────┘
```

→ ScreenModel state (Phase 2): `kyBaoCao`, `phuongPhap`, `viewMode` ('RANGE_5Y'|'FILING_2COL'), `matrixRows[]` (5 năm), `filingRows[]` (2 cột), `cagr{ocf, netCashFlow}`.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock data 5 năm hard-code trong cf003.a.vm.ts, mặc định viewMode=RANGE_5Y
[Đổi ViewMode] → chuyển hiển thị, KHÔNG mất kyBaoCao đang chọn (giữ state)
[Tạo/tải báo cáo] → mock: nạp lại từ mảng năm có sẵn, năm thiếu → badge "Thiếu"
[Xuất PDF] → luôn build view FILING_2COL cho kyBaoCao hiện tại (kể cả đang ở RANGE_5Y) — client-side mock export
[Đối chiếu CF-01] → router.push sang fn-cf-001
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET | `/cf/b03?periodId=&method=` | FILING_2COL payload | Chưa tồn tại — new-logic |
| 02 | GET | `/cf/b03/range?toYear=&years=5&method=` | Matrix dòng × năm (RANGE_5Y) | Chưa tồn tại — new-logic |
| 03 | POST | `/cf/b03/generate` | Sinh báo cáo (trực tiếp/gián tiếp) | Chưa tồn tại — new-logic |
| 04 | GET | `/cf/b03/export/pdf?periodId=` | Xuất PDF (luôn 2 cột) | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (giống pattern `fov001.a.vm.ts`
hiện có tại `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/fov/001/a/`), API thật sẽ nối sau khi
user duyệt thiết kế BE riêng (new-logic, ngoài phạm vi Phase 0 này).

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Đổi ViewMode | `setViewMode(mode)` | Toggle hiển thị client-side, giữ `kyBaoCao` |
| Tạo/tải báo cáo | `loadReport()` | Nạp mock, đánh dấu năm thiếu |
| Xuất PDF | `exportPdf()` | Build FILING_2COL mock cho `kyBaoCao`, sinh file client-side |
| Đối chiếu CF-01 | `goToCf01()` | `router.push('/cf/001/a')` |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/cf/003/a/index.vue`, `view/cf/003/a/cf003.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng — Phase 4: kiểm tra render theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- **Giữ đúng cả 2 view `RANGE_5Y` và `FILING_2COL`** — không rút gọn còn 1 view (vi phạm quyết định G4 đã chốt).
- `RANGE_5Y` luôn đúng 5 cột năm (không rút thành 2 cột rồi gọi là 5Y — SPEC §8 quy tắc 4).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-02: GET /cf/b03/range

### 1.1 Tổng quan API

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | Trả matrix dòng B03 × 5 năm cho view RANGE_5Y |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock 5 năm hard-code |

*(API-01, 03, 04 tương tự — xem §1.5.)*

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `cf003.a.vm.ts` (mock 5Y/2COL) | TM-01-*, TM-02-* (test-matrix.md) |

## 3.3 Checklist E2E

- [ ] Load màn mặc định — đúng `RANGE_5Y` với 5 cột năm
- [ ] Đổi ViewMode — không mất `kyBaoCao`
- [ ] Xuất PDF — luôn build FILING_2COL cho kỳ neo
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
