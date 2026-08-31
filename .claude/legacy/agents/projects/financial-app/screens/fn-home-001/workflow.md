# fn-home-001 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/HOME-00/SPEC.md`](../../../../../skills/fn-screen/spa/HOME-00/SPEC.md)

| Tài liệu | Vai trò |
|----------|---------|
| **File này** | Tổng quan, API (dự kiến — chưa tồn tại), Domain↔Entity |
| **workflow-coder-map.md** | Coder: lưu đồ, I/O, ý nghĩa code |
| **business-analysis.md** | Rủi ro, case tiềm ẩn |

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-home-001` |
| Tên | Trung tâm điều hành & Radar rủi ro |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/home/001/a/` |
| ScreenModel (VM) | `home001.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Hub tổng hợp cho CFO/KTT trả lời nhanh "Doanh nghiệp đang ở đâu — việc nào
cần chú ý trước?" bằng cách tái tạo/đối chiếu số liệu đã có ở 5 màn đã bootstrap thật (`fn-cf-002`,
`fn-data-001`, `fn-cfo-001`, `fn-cfo-002`, `fn-gov-001`), KHÔNG sở hữu dữ liệu riêng. 5 khối nội
dung theo SPEC.md (Wave A): Hero 3 việc ưu tiên, Operating Pulse (4 thẻ), Risk Radar R1–R4, G0
teaser, Plan vs Actual mỏng + Input Hub readiness.

## 1.3 Bố cục UI

```
┌─ Header: Kỳ 2026-Q2 · Trạng thái chốt số: [Nháp] · [Mở GOV-01] ──────────────────────────────────┐
├─ Việc cần làm trước (Hero R4/R2/G0) ──────────────────────────────────────────────────────────────┤
│  [R4 · Công nợ (mock, APAR chưa có)]  [R2 · Cam kết vay → CFO-02]  [G0 · Chính sách (mock)]      │
├─ 1 · Nhịp vận hành (Operating Pulse) ─────────────────────────────────────────────────────────────┤
│  ROE 18,5% (CFO-01) · Z 2,71 Cảnh báo (CFO-02) · Đáy CF 6,0 tỷ (CF-02) · Sẵn sàng DL 63% (DATA-01)│
├─ 2 · Ưu tiên rủi ro (Risk Radar R1–R4) ───────────────────────────────────────────────────────────┤
│  R4 Công nợ (danger, mock) · R2 Đòn bẩy (warn, CFO-02) · R1 Thanh khoản (warn, CF-02) · R3 Z (warn, CFO-02) │
├─ 3 · G0 · Chính sách chỉ huy → DN (teaser mock) ──────────────────────────────────────────────────┤
├─ Kế hoạch so với thực tế (mỏng, mock) ── Input Hub readiness (theo DATA-01 thật) ─────────────────┘
```

→ ScreenModel state (`home001.a.vm.ts`, đã tạo Phase 2): `kyHienTai`, `certStatus`,
`certStatusTone` (computed), `priorities[]`, `pulseCards[]`, `riskRadar[]`, `g0Channel`/`g0Message`,
`planVsActual[]`, `inputHubPacks[]`.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0/2 — mock, chưa API thật)

```
[Load màn] → mock hard-code trong home001.a.vm.ts, tái tạo từ 5 VM nguồn (KHÔNG gọi lại API các
  màn kia — bản thân 5 màn đó cũng chỉ có mock Phase 0/2, chưa có BE)
[Hero/Pulse/Radar/Input Hub] → bấm → goTo(screenId) → navigateToScreenId thật nếu có screenId,
  no-op nếu screenId=undefined (R4 công nợ APAR, G0 chính sách macro — 2 module chưa bootstrap)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2)

