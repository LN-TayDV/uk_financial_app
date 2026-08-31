# fn-gov-001 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/MAIN-GOV-01/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-GOV-01/SPEC.md)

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
| Screen ID | `fn-gov-001` |
| Tên | Chốt số kỳ phân tích |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/gov/001/a/` |
| ScreenModel (VM) | `gov001.a.vm.ts` |

**Nghiệp vụ tóm tắt:** KTT/QTV chứng nhận (certify) bộ số một kỳ hoặc chốt hàng loạt nhiều kỳ (wizard
G5) sau khi kiểm tra đủ nguồn (BCTC/AR-AP/NH/WACC), đóng băng KPI snapshot và gắn mã CERT để CFO/GĐ
tin số trên HOME/board. 2 tab độc lập: "Chốt một kỳ" (mặc định) và "Wizard chốt dải kỳ · G5" (3 bước).

## 1.3 Bố cục UI

```
┌─ Tab: [Chốt một kỳ] [Wizard chốt dải kỳ · G5] ───────────────────────────────────┐
│ Kỳ: [2026-Q2 ▼]  Trạng thái: ○ Nháp  ● Đã chốt  ○ Mở lại                        │
│ Nguồn: BCTC v3 · AR v2 · AP v2 · NH v1     [Mở DATA-01]                          │
│ Checklist bắt buộc: ☑ BCTC đủ Dupont/Z  ☑ AR/AP  ☑ NH cân tổng  ☑ WACC params OK │
├─ KPI đóng băng (preview) ────────────────────────────────────────────────────────┤
│ ROE · Z-Score · DSO · DPO · Current · WACC · CCC                                │
├─ [Chốt số kỳ] [Mở lại — lý do*] [Xuất biên bản PDF] ─────────────────────────────┤
└─ Audit … ────────────────────────────────────────────────────────────────────────┘

Tab Wizard (3 bước, `nts-wizard`):
Bước 1: Grain + dải kỳ + preset (8Q/12Q/4Q gần nhất/theo DATA-06 spine)
Bước 2: Ma trận kỳ × readiness (BCTC/AR-AP/NH/WACC) → Đủ/Warn/Thiếu + Action
Bước 3: Preview KPI đóng băng + Chấp nhận stale + [Chốt hàng loạt] → kết quả CERT từng kỳ (partial OK)
```

→ ScreenModel state (`gov001.a.vm.ts`, đã tạo Phase 2): `periodMatrix[]`, `certifications{}`,
`activeTab`, `selectedPeriodId`, `auditLog[]`, `bulkFrom/bulkTo/grain/acceptStale`, `wizardMatrix`
(computed), `lastBulkResult`.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0/2 — mock, chưa API thật)

```
[Load màn] → mock periodMatrix hard-code trong gov001.a.vm.ts (dùng lại spine fn-data-001)
[Tab Chốt một kỳ] → chọn kỳ → checklist/badge derive từ periodMatrix
  → bấm Chốt số kỳ → (nếu Stale) confirm dialog → mock tạo CERT, ghi audit
  → bấm Mở lại → bắt buộc lý do → badge "Mở lại", ghi audit
[Tab Wizard] → chọn dải/preset → ma trận readiness → bước 3 Chốt hàng loạt
  → mock job (1 kỳ lỗi cố định demo partial success) → dialog kết quả
