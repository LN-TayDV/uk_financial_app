---
name: rules-09-product-scope
description: >-
  09.02 — Product Scope. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 09.02 — Product Scope

## Mục lục (§1…§7)

1. [10-product-scope-boundary](#10-product-scope-boundary)
2. [11-domain-model](#11-domain-model)
3. [12-api-and-events](#12-api-and-events)
4. [13-nfr-audit-security](#13-nfr-audit-security)
5. [14-integrations](#14-integrations)
6. [15-r2r-bctc-and-phase2-modules](#15-r2r-bctc-and-phase2-modules)
7. [16-data-lineage-and-uat](#16-data-lineage-and-uat)

## §1 10-product-scope-boundary

# 10 — Product Scope Boundary (MVP / Phase 2 / Out)

> **SSOT phạm vi sản phẩm.** Mọi epic/màn mới phải đối chiếu file này trước khi BA OK.  
> **Định vị cốt lõi (2026-07-24):** **Risk Intelligence DN Việt Nam** — xem [`03_decision-spine/SKILL.md` §2](../03_decision-spine/SKILL.md#18-risk-intelligence-vn-spine).  
> File này vẫn là boundary In/Out; thông điệp cũ “Decision Analytics” giữ tương thích.  
> **Không phải:** phần mềm hỗ trợ thao tác hàng ngày của nhân viên kế toán (sổ sách / hạch toán / đối chiếu như sản phẩm chính).

| | |
|--|--|
| **Phiên bản** | **1.3** |
| **Ngày** | 15/07/2026 |
| **Sản phẩm** | Phân tích & Ra quyết định Tài chính Doanh nghiệp — VN |

---

## 0. Nguyên tắc định vị (bắt buộc đọc)

| Lớp | Vai trò trong sản phẩm | Ví dụ phân hệ |
|-----|------------------------|---------------|
| **Core (trọng tâm)** | Insight, mô hình, kịch bản, bảng×time-series đa kỳ | HOME, CFO, **TS**, FORM, CF, APAR |
| **Signal — DATA (first-class)** | Intake BCTC/NH/AR-AP/drivers/**bulk lịch sử**/readiness | DATA-01…**06**, SET-DATA |
| **Thin ops** | **Đã cắt UI** — không mặc định | — |
| **Out** | Nhật ký, bank rec workstation, CoA, khóa sổ kiểu FI | ACC/EXP full |

```text
Quyết định (CFO/GD)
        ↑
   Mô hình & KPI (#1–510, scenario, alert)
        ↑
   Time-series & snapshot
        ↑
   Dữ liệu tín hiệu: Import BCTC/NH/AR-AP  (+ nhập tay tối thiểu)
        ↑
   Hệ thống kế toán / ngân hàng / HĐĐT bên ngoài  ← ưu tiên
```

**Hệ quả thiết kế UI:** màn Core phải “đáng tiền demo”; màn ACC/EXP chỉ đủ để có số — ưu tiên **chế độ B (import)** hơn xây workspace kế toán viên.

---

## 1. Tuyên bố sản phẩm (1 đoạn)

Sản phẩm giúp **CFO, Ban giám đốc và KTT (vai trò phân tích)** hiểu sức khỏe tài chính, thanh khoản, vốn lưu động, rủi ro (Z/covenant), chi phí vốn và phương án đầu tư/what-if — dựa trên **Ross / thư viện `#1–510`**, dữ liệu Việt Nam (VAS/BCTC, thị trường, ngành).  

Sản phẩm **không** nhằm thay thế công cụ hạch toán hàng ngày của KT viên; dữ liệu sổ sách **ưu tiên lấy từ phần mềm kế toán / file BCTC / feed ngân hàng** sẵn có.

---

## 2. Persona — ai là khách hàng chính?

| Persona | Mức độ | Mục tiêu trong sản phẩm |
|---------|--------|-------------------------|
| **CFO** | ★ Primary | Dupont, Z, NPV/WACC, dự báo tiền, what-if, covenant, command |
| **GD / TGĐ** | ★ Primary (consume) | HOME insight + cảnh báo quyết định |
| **KTT** | ◆ Secondary | Cấu hình kỳ/TT, xác nhận số liệu import, hạn mức chiến lược |
| **KT viên** | ◦ Minimal / không phải user chính | Không thiết kế journey “làm sổ mỗi ngày” |
| **NV vận hành** | ◦ Optional | EXP chỉ nếu client cần vòng duyệt chi phục vụ kiểm soát quyết định |
| **QTV** | ◆ | Setting hệ thống |

---

## 3. In scope — MVP (Phase 1) — xếp theo độ ưu tiên sản phẩm

### 3.1 Core — Phân tích & quyết định (bắt buộc)

| Capability | Phân hệ | Ghi chú |
|------------|---------|---------|
| CFO Decision pack | CFO-01…04, SET-CFO-* | Dupont/Z/NPV/WACC/Command — **RANGE đa kỳ mặc định** |
| Multi-period workspace | HOME-00 (`#home00-multiseries/-matrix/-compare2`) | Bảng metric×kỳ, YoY/TTM/CAGR — TS giải thể 19/07/2026, chuyển vào HOME-00, xem [09](../../financial-screens/TS/README.md) (hồ sơ lịch sử) |
| Formula intelligence | FORM | Catalog `#CT`, evaluate, **evaluate-range** |
| Liquidity decision | CF-01…03 | Forecast & gap; horizon D/W + B03 5Y |
| Working capital insight | APAR-01/02 | Aging + **DSO/DPO 24M** |
| Executive hub | HOME-00 | KPI + spark/bảng 12M + alert |
| Market & industry | SET-CFO + SET-MKT/IND | Rf, ERP, β, peer (P1 official) |
| Localization đọc số VN | SYS-* | TT, thuế model, format |
| Plan vs Actual (G6) | HOME Pulse + DATA/plan import | **In 2026-07-24** — variance mỏng; chưa full EPM |

### 3.2 Signal — Phân hệ DATA (bắt buộc, đặc tả riêng)

Không gộp “import” vào CFO. Phải có đủ:

- MAIN-DATA-01 Ma trận sẵn sàng pack × nguồn (+ tab lịch sử / lỗ kỳ)  
- MAIN-DATA-02 BCTC · 03 NH · 04 AR/AP · 05 Drivers · **06 Nạp lịch sử đa kỳ**  
- SET-DATA-01/02/03  
- Schemas + samples (kể cả `bctc_history_*.json`) trong `ba-prototype/mock/`  
- Rule UI: [`00-quy-tac-bang-time-series-da-ky.md`](../../financial-screens/00-quy-tac-bang-time-series-da-ky.md)

| Capability | Cách làm |
|------------|----------|
| BCTC B01/B02/B03 | DATA-02 import một kỳ |
| BCTC nhiều kỳ | **DATA-06** bulk `periods[]` |
| Số dư & GD NH | DATA-03 |
| Open AR/AP | DATA-04 |
| Vay / định kỳ | DATA-05 |
| Thị trường / ngành | SET-CFO / SET-MKT / SET-IND (chứng nhận qua DATA-01) |

### 3.3 Thin ops

**Đã cắt khỏi đặc tả UI v3.0** (EXP, ACC workstation, HĐĐT, nhắc nợ).  
Nếu khách hàng sau này yêu cầu — mở lại scope tường minh, không mặc định.

---

## 4. Chế độ triển khai (cập nhật ưu tiên)

| Chế độ | Mô tả | Khuyến nghị |
|--------|-------|-------------|
| **B — Analytics-first (mặc định)** | Import BCTC/AR/AP/NH; product = insight + quyết định | ★ Chọn mặc định |
| **A — Ops-lite kèm theo** | Thêm EXP/ACC mỏng khi thiếu hệ thống nguồn | Chỉ khi khách bắt buộc |
| Full bookkeeping | Sổ chính thay KT | **Out** — không định vị |

---

## 5. Phase 1.1 (cùng DNA phân tích)

| Hạng mục | Vì sao (quyết định) |
|----------|---------------------|
| Loan schedule + payroll stub | Forecast CF tin cậy hơn → quyết định thiếu hụt |
| SET-MKT lịch sử + stale warning | WACC/NPV không “số chết” |
| SET-IND peer | Quyết định tương đối ngành |
| Scenario packs / stress nhẹ | CFO-04 + CF-02 |
| Lineage “Explain this number” | Tin số trước khi quyết định |

*(Audit đầy đủ chứng từ ops chỉ bắt buộc nếu Thin ops được bật.)*

---

## 6. Phase 2 — Mở rộng **đúng hướng analytical**

| Ưu tiên Phase 2 (analysis) | Không ưu tiên (ops kế toán) |
|----------------------------|-----------------------------|
| Driver-based FP&A, board pack | PO / 3-way match / TSCĐ / kho như sản phẩm chính |
| Peer/benchmark enrichment | Tờ khai thuế thay thế đại lý |
| Credit analytics nâng cao | Workspace KT full |
| Monte Carlo / simulation productized | Hạch toán chi tiết đa sổ |
| Multi-entity **consolidation analytics** | Intercompany booking ops |

Module ops (PUR/INV/FA/TAX filing) chỉ mở nếu chiến lược sản phẩm đổi — phải **sửa lại** file scope này và định vị.

---

## 7. Out of scope (nhấn mạnh)

- Sản phẩm **hỗ trợ nhân viên kế toán** làm việc hàng ngày (nhập chứng từ hàng loạt, đối chiếu NH như core job)  
- Thay thế MISA / Fast / SAP FI /Oracle Financials cho sổ sách  
- PO, kho, TSCĐ, CRM bán hàng như module chính  
- Core banking  

Vẫn **Out** các mục trước đây: HRIS full, WMS, nộp thuế tự động thay thế tư vấn thuế, v.v.

---

## 8. Ma trận quyết định sprint

| Câu hỏi | Làm trong Core MVP? |
|---------|---------------------|
| CFO/GD dùng để **quyết định** trong 30–60s? | Có → ưu tiên |
| Chỉ phục vụ KT ghi sổ mỗi ngày? | Không → Out hoặc Thin tối đa |
| Có thể **import** thay vì build màn nhập? | Prefer import |
| Gắn `#CT` Ross / scenario / alert? | Có → Core |

---

## 9. Hệ quả với đặc tả màn `financial-screens` (v3.2 → portfolio v1.7)

| Nhóm | Trạng thái |
|------|------------|
| HOME, CFO-01…03, CF-02, APAR, FORM-01, **GOV-01 (+G5 wizard)**, DATA-01/02/04/06, UI-* | **Core Keep** |
| CFO-04, CF-01/03, TS-01, SET-CFO | **Keep + Thin** (xem `_GAP-REVIEW` §3) |
| TS-03, SET-SYS-03, SET-FORM-02 | **Merge** vào màn cha |
| TS-02, FORM-02, SET-DATA hub | **Thin / Defer UI sprawl** |
| SET-MKT/IND, GOV-02 folder | **Defer P2** — stub SET-CFO-01 / **wizard đã có trên GOV-01** |
| Tích hợp hệ thống lớn (PMKT/NH/…) | **G11** — [`14-integrations`](./14-integrations.md) §7 |
| DATA (gồm DATA-06) | **Signal — bắt buộc** |
| EXP, ACC, SET-SYS-06, SET-APAR-02 | **Đã xóa** |

SSOT quyết định màn: [`screens/_GAP-REVIEW.md`](../../financial-screens/screens/_GAP-REVIEW.md) **v1.8**.

Wireframe ops không còn trong catalog UI active.

**Sau mỗi sửa scope/màn:** chạy [`../00-quy-tac-danh-gia-lai-ba.md`](../00-quy-tac-danh-gia-lai-ba.md) → cập nhật [`../99-danh-gia-san-sang.md`](../99-danh-gia-san-sang.md).

---

## 10. Tiêu chí chấp nhận phạm vi

- [ ] PO + CFO sponsor xác nhận §0–§1 (định vị analytical)  
- [ ] Chọn **B mặc định** hoặc biện minh A  
- [ ] Backlog sprint sắp theo Core trước Thin ops  
- [ ] Không mở epic “làm sổ cho KT” trước khi Core CFO+FORM+forecast đạt UAT  

---

## 11. Liên kết

| Tài liệu | Vai trò |
|----------|---------|
| [11-domain-model.md](./11-domain-model.md) | Entity — signal vs decision |
| [14-integrations.md](./14-integrations.md) | Import-first |
| [15-r2r-bctc-and-phase2-modules.md](./15-r2r-bctc-and-phase2-modules.md) | BCTC là tín hiệu |
| [99-danh-gia-san-sang.md](../99-danh-gia-san-sang.md) | Đánh giá lại theo định vị mới |
| [`financial-screens`](../../financial-screens/README.md) | UI — phân lớp Core/Signal/Thin |

## §2 11-domain-model

# 11 — Domain Model (Decision Analytics MVP)

> Entity cho **import → certify → insight**. Không còn ExpenseRequest / Journal workstation.

---

## 1. Sơ đồ

```mermaid
erDiagram
  Organization ||--o{ AnalyticPeriod : has
  Organization ||--o{ ImportBatch : has
  ImportBatch ||--o{ ImportArtifact : contains
  AnalyticPeriod ||--o| PeriodCertification : may_have
  PeriodCertification ||--|{ KpiSnapshot : freezes
  Organization ||--o{ Party : has
  Party ||--o{ ArInvoice : customer
  Party ||--o{ ApInvoice : vendor
  Party ||--o{ CreditLimit : has
  Organization ||--o{ BankAccount : has
  BankAccount ||--o{ BankTxn : has
  CashForecastRun ||--|{ CashForecastLine : lines
  CashForecastRun ||--o| ForecastLock : lock
  Covenant ||--|{ CovenantMeasure : measures
  MarketParamSet ||--o{ MarketParamPoint : history
  FormulaBinding ||--o{ KpiSnapshot : computes
```

---

## 2. Master & tín hiệu

| Entity | Key | Ghi chú |
|--------|-----|---------|
| `Organization` | orgId | MST, CheDoKeToan |
| `AnalyticPeriod` | periodId | Kỳ phân tích (không = kỳ khóa sổ KT) |
| `Party` | partyId | KH/NCC |
| `CreditLimit` | partyId | APAR insight |
| `BankAccount` | soTk | CF |
| `MarketParamSet` | asOf | WACC |
| `IndustryBenchmark` | nganh+year | Peer |
| `Covenant` | id | Banking |

---

## 3. Import & governance

| Entity | Mô tả | Trạng thái |
|--------|-------|------------|
| `ImportBatch` | 1 lần nạp | `Draft\|Published\|Failed` |
| `ImportArtifact` | BCTC / AR / AP / BANK file | schemaVersion |
| `PeriodCertification` | Chốt số kỳ | `Certified\|Reopened` |
| `KpiSnapshot` | Giá trị đóng băng | formulaRef, paramHash, certificationId |
| `ExplainPayload` | Cache panel Explain | inputs[], lineage |

---

## 4. Giao dịch / open items (từ import)

| Entity | Trạng thái |
|--------|------------|
| `ArInvoice` / `ApInvoice` | Open/Partial/Paid *(read từ import)* |
| `BankTxn` | Từ bank sample/feed |
| `CashForecastRun` | scenario + **version** + LockStatus |
| `CashForecastLine` | 13W matrix |
| `LoanScheduleLine` / `RecurringPayment` | Phase 1.1 |
| `ProjectAppraisal` | NPV |
| `AuditLog` | certify, lock, import, param change |

---

## 5. Invariants

| ID | Rule |
|----|------|
| INV-AR | Σ aging bucket = tổng open AR |
| INV-BANK | Σ account balance = totalAvailable (nếu có) |
| INV-CERT | KPI board mặc định = snapshot Certified |
| INV-FORECAST | HOME gap alert ← scenario Locked |
| INV-EXPLAIN | Mọi KPI Core có formulaRef |

---

## 6. Out-of-domain (đã cắt)

`ExpenseRequest`, `ApprovalStep`, `JournalEntry` workstation, `BankRecSession`, `BudgetCell` EXP — **không implement** trừ đổi scope.

---

## 7. API gợi ý (bổ sung)

| | |
|--|--|
| POST `/imports` · POST `/imports/{id}/publish` | DATA |
| POST `/periods/{id}/certify` · `/reopen` | GOV |
| GET `/kpi/{code}/explain?period=` | Explain |
| POST `/cash-forecasts/{id}/versions` · `/lock` | CF-02 |

Chi tiết khung: [12-api-and-events.md](./12-api-and-events.md).

## §3 12-api-and-events

# 12 — API Contracts & Domain Events (MVP outline)

> Outline hợp đồng dịch vụ cho biên MVP. Chi tiết path/DTO cuối cùng theo [`uk-monorepo-api-conventions`](../../../../legacy/agents/framework/stack/uk-monorepo/uk-monorepo-api-conventions.md) khi vào Screen Agent.  
> Mục tiêu BA: **đủ để FE prototype và BE thiết kế** không lệch tên entity.

---

## 1. Nguyên tắc

| Rule | Mô tả |
|------|-------|
| Idempotent POST thanh toán / duyệt | `Idempotency-Key` |
| Mọi biến đổi chứng từ | ghi `AuditLog` |
| Đọc KPI | có thể cache; luôn trả `formulaRef`, `asOf`, `version` |
| Lỗi | message tiếng Việt + code máy (`IMPORT_BS_UNBALANCED`, `PERIOD_LOCKED`) |
| Phân trang | list transaction mặc định |

---

## 2. Nhóm API theo bounded context

### 2.1 SYS

| Method | Resource (logic) | Mô tả |
|--------|------------------|-------|
| GET/PUT | `/settings/organization` | SYS-01 |
| GET/PUT | `/settings/tax` | SYS-02 |
| GET/PUT | `/settings/locale` | SYS-07 |
| GET/POST | `/fiscal-periods` | SYS-05 |
| POST | `/fiscal-periods/{id}/close` · `/lock` · `/reopen` | |
| GET/PUT | `/roles/limits` · `/roles/matrix` | SYS-04 |
| GET/PUT | `/banks/default-payment` | SYS-03 |
| GET/PUT | `/einvoice/provider` · POST `/einvoice/ping` | SYS-06 |

### 2.2 ACC / EXP — **Out of MVP API**

> Không triển khai như biên sản phẩm chính. Giữ stub tài liệu lịch sử nếu cần Phase A (ops-lite) — **không** nằm backlog Core.

| Method | Resource | Ghi chú |
|--------|----------|---------|
| — | `/journals`, `/bank-rec/*`, `/ar/reminders`… | **Out** trừ khi Scope mở lại tường minh |

### 2.3 CF

| Method | Resource | Mô tả |
|--------|----------|-------|
| GET | `/bank-accounts` · `/bank-txns` | CF-01 |
| GET | `/series/cash.balance` · `cash.in_out` | query from–to · grain |
| POST | `/cash-forecasts/runs` | scenario |
| GET | `/cash-forecasts/runs/{id}` | 13W matrix |
| POST | `/cash-forecasts/runs/{id}/versions` | Lưu phiên bản |
| POST | `/cash-forecasts/versions/{vid}/lock` | Khóa |
| GET | `/reports/cash-flow-statement` | CF-03 · dải năm |
| GET/PUT | `/loans` · `/loans/{id}/schedule` | Phase 1.1 |
| GET/PUT | `/recurring-payments` | Phase 1.1 payroll stub |

### 2.4 DATA & GOV

| Method | Resource | Mô tả |
|--------|----------|-------|
| POST | `/imports` | Upload batch 1 kỳ |
| POST | `/imports/bulk` | **DATA-06** — body `periods[]` schema 1.1 |
| POST | `/imports/{id}/publish` | Nháp |
| GET | `/imports/samples` | Link schema + history sample |
| GET | `/data/readiness` | Matrix pack × nguồn (± dải kỳ) |
| GET | `/data/period-gaps` | Lỗ kỳ trên spine |
| POST | `/periods/{id}/certify` | Chốt số **theo kỳ** |
| POST | `/periods/{id}/reopen` | + reason |
| GET | `/kpi/{code}/explain` | UI-EXPLAIN |

### 2.4b Analytics / TS Hub (Core)

| Method | Resource | Mô tả |
|--------|----------|-------|
| GET | `/analytics/matrix` | `metrics[]`, `grain`, `from`, `to`, `scenario`, `certifiedOnly` |
| GET | `/analytics/series` | 1 series + dải |
| POST | `/formulas/evaluate-range` | `{ formulaId, periodIds[] }` |
| GET/PUT | `/analytics/views` | TS favorite / preset packs |

Query bắt buộc trả: `periodId`, `grain`, `value`, `certificationId?`, `qualityFlag` (gap → null + flag).

### 2.5 APAR (insight)

| Method | Resource | Mô tả |
|--------|----------|-------|
| GET | `/ar/open-items` · `/ar/aging` | Từ DATA publish |
| GET | `/series/ar.dso` | dải tháng |
| GET | `/ap/open-items` · `/ap/aging` | |
| GET | `/series/ap.dpo` | dải tháng |
| GET/PUT | `/credit-limits` | SET-APAR insight |

**Out:** `/ar/.../collect`, `/ar/reminders`, `/ap/payment-proposals` (ops).

### 2.6 CFO / FORM / MKT

| Method | Resource | Mô tả |
|--------|----------|-------|
| GET/PUT | `/cfo/wacc-params` | SET-CFO-01 |
| GET | `/cfo/dupont` · `/cfo/zscore` | query `from`/`to`/`grain` (RANGE) |
| POST | `/cfo/projects` · POST `/cfo/projects/{id}/npv` | |
| POST | `/cfo/simulations` | Command CFO-04 |
| GET/PUT | `/cfo/covenants` | |
| GET | `/cfo/covenants/headroom` | HOME |
| GET/PUT | `/market/params` · `/market/history` | SET-MKT |
| GET | `/industry/benchmarks` | SET-IND |
| GET | `/formulas` · GET `/formulas/{n}` | FORM |
| POST | `/formulas/{n}/evaluate` | 1 kỳ |
| POST | `/formulas/evaluate-range` | xem §2.4b |

---

## 3. Time-series API thống nhất

```
GET /series/{seriesId}?from=&to=&grain=&scenario=&orgId=
→ { seriesId, grain, points: [ { periodStart, periodEnd, value, qualityFlag, version } ] }
```

`seriesId` SSOT: [../catalog/charts-timeseries.md](../catalog/charts-timeseries.md).

---

## 4. Domain events (bus nội bộ / webhook sau)

| Event | Khi nào | Consumer |
|-------|---------|----------|
| `ImportBatchPublished` | DATA publish nháp | Readiness, FORM |
| `ImportBulkCompleted` | DATA-06 | Period spine, TS |
| `PeriodCertified` | GOV chốt | CFO/TS default filter |
| `PeriodReopened` | GOV mở lại | Invalidate cache |
| `PeriodGapDetected` | Spine thiếu kỳ | DATA-01 banner |
| `ForecastPublished` | CF-02 version | HOME, CFO |
| `ForecastVersionLocked` | CF lock | Alert thiếu hụt |
| `CovenantBreached` / `CovenantWarning` | | HOME alert |
| `KpiRecomputed` | job EOM / sau CERT | snapshots đa kỳ |
| `FormulaEvaluated` / `FormulaRangeEvaluated` | FORM | audit calc |

Payload tối thiểu: `eventId, type, occurredAt, orgId, aggregateType, aggregateId, actorId, data` (+ `periodId` khi có).

**Out (không emit trên Core):** `ExpenseApproved`, `JournalPosted`, `BankRecCompleted`, reminder AR…

---

## 5. Job / batch MVP

| Job | Tần suất | Output |
|-----|----------|--------|
| `aging-snapshot` | EOD | `ar/ap.aging_snapshot` |
| `kpi-monthly` | EOM | DSO/DPO/ROE… |
| `cash-forecast-suggest` | tuần | prefill CF-02 |
| `covenant-check` | ngày | headroom |

---

## 6. Mã lỗi chuẩn (ví dụ)

> Rà lại 21/07/2026: 4 mã cũ (`JE_UNBALANCED`, `SOD_VIOLATION`, `BUDGET_EXCEEDED`, `BANK_REC_DIFF`)
> tham chiếu entity đã cắt (JE, EXP/budget, bank-rec workstation — xem
> [`10-product-scope-boundary.md`](./10-product-scope-boundary.md) §3.3, [`11-domain-model.md`](./11-domain-model.md)
> §6). Đổi sang tương đương thật trong domain hiện hành (import/certify/credit-limit/RBAC); giữ
> nguyên các mã không đụng entity đã cắt.

| Code | HTTP | Message VN gợi ý |
|------|------|------------------|
| `PERIOD_LOCKED` | 409 | Kỳ phân tích đã Certified — không thể sửa dữ liệu import trong kỳ này |
| `IMPORT_BS_UNBALANCED` | 400 | Bảng cân đối kế toán không cân (Tổng Tài sản ≠ Tổng Nguồn vốn) — *thay `JE_UNBALANCED`: validate khi import B01 qua DATA-02/06, không phải khi ghi JE* |
| `ROLE_NOT_ALLOWED` | 403 | Vai trò của bạn không được phép thực hiện thao tác này — *thay `SOD_VIOLATION`: domain không có luồng duyệt "tạo ≠ duyệt" (maker-checker) như EXP; ràng buộc thật là RBAC theo ma trận SYS-04 (vd chỉ KTT certify, chỉ QTV reopen)* |
| `CREDIT_LIMIT_EXCEEDED` | 422 | Vượt hạn mức tín dụng đã thiết lập cho khách hàng — *thay `BUDGET_EXCEEDED`: không có Budget/EXP trong MVP (P1 mở, xem `99-danh-gia-san-sang.md`); tương đương thật là `CreditLimit` (APAR insight, `11-domain-model.md` §2)* |
| `LIMIT_EXCEEDED` | 422 | Vượt hạn mức duyệt của vai trò |
| `BANK_BALANCE_MISMATCH` | 200 (cảnh báo, không chặn) | Số dư ngân hàng nhập lệch với số tính toán — cảnh báo mềm, không chặn publish — *thay `BANK_REC_DIFF`: không có bank-rec workstation phải "hoàn tất đối chiếu"; chỉ có cảnh báo mềm SoR↔bank↔cash (xem `99-review-erp-world-models.md` §3.1 "Warn lệch TIEN")* |
| `FORMULA_INPUT` | 400 | Thiếu tham số công thức #{n} |

---

## 7. DoD API BA

- [ ] Mỗi màn Main trong MVP map ≥1 GET list + 1 command đổi trạng thái (nếu có)  
- [ ] Mọi KPI màn có nguồn series hoặc `/cfo/*` hoặc `/formulas/{n}/evaluate`  
- [ ] Event list §4 được Architecture xác nhận

## §4 13-nfr-audit-security

# 13 — NFR · Audit · Bảo mật · Vận hành (MVP)

> Yêu cầu phi chức năng tối thiểu để gọi là **sản phẩm**, không chỉ prototype.

> **Rà lại 21/07/2026:** §2 (audit-trail entity), §3 (SoD), §4 (hiệu năng "list journal"), §7
> (Posted/HĐĐT) trước đây mô tả nguyên trạng workflow `ACC`/`EXP` đã cắt khỏi đặc tả UI (xem
> [`10-product-scope-boundary.md`](./10-product-scope-boundary.md) §3.3/§9,
> [`11-domain-model.md`](./11-domain-model.md) §6 "Out-of-domain"). Đã sửa từng mục theo tương
> đương thật trong domain hiện hành (`ImportBatch`/`PeriodCertification`/`CreditLimit`/`WaccParams`/
> `Covenant`/`CashForecastRun`); mục nào không có tương đương thật (SoD maker-checker, HĐĐT) ghi rõ
> "không áp dụng" thay vì mô tả workflow đã cắt.

---

## 1. Phân loại dữ liệu

| Loại | Ví dụ | Yêu cầu |
|------|-------|---------|
| Bí mật | Token HĐĐT, kết nối NH | Mã hóa at-rest; không log full token |
| Cá nhân / DN nhạy cảm | MST, STK, số tiền lương stub | RBAC; mask trên UI role thấp |
| Tài chính | Số dư, BCTC, KPI | Audit đọc với role CFO+ *(tuỳ chính sách)* |
| Công khai nội bộ | Danh mục chi phí | |

---

## 2. Rem authenticity — Audit trail

Mọi thay đổi trên:

`ImportBatch` (publish), `PeriodCertification` (certify/reopen), `CreditLimit`, `WaccParams`, `Covenant`, `CashForecastRun` (version/lock).

| Field AuditLog | Bắt buộc |
|----------------|:--------:|
| `id`, `at`, `actorId`, `actorRole` | ✓ |
| `entityType`, `entityId` | ✓ |
| `action` (Create/Update/Status/Delete) | ✓ |
| `beforeJson`, `afterJson` (diff ok) | ✓ |
| `requestId` / correlation | ✓ |
| `ip` / userAgent | khuyến nghị |

**UI:** màn “Lịch sử” drawer trên chứng từ quan trọng (import DATA, chốt kỳ GOV, cấu hình SYS-05).

**Giữ liệu:** ≥ **36 tháng** online (MVP); archive policy ghi ở Phase 2.

---

## 3. Phân quyền & SoD

| Rule | |
|------|--|
| RBAC theo ma trận SYS-04 | Enforced API + UI |
| SoD (maker-checker "tạo ≠ duyệt cùng bước") | **Không áp dụng** — domain MVP không có luồng duyệt nhiều bước kiểu EXP (đã cắt, xem `11-domain-model.md` §6). Ràng buộc thật là RBAC theo vai trò (dòng dưới), không phải người tạo khác người duyệt |
| Khóa kỳ | Chỉ KTT certify; QTV reopen + lý do bắt buộc |
| Formula authoring | QTV/CFO — không KT thường sửa `#CT` production |

---

## 4. Hiệu năng (mục tiêu MVP)

| Kịch bản | Mục tiêu |
|----------|----------|
| List AR/AP open items 1 kỳ ≤ 5k dòng (paged 50) | p95 < 1,5s |
| Aging AR 10k HĐ snapshot | job EOD < 10 phút |
| Dashboard HOME | p95 < 2s (có cache KPI) |
| Evaluate 1 formula | p95 < 500ms |
| 13-week forecast run | < 3s |

Volume giả định MVP: 1 org, ≤ 50 user, ≤ 100k dòng AR/AP invoice + bank txn / năm (không có journal
lines trong domain MVP — xem `11-domain-model.md` §6).

---

## 5. Availability & backup

| Hạng mục | MVP |
|----------|-----|
| RPO | ≤ 24h |
| RTO | ≤ 8h (giờ hành chính) |
| Backup | Daily DB + config |
| Health | `/health` BE, ping HĐĐT không block login |

---

## 6. Quan sát & lỗi

- Correlation id trên mọi API  
- Log không chứa token / full STK (mask)  
- Metric: job fail, covenant warning count, số kỳ có cảnh báo lệch số dư NH (soft warning, xem §7)  

---

## 7. Tuân thủ & lưu vết dữ liệu

- Không xóa cứng dữ liệu import đã gắn vào kỳ đã `Certified` — chỉ **Reopen** kỳ (QTV, kèm lý do
  bắt buộc, xem §3) rồi nạp lại/điều chỉnh qua DATA-02/06 (thay `Posted`/JE: domain MVP không có
  bút toán để "điều chỉnh/đảo", xem `11-domain-model.md` §6)
- Export Excel/PDF có watermark org + kỳ *(khuyến nghị)*
- HĐĐT: **không áp dụng** — HĐĐT ops đã cắt khỏi MVP (`10-product-scope-boundary.md` §3.3); nếu
  Scope mở lại tường minh, bổ sung lại mục lưu mã tra cứu/UUID nhà cung cấp khi đó

---

## 8. Checklist BA → Dev

- [ ] AuditLog entity trong domain  
- [ ] Mã lỗi VN §12  
- [ ] Mask STK trên role NV  
- [ ] Reopen period bắt buộc `reason`  
- [ ] Test RBAC role restriction (certify=KTT, reopen=QTV, formula authoring=QTV/CFO) trong catalog test — không phải SoD maker-checker, xem §3  

---

## Liên kết

- Domain: [11-domain-model.md](./11-domain-model.md)  
- API errors: [12-api-and-events.md](./12-api-and-events.md)  
- Pháp lý: [../catalog/phap-ly-vn.md](../catalog/phap-ly-vn.md)

## §5 14-integrations

# 14 — Integration Map (MVP)

> Bản đồ tích hợp hệ thống ngoài. Stub được chấp nhận ở prototype; **hợp đồng adapter** cần có trước go-live.

> ⚠ Sơ đồ §1 và adapter HĐĐT/GL ở §2 dưới đây là bản v1.0, còn coi `ACC`/`EXP` là subsystem
> nội bộ nhận tích hợp trực tiếp — hai module này **đã cắt khỏi đặc tả UI**
> ([`10-product-scope-boundary.md`](./10-product-scope-boundary.md) §3.3/§9). Sơ đồ **đúng hiện
> hành** nằm ở §7.2 bên dưới (`PMKT/NH/Market → DATA import → GOV certify → HOME/CFO/Board`) —
> DATA là cổng vào duy nhất, không phải ACC. §1–§3 giữ làm lịch sử thiết kế ban đầu.

---

## 1. Sơ đồ

```mermaid
flowchart LR
  subgraph CORE[Financial App]
    EXP
    APAR
    CF
    ACC
    CFO
    FORM
  end
  BANK[Ngân hàng / Open Banking]
  EINV[HĐĐT: MISA VNPT Viettel]
  ERP[Phần mềm KT sẵn có - tùy chọn]
  MAIL[Email / Zalo ZNS / SMS]
  MKT[Nguồn Rf ERP FX - thủ công hoặc feed]
  BANK <--> CF
  BANK <--> ACC
  EINV <--> EXP
  ERP -->|import BCTC/GL| ACC
  ERP -->|AR AP open| APAR
  MAIL <-- APAR
  MKT --> CFO
  FORM --> CFO
```

---

## 2. Adapter catalog

| Adapter | Chiều | MVP | Payload chính | Failure mode |
|---------|-------|-----|---------------|--------------|
| `BankStatementFeed` | In | Stub file CSV/MT940 mock → Phase 1 API | BankTxn | Cho phép import tay |
| `BankPaymentOrder` | Out | Stub | UNC / bulk pay | Queue + manual |
| `EInvoiceLookup` | In | Stub ping + OCR fixture | MST, số HĐ, tiền, VAT | Nhập tay |
| `EInvoiceAttach` | In | File upload | PDF/XML | Bắt buộc khi loại TT HĐ |
| `GlExport` | Out | Optional | Journal CSV | — |
| `BctcImport` | In | **Chế độ B** MVP | B01/B02/B03 JSON/Excel | Validate schema |
| `ArApOpenImport` | In | Optional go-live | Open items | Migration |
| `NotifyEmail` | Out | MVP | Reminder template | Log fail |
| `NotifyZaloSMS` | Out | Phase 1.1 | ZNS/SMS | Fallback email |
| `MarketDataFeed` | In | Manual SET-MKT | Rf, ERP, FX | Cảnh báo stale > 30 ngày |

**Căn cứ:** TT47 (NH), TT78 (HĐĐT) — xem pháp lý catalog.

---

## 3. Chế độ triển khai A vs B

| | **B — Analytics-first (mặc định ★)** | A — Ops-lite kèm theo |
|--|--------------------------------------|------------------------|
| Định vị | Decision Analytics — user CFO/GD | Khi thiếu hệ thống nguồn |
| Journal / BCTC | **Import** định kỳ | Có thể nhập mỏng trong app |
| Bank | Import sao kê / feed | + rec nếu bắt buộc |
| AR/AP | Import open items | + nhập nhẹ |
| EXP/ACC UX | Tắt hoặc ẩn | Bật thin ops |
| Khi nào chọn | **Mặc định theo scope v1.2** | Khách không có phần mềm KT |

Scope: [10-product-scope-boundary.md](./10-product-scope-boundary.md) · Định vị: [17-dinh-vi-decision-analytics.md](./17-dinh-vi-decision-analytics.md).

> Sản phẩm **không** đặt mục tiêu thay thế workstation kế toán viên.

---

## 4. Migration go-live (tối thiểu)

| Bước | Dữ liệu |
|------|---------|
| 1 | Org, CoA, opening balances |
| 2 | Open AR/AP + hạn TT |
| 3 | Bank accounts + số dư |
| 4 | Budget năm hiện tại |
| 5 | WACC params + covenants |
| 6 | User/roles |
| 7 | Dry-run aging & DSO vs Excel SME |

Checklist UAT: [16-data-lineage-and-uat.md](./16-data-lineage-and-uat.md).

---

## 5. SLA tích hợp (MVP)

| Adapter | Timeout | Retry |
|---------|---------|-------|
| EInvoice ping | 5s | 2 |
| Bank feed pull | 60s | 3 exponential |
| Notify | 10s | 3 |

Circuit breaker: không chặn login nếu HĐĐT down.

---

## 6. DoD Integration BA

- [ ] Mỗi adapter có owner + môi trường mock  
- [ ] File mẫu CSV/JSON nằm trong `docs/ba-prototype/mock/` *(khi có)*  
- [ ] Failure mode demo được trên prototype (toast VN)  

---

## 7. Hệ thống lớn — khai thác cho Decision (G11)

> Sau G5 (CERT dải kỳ), bottleneck không còn “chốt được nhiều kỳ” mà là **nạp số tin cậy từ hệ thống SoR**.  
> Nguyên tắc: **consume** — không thay workstation KT / NH / ERP FI.

### 7.1 Bản đồ ưu tiên

| # | Hệ thống lớn | Adapter đề xuất | Feed vào màn | MVP stub | Go-live |
|---|--------------|-----------------|--------------|----------|---------|
| 1 | **PMKT / ERP FI VN** (MISA, Fast, Bravo, SAP B1, Oracle NetSuite…) | `BctcBatchFeed` · `ArApOpenImport` | DATA-02/04/06 → GOV wizard → CFO | File JSON/Excel theo IMPORT-SCHEMAS | **P0** — API/batch theo vendor |
| 2 | **Ngân hàng / Open Banking** | `BankBalanceSnapshot` · `BankStatementFeed` | DATA-03 · CF-01/02 · HOME tiền | CSV/MT940 | **P0–P1** |
| 3 | **Market & peer** (SBV, HĐ trái phiếu, FiinPro, CafeF…) | `MarketDataFeed` | SET-CFO-01 (Rf/ERP/β) · WACC | Manual + stale | P1 |
| 4 | **Hợp nhất / multi-entity** (holding pack) | `EntityPackImport` | DATA-06 spine · GOV CERT theo `entityId` | Multi-folder mock | P1–P2 |
| 5 | **BI / DMS board** | `BoardPackExport` (PDF/PBI dataset + CERT id) | After GOV | PDF biên bản | P1 |
| 6 | **CRM / tín dụng nội bộ** | `CovenantTermsFeed` | CFO-02 headroom | Excel hạn mức | P2 |
| 7 | **DW / lake lịch sử** | `HistorySpineSync` | DATA-06 | — | P2 |
| 8 | CQT / biểu thuế | `StatutoryRateFeed` | SET-SYS thuế model | Bảng tay | P2 |
| — | HĐĐT / EXP OCR / GL entry | — | Signal only | — | **Out SoI** |

### 7.2 Luồng chuẩn (Decision)

```mermaid
flowchart LR
  PMKT[PMKT / ERP] -->|BCTC+AR/AP| DATA[DATA import]
  BANK[NH / OB] -->|Số dư+sao kê| DATA
  MKT[Market] -->|Rf ERP FX| SETCFO[SET-CFO]
  DATA --> GOV[GOV-01 CERT / G5]
  SETCFO --> GOV
  GOV --> HOME[HOME / CFO / Board export]
```

### 7.3 Quyết định BA tiếp (cần user chọn)

| Phương án | Scope | Khi nào chọn |
|-----------|-------|--------------|
| **A — PMKT batch trước** | Spec adapter MISA/Fast file+API map field B01/B02/B03 | Khách đã có PMKT ổn |
| **B — NH snapshot trước** | Spec Open Banking / file số dư ngày | Pain = CF-02 / covenant tiền |
| **C — Market feed trước** | Spec Rf/ERP nguồn VN + stale | Pain = WACC / valuation |
| **D — Multi-entity spine** | Spec `entityId` + CERT theo DN con | Khách tập đoàn |

**Khuyến nghị mặc định:** **A rồi B** (số + tiền) → G5 wizard mới “đáng tiền” trên dữ liệu thật; C/D sau stub SET-CFO / DATA-06.

### 7.4 Spec chi tiết — Phương án A: `BctcBatchFeed` (PMKT)

> **Đã chốt BA go-live #1.** Consume-only · map vào schema Decision §2 IMPORT-SCHEMAS · không write-back sổ.

#### Hợp đồng adapter

| Hạng mục | Giá trị |
|----------|---------|
| **AdapterId** | `BctcBatchFeed` |
| **Chiều** | In only |
| **Targets** | DATA-02 (1 kỳ) · DATA-06 (bulk) · sẵn sàng GOV-01 / G5 |
| **MVP stub** | File Excel/JSON đã map sẵn `samples/bctc_*.json` |
| **Go-live** | Vendor connector hoặc SFTP + transform job |
| **Idempotency** | `(orgTaxId, periodId, sourceSystem, contentHash)` |
| **Failure** | Kỳ lỗi không chặn kỳ khác (bulk); toast VN + log job |

#### Vendor / nguồn (VN)

| `sourceSystem` | Format điển hình | Ghi chú |
|----------------|------------------|---------|
| `MISA` | Excel B01/B02/B03 hoặc API SME | Ưu tiên SME phổ biến |
| `FAST` | Excel báo cáo tài chính | Map mã chỉ tiêu |
| `BRAVO` | Excel / CSV GL summary | Cần dictionary CoA→field |
| `SAP_B1` | DI API / oData financial | Phase 1.1 nếu khách enterprise |
| `EXCEL_MANUAL` | Template Decision | Fallback mọi khách |

#### Job API (nội bộ)

| Method | Resource | Body / kết quả |
|--------|----------|----------------|
| POST | `/integrations/bctc-batch/jobs` | `{ sourceSystem, mode: SINGLE\|BULK, fileRef \| periods[] }` → `jobId` |
| GET | `/integrations/bctc-batch/jobs/{jobId}` | status, `periodResults[]` |
| POST | `/integrations/bctc-batch/preview-map` | raw file → preview Decision fields + unmapped |

`periodResults[]`: `{ periodId, status: OK\|FAILED\|GAP, missingCodes[], contentHash }`.

#### Map field tối thiểu (Decision pack)

Canonical codes = IMPORT-SCHEMAS §2.1. Vendor label → canonical:

| Canonical | Gợi ý nhãn PMKT / BCTC VN |
|-----------|---------------------------|
| `DT` | Doanh thu thuần / 01 B02 |
| `LNST` | LNST / lợi nhuận sau thuế TNDN |
| `EBIT` | LN trước lãi vay & thuế (hoặc tính từ B02) |
| `TS` | Tổng tài sản |
| `VCSH` | Vốn chủ sở hữu |
| `NO` | Nợ phải trả |
| `TS_NHANH` / `NO_NHANH` | Tài sản / Nợ ngắn hạn |
| `AR` / `AP` | Phải thu KH / Phải trả NCC (nếu có trên B01) |
| `TIEN` | Tiền và tương đương tiền |
| `WC` | TS_NHANH − NO_NHANH (derive nếu thiếu) |
| `B03_OCF` | LCTT từ HĐKD (nếu có B03) |

Dictionary vendor lưu SET-DATA (tab Map) — không hardcode 1 vendor trong core.

#### Validate (trước Publish nháp)

| Rule | Nội dung |
|------|----------|
| V-PMKT-01 | Meta: `orgTaxId`, `periodId`, `currency=VND`, `cheDoKeToan` |
| V-PMKT-02 | Pack Dupont/Z: đủ code bắt buộc V-BCTC-02 |
| V-PMKT-03 | `TS ≈ VCSH + NO` (tolerance cấu hình, mặc định 0,5%) |
| V-PMKT-04 | Bulk: gap kỳ giữa min–max đánh dấu GAP (không interpolate) |
| V-PMKT-05 | Không tạo CERT — chỉ nháp; CERT = GOV-01 / G5 |

#### UAT adapter

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-INT-BCTC-01 | File MISA map đủ | Job SINGLE | period OK → DATA-01 Đủ pack |
| UAT-INT-BCTC-02 | Thiếu `EBIT` | Job | FAILED kỳ; missingCodes chứa EBIT |
| UAT-INT-BCTC-03 | Bulk 8Q, 1 kỳ thiếu AR | Job BULK | 7 OK · 1 FAILED; GOV wizard bỏ kỳ fail |
| UAT-INT-BCTC-04 | Cùng hash import lại | Job | Idempotent — không nhân bản version |
| UAT-INT-BCTC-05 | Write-back thử | — | **Từ chối** — adapter In only |

#### DoD BA (A)

- [x] Contract API + map + validate trong product/14 §7.4  
- [x] Liên kết schema [`IMPORT-SCHEMAS`](../mock/IMPORT-SCHEMAS.md) §2.4  
- [ ] Dictionary MISA mẫu trong `mock/` (sprint engineering sau Scope)  
- [ ] Chọn vendor pilot với khách (MISA mặc định giả định)

### 7.5 Cấm khi khai thác hệ thống lớn

- Xây lại CoA editor / journal / bank rec 2 cột như sản phẩm chính  
- Đụng sâu HĐĐT quy trình KT  
- Đồng bộ 2 chiều ghi sổ về PMKT (write-back) ở MVP — chỉ đọc  

Scope: [10](./10-product-scope-boundary.md) · Định vị: [17](./17-dinh-vi-decision-analytics.md).

## §6 15-r2r-bctc-and-phase2-modules

# 15 — R2R / BCTC · Module Phase 1.1 & Phase 2

> Làm rõ độ sâu **Record-to-Report** và các module thế giới sẽ bổ sung sau MVP.

> **Rà lại 21/07/2026:** Bảng R2R ở §1 và mapping "SET-ACC" ở §2 trước đây mô tả nguyên trạng
> `ACC`/`EXP`/journal thủ công như đang trong MVP — đã cắt khỏi đặc tả UI
> ([`10-product-scope-boundary.md`](./10-product-scope-boundary.md) §3.3/§9). Đã sửa lại theo thực
> tế hiện hành: BCTC vào qua **DATA-02/06 import** (không qua Journal entry); "Source documents" =
> file/API import DATA, không phải EXP/JE tay. §5 "Phase 2 modules" (INV/FA/PUR/SAL/FX/CON/TAX/TRD)
> không đổi — vẫn là backlog hợp lệ, không bị ảnh hưởng.

---

## 1. R2R nhẹ trong MVP

| Bước R2R chuẩn | MVP | Ghi chú |
|----------------|-----|---------|
| Source documents | Import BCTC/NH/AR-AP (DATA-02/03/04, bulk nhiều kỳ DATA-06) | Không EXP/JE tay — xem `10-product-scope-boundary.md` §3.3 |
| Journal entry | **Out** — không có GL/JE trong domain MVP | `11-domain-model.md` §6 "Out-of-domain" |
| Subledgers | AR/AP/Cash (từ import) | Không Inventory/FA |
| Trial balance | **N/A** — không cần dựng lại từ JE; B01 (CDKT) nhập trực tiếp qua DATA-02/06 | |
| Adjustments | Nạp lại qua DATA-02/06 sau khi GOV Reopen kỳ (lý do bắt buộc) | Không bank-rec workstation — chỉ cảnh báo mềm lệch số dư NH (xem `99-review-erp-world-models.md` §3.1) |
| Close / lock | SYS-05 (định nghĩa lịch kỳ) + GOV certify/reopen (chốt số phân tích theo kỳ) | 2 khái niệm khác nhau, không trùng — xem `12-api-and-events.md` §2.1/§2.4 |
| Statutory reports | B03 có UI; B01/B02 xem hoặc import | §2 |
| Management reports | CFO pack | |

---

## 2. BCTC Việt Nam — mức hỗ trợ

| Mẫu | Tên | MVP | Phase 1.1 |
|-----|-----|-----|-----------|
| B01 | CDKT (BS) | Import **hoặc** báo cáo rút gọn từ TB | Đầy đủ hơn theo TT đang chọn |
| B02 | KQHĐKD (P&L) | Import **hoặc** rút gọn | Đầy đủ hơn |
| B03 | LCTT | MAIN-CF-03 | Nâng gián tiếp đầy đủ |
| Thuyết minh | — | Out | Template tối thiểu |

**Quy tắc:** Header BCTC luôn in `TenDoanhNghiep`, `MaSoThue`, `CheDoKeToan`, kỳ.

Map dòng B01/B02 theo TT: cấu hình chọn TT áp dụng ngay trong **DATA-02 import wizard** (không qua
bảng mapping TB×CoA kiểu `SET-ACC` — màn đó đã cắt cùng ACC). Nếu nguồn của khách hàng là trial
balance thô thay vì BCTC chuẩn, việc mapping TB→B01/B02 do SME làm ở bước chuẩn hoá file trước khi
import; không phải một màn hệ thống trong MVP.

---

## 3. Phase 1.1 — Lịch vay & chi định kỳ (Treasury realism)

### 3.1 LoanContract + LoanScheduleLine

| Field | Mô tả |
|-------|-------|
| `loanId`, NH, gốc, ngày giải ngân | |
| `Kd`, phương thức (gốc đều / gốc cuối) | |
| Lịch: `dueDate`, `principal`, `interest`, `status` | |

**Feed CF-02:** dòng `Chi chắc` = gốc+lãi đến hạn tuần.  
**Feed CFO:** `Kd` → WACC; số dư vay → Debt/EBITDA.

**Màn gợi ý:** không bắt buộc màn mới — tab trong SET-SYS-03 / SET-CFO hoặc subview CF-02 “Nợ vay”.

### 3.2 RecurringPayment (payroll stub)

| Field | Mô tả |
|-------|-------|
| Tên (Lương kỳ 1, Thuê VP…) | |
| Số tiền ước / ngày trong tháng | |
| Active | |

Feed CF-02 `Chi ước` hoặc `Chi chắc` tùy cấu hình.

---

## 4. SET-MKT-01 & SET-IND-01 (chính thức hóa đề xuất)

| Màn | Mục tiêu | Fields chính |
|-----|----------|--------------|
| SET-MKT-01 | Lịch sử Rf, ERP, FX; stale warning | series `mkt.*` |
| SET-IND-01 | Benchmark ngành theo năm | `DSO_Nganh`, … |

Gắn UI: SYS menu hoặc CFO settings group.  
Chi tiết field: [../catalog/params-market-industry-bank.md](../catalog/params-market-industry-bank.md).

---

## 5. Phase 2 modules (backlog có chủ)

| Module ID | Tên VN | Process thế giới | Entity mới (ví dụ) | Priority gợi ý |
|-----------|--------|------------------|--------------------|----------------|
| INV | Tồn kho & giá vốn | WC / CCC full | `StockMove`, DIO | Cao nếu DN sản xuất/TM |
| FA | TSCĐ & KH | R2R | `FixedAsset`, `DepRun` | Cao nếu CapEx lớn |
| PUR | Mua hàng PO/GR | P2P full | `PO`, `GR`, 3-way | Cao anti-fraud |
| SAL | Bán hàng & DT | O2C full | `SO`, `SalesInvoice` | Cao nếu chưa có CRM/ERP |
| FX | Đa tiền tệ | Treasury | reval JE | TBĐ |
| CON | Hợp nhất | Group | elim | TBĐ |
| TAX | Tờ khai thuế | Compliance | VAT return | Cao trước go-live “thế kế toán” |
| TRD | Deal treasury | Treasury full | FX forward, deposit | Thấp SME |

Mỗi module Phase 2 khi mở: bootstrap screen-agent + cập nhật scope boundary.

---

## 6. CCC khi chưa có Inventory

Trên UI MVP:

```
CCC = DSO + DIO − DPO
DIO: N/A (chưa phân hệ tồn kho) — hiển thị cảnh báo xám
```

Không giả tạo DIO = 0 im lặng.

---

## 7. DoD

- [ ] Chọn A/B + mức B01/B02 trong hợp đồng triển khai  
- [ ] Phase 1.1 loan/payroll có mock trong CF-02 prototype  
- [ ] Backlog Phase 2 có ID module thống nhất

## §7 16-data-lineage-and-uat

# 16 — Data Lineage & UAT Matrix (Decision Analytics MVP)

> Đã loại case EXP/ACC. Bổ sung P0: import schema, certify, explain, CF version.

---

## 1. Data lineage (chart → nguồn)

| UI | Bước 1 | Bước 2 | Nguồn |
|----|--------|--------|-------|
| HOME tiền khả dụng | CF-01 | bank sample / feed | `cash.balance` |
| HOME AR quá hạn | APAR-01 | AR import lines | aging |
| HOME AP 7 ngày | APAR-02 | AP import | |
| HOME covenant | SET-CFO-02 | measures | headroom |
| HOME / bất kỳ KPI | **UI-EXPLAIN** | `#CT` + inputs | CERT id |
| CF-02 tuần âm | breakdown | AR/AP/loan version | scenario **locked** |
| CF-03 | B03 import | DATA | `#4/#10` |
| Dupont ROE | 3 nhân tố | BCTC fields | `#30` + CERT |
| Z | Xi | BCTC | `#256` |
| NPV | CF dự án | WACC CERT/hash | `#62/#88` |
| DSO/DPO | `#17/#19` | AR/AP + DT | |

---

## 2. Formula lineage

```
Import samples → publish nháp (DATA)
        → Chốt số kỳ (GOV-01) → KpiSnapshot + certificationId
        → FormulaEngine #n
        → Chart + UI-EXPLAIN
```

---

## 3. UAT matrix (active)

| ID | Actor | Given | When | Then |
|----|-------|-------|------|------|
| UAT-SYS-01 | QTV | Locale VN | Hiển thị tiền | `###.### ₫` |
| UAT-DATA-01 | KTT | File `bctc_q2_2026.json` | Import + publish nháp | Đủ field Dupont/Z |
| UAT-DATA-02 | KTT | Thiếu `EBIT` | Publish | Bị chặn V-BCTC-02 |
| UAT-DATA-03 | KTT | AR sample | Import | Σ open = aging total |
| UAT-GOV-01 | KTT | Nháp OK | **Chốt số kỳ** | CERT id; HOME badge Đã chốt |
| UAT-GOV-02 | KTT | Đã chốt | Import BCTC mới | KPI chốt **không** đổi |
| UAT-GOV-03 | KTT | Đã chốt | Mở lại + lý do | Về Nháp |
| UAT-GOV-05 | KTT | 8Q: 6 Đủ + 1 Warn + 1 Thiếu | Wizard G5 + AcceptStale | 7 CERT; 1 skip |
| UAT-GOV-06 | KTT | Bulk 1 kỳ fail mid | Chạy job | Partial OK; report lỗi |
| UAT-GOV-07 | KTT | Deep-link bulkFrom/To | Mở GOV-01 | Tab wizard bước 1 |
| UAT-EXPLAIN-01 | CFO | ROE | Mở ? | Hiện `#30` + 3 nhân tố + nguồn file |
| UAT-EXPLAIN-02 | GD | Current | Mở ? | `#11` + TS_NHANH/NO_NHANH |
| UAT-CF-VER-01 | CFO | Chạy Base | Lưu phiên bản | version+1 |
| UAT-CF-VER-02 | CFO | Version nháp | Khóa | LockStatus=Đã khóa |
| UAT-CF-VER-03 | HOME | Có version khóa thiếu hụt | Load alert | Dùng bản khóa |
| UAT-CF-01 | CFO | bank_cash.json | CF-01 | Tổng = 154,23 tỷ |
| UAT-CF-02 | CFO | 3 scenario | Đổi tab | Closing đổi |
| UAT-AR-01 | CFO | ar sample | Aging | Σ bucket = tổng |
| UAT-CFO-01 | CFO | BCTC CERT | Dupont | ROE ≈ tích 3 nhân tố |
| UAT-CFO-02 | CFO | Đổi Rf | WACC | Đổi; sau chốt cần CERT mới |
| UAT-CFO-03 | CFO | NPV>0 IRR>WACC | Tính | Nên đầu tư |
| UAT-CFO-04 | CFO | Headroom <90% | | HOME warning |
| UAT-FORM-01 | CFO | #17 | Evaluate | OUT ngày |
| UAT-HOME-01 | GD | Alert stale/CERT | Click | Đúng màn |
| UAT-HOME-05 | CFO | CF khóa + breach | Mở HOME | CTA thiếu hụt · alert #1 CF |
| UAT-HOME-06 | CFO | CF breach nháp | Mở HOME | Không alert CF |
| UAT-INT-BCTC-01 | KTT | File MISA đủ | Job BctcBatch | Pack Đủ DATA |

**Đã loại:** UAT-EXP-*, UAT-ACC-*, SOD duyệt chi, khóa sổ JE.

---

## 4. Regression `#CT`

| #CT | UAT |
|-----|-----|
| #17 #19 | AR/AP + EXPLAIN |
| #30 #236 | CFO + CERT |
| #62 #88 | NPV/WACC |
| #4 #10 #11 | CF / HOME |

---

## 5. DoD UAT

- [ ] 100% ID §3 Pass staging  
- [ ] SME KTT ký biên bản chốt số mẫu  
- [ ] Không reopen EXP/ACC trong scope
