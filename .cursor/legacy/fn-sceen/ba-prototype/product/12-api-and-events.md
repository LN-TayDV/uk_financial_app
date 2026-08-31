# 12 — API Contracts & Domain Events (MVP outline)

> Outline hợp đồng dịch vụ cho biên MVP. Chi tiết path/DTO cuối cùng theo [`uk-monorepo-api-conventions`](../../../agents/framework/stack/uk-monorepo/uk-monorepo-api-conventions.md) khi vào Screen Agent.  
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