[Mở DATA-01 / preset "theo DATA-06 spine"] → navigateToScreenId thật sang DATA001_A/DATA006_A
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET | `/governance/certification/{periodId}` | Trạng thái chốt số 1 kỳ | Chưa tồn tại — new-logic |
| 02 | POST | `/governance/certification/{periodId}/certify` | Chốt 1 kỳ | Chưa tồn tại — new-logic |
| 03 | POST | `/governance/certification/{periodId}/reopen` | Mở lại 1 kỳ | Chưa tồn tại — new-logic |
| 04 | GET | `/governance/certification/{periodId}/preview-kpis` | Preview KPI đóng băng | Chưa tồn tại — new-logic |
| 05 | GET | `/data/readiness/pack-checklist?periodId=` | Checklist theo kỳ | Chưa tồn tại — new-logic |
| 06 | GET | `/governance/certification/bulk/preview?from=&to=&grain=` | Ma trận sẵn sàng dải kỳ | Chưa tồn tại — new-logic |
| 07 | POST | `/governance/certification/bulk/certify` | Chốt hàng loạt | Chưa tồn tại — new-logic |
| 08 | POST | `/governance/certification/bulk/reopen` | Mở lại dải | Chưa tồn tại — new-logic |
| 09 | GET | `/governance/certification/bulk/{jobId}` | Trạng thái job dải | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (pattern `data001.a.vm.ts` /
`fov001.a.vm.ts`), API thật sẽ nối sau khi user duyệt thiết kế BE riêng (new-logic, ngoài phạm vi
Phase 0/2 này).

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method | API |
|----------|---------------------|-----|
| Load màn | `mount()` | Mock data trong VM, không gọi API |
| Đổi kỳ chốt | `selectedPeriodId` (v-model) | Filter/derive client-side |
| Chốt số kỳ | `certifySingle()` | Mock tạo CERT — không gọi API thật |
| Mở lại kỳ | `openReopenSingle()`/`confirmReopenSingle()` | Mock — không gọi API thật |
| Xuất biên bản PDF | `exportSinglePdf()` | Sinh file `.txt` mock client-side |
| Đổi preset dải wizard | `applyPreset()` | Filter client-side |
| Toggle bỏ qua kỳ (wizard) | `toggleSkipPeriod()` | Filter client-side |
| Chốt hàng loạt | `runBulkCertify()` | Mock job — không gọi API thật |
| Mở lại dải | `openReopenBulk()`/`confirmReopenBulk()` | Mock — không gọi API thật |
| Xuất biên bản dải PDF | `exportBulkPdf()` | Sinh file `.txt` mock client-side |
| Mở DATA-01/DATA-06 | `goToSource(screenId)` | `navigateToScreenId('DATA001_A' | 'DATA006_A')` thật |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/gov/001/a/index.vue`, `view/gov/001/a/gov001.a.vm.ts`, `view/gov/001/a/gov001.a.style.css` |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng cho fn-gov-001 (chưa có Java code)
cd uk.vue/src/main/webapp
npx vue-tsc --noEmit -p build/typescript/ts-config-modules/fn.json
UK_SCREEN_MODULES="gov/001" FORCE_SCREEN_BUILD=1 node build/cli/build-layers.cjs
```

## 1.10 Nguyên tắc Coder

> Chi tiết: [workflow-coder-map.md](./workflow-coder-map.md)

- Chỉ tạo `index.vue` + `*.vm.ts` + `*.style.css` với mock data — không tạo API/entity mới.
- Tái dùng component `nts-*`/layout `app-*` theo catalog vue-ui-components (`app-approval-layout`,
  `nts-wizard`) — không tạo component mới.
- Không đăng ký `ProgramsManager` (bước tiếp theo xử lý riêng theo yêu cầu user).
- Ma trận kỳ dùng lại đúng spine 10-quý của `fn-data-001` — không bịa dải số độc lập.

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-02: POST /governance/certification/{periodId}/certify

### 1.1 Tổng quan API

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | Đóng băng KPI snapshot + gắn mã CERT cho 1 kỳ |
| Khi nào gọi | Bấm "Chốt số kỳ" (khi có BE thật) |
| Trạng thái | Chưa tồn tại — Phase 0/2 dùng mock |

*(API-01,03…09 tương tự — xem §1.5. Chi tiết đầy đủ sẽ điền khi có thiết kế BE thật, ngoài phạm vi Phase 0/2.)*

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0/2)

## 3.1 Chạy regression

```bash
# Chưa có task Gradle riêng — Phase 4 test render/mock theo test-matrix.md
```

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `gov001.a.vm.ts` (mock data/rule) | TM-01-* … TM-06-01 (test-matrix.md) — render đúng field + rule đúng SPEC |
| `index.vue` (layout) | TM-01-*, kiểm tra layout khớp SPEC §4 |

## 3.3 Checklist E2E

- [ ] Load màn — hiển thị đúng tab, checklist, badge
- [ ] Đổi kỳ — checklist/badge re-tính đúng
- [ ] Chốt/Mở lại (single + dải) — đúng rule block/confirm/required
- [ ] Wizard 3 bước — ma trận + partial success đúng
- [ ] Test PASS (FE-only, không phải test nghiệp vụ thật)

---

# Phần 4 — Quy trình skill

```
Discovery (N/A — module GOV chưa qua Discovery riêng, dùng SPEC.md làm input) → BA → ⛔ user OK
  → Coder (coder-map) → Review → Test PASS (FE-only)
```

## 4.1 Tra cứu theo phase

| Phase | Đọc |
|-------|-----|
| BA | workflow Phần 1, business-analysis.md, SPEC.md nguồn |
| Coder | **workflow-coder-map.md** § API |
| Review | BA scope, risk-matrix.md |
| Test | Phần 3, test-matrix.md |