**N/A — HOME không có API riêng ở Phase 0/2.** Toàn bộ số liệu là tái tạo tĩnh từ mock của 5 màn
khác. Khi có BE thật cho từng module nguồn (CF/DATA/CFO/GOV), HOME sẽ cần một tầng tổng hợp riêng
(API kiểu `GET /home/pulse-summary`) — thiết kế đó ngoài phạm vi Phase 0/2 này, chờ user duyệt riêng.

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/tái tạo dữ liệu phía FE từ 5 màn nguồn đã bootstrap
(pattern `fov001.a.vm.ts` cho layout dashboard + đọc lại hằng số của `cf002`/`data001`/`cfo001`/
`cfo002`/`gov001` `.vm.ts`). API thật sẽ nối sau khi user duyệt thiết kế BE riêng cho HOME (new-logic,
ngoài phạm vi Phase 0/2 này).

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method | API |
|----------|---------------------|-----|
| Load màn | field init (constructor) | Mock data tái tạo trong VM, không gọi API |
| Bấm thẻ Operating Pulse | `goTo(screenId)` | `navigateToScreenId` thật (CFO-01/CFO-02/CF-02/DATA-01) |
| Bấm nút Hero/Risk Radar (R2/R1/R3) | `goTo(screenId)` | `navigateToScreenId` thật |
| Bấm nút Hero/Risk Radar (R4/G0) | `goTo(undefined)` | No-op — module chưa bootstrap |
| Bấm Input Hub pack | `goTo('DATA001_A')` | `navigateToScreenId` thật |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/home/001/a/index.vue`, `view/home/001/a/home001.a.vm.ts`, `view/home/001/a/home001.a.style.css` |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
cd uk.vue/src/main/webapp
npx vue-tsc --noEmit -p build/typescript/ts-config-modules/fn.json
UK_SCREEN_MODULES="home/001" FORCE_SCREEN_BUILD=1 node build/cli/build-layers.cjs
```

## 1.10 Nguyên tắc Coder

> Chi tiết: [workflow-coder-map.md](./workflow-coder-map.md)

- Chỉ tạo `index.vue` + `*.vm.ts` + `*.style.css` với mock data tái tạo từ 5 màn nguồn — không tạo
  API/entity mới.
- Tái dùng component `app-dashboard-layout`/`app-metric-strip-layout`/`app-metric-card` theo catalog
  vue-ui-components (pattern `fov001/a`) — không tạo component mới.
- Không đăng ký `ProgramsManager` (bước tiếp theo xử lý riêng theo yêu cầu user).
- Mọi hằng số phải đối chiếu đúng 5 VM nguồn (`cf002`/`data001`/`cfo001`/`cfo002`/`gov001` `.vm.ts`)
  — không bịa dải số độc lập, không sửa các file đó.

---

# Phần 2 — Chi tiết từng API (dự kiến)

**N/A** — không có API cho HOME ở Phase 0/2 (xem §1.5).

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0/2)

## 3.1 Chạy regression

```bash
# Chưa có task Gradle riêng — Phase 4 test render/mock theo test-matrix.md
```

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `home001.a.vm.ts` (hằng số/mock) | TM-01-* … TM-05-01 (test-matrix.md) — số liệu khớp 5 VM nguồn |
| `index.vue` (layout) | TM-01-*, kiểm tra layout khớp SPEC HOME-00 |

## 3.3 Checklist E2E

- [ ] Load màn — số liệu khớp 5 VM nguồn, badge chốt số đúng
- [ ] Bấm Operating Pulse — điều hướng đúng màn nguồn
- [ ] Bấm Hero/Risk Radar — R2/R1/R3 điều hướng đúng, R4/G0 no-op
- [ ] Input Hub — đúng 4 pack thật DATA-01
- [ ] Test PASS (FE-only, không phải test nghiệp vụ thật)

---

# Phần 4 — Quy trình skill

```
Discovery (N/A — module HOME chưa qua Discovery riêng, dùng SPEC.md làm input) → BA → ⛔ user OK
  → Coder (coder-map) → Review → Test PASS (FE-only)
```

## 4.1 Tra cứu theo phase

| Phase | Đọc |
|-------|-----|
| BA | workflow Phần 1, business-analysis.md, SPEC.md nguồn |
| Coder | **workflow-coder-map.md** § API |
| Review | BA scope, risk-matrix.md |
| Test | Phần 3, test-matrix.md |
