# CONTEXT_MAP — APA-101 (Partner Credit Limit & Payment Terms)

> Cập nhật: 2026-11-04 (rule 2026-11-04: spec content evidence-gated — xem `CLAUDE.md` §2).
> Map ngữ cảnh cho màn **APA-101** (APAR) — nối domain artifact (`screens/APA/101/`) với
> prototype (Vue) và backend endpoint (Python).
> Chỉ mô tả *liên kết đã verify trên disk* — không suy thêm. Chi tiết nghiệp vụ:
> `screens/APA/101/a/domain/design.md` §1.

## Màn & phân hệ

| Thuộc tính | Giá trị (từ `SPEC.md` §header) |
|-----------|-------------------------------|
| Loại | Setting (S3 — Operational) |
| Phân hệ | APAR |
| Menu | Công nợ → Cài đặt → Hạn mức & kỳ hạn |
| Persona | KTT · CFO · QTV |
| Priority MVP | P1 · Độ chín B |
| Domain source | `screens/APA/101/docs/credit-limit-management-research.md` (2026-09-27) |
| VAS trace | VAS §B-5 → TT 133/2016 (receivable/payable accounting) |

## Context Map (từ `domain/design.md` §1)

```
APAR
├── APA-001  AR Aging            — consumes: Partner.creditLimit, Partner.warningPct → utilization
├── APA-002  DPO Analysis        — consumes: Partner.earlyDiscountRate, Partner.paymentDays
├── APA-003  AR Receipt Recording— consumes: Partner.id, Partner.name → customer selector
└── APA-101  Credit Limit & Payment Terms (THIS) — partner-level config
```

APA-101 là **config screen** (S4/S3) — write-side tạo/sửa `Partner` + ngưỡng;
APA-001/002/003 là consumers đọc Partner fields để chạy analytics.

## Domain Events (APA-101 phát ra → consumer)

| Event | Trigger | Consumer |
|-------|---------|----------|
| `PartnerCreated` | POST /partners OK | APA-001, APA-002, APA-003 |
| `PartnerUpdated` | PUT /partners OK | APA-001, APA-002, APA-003 |
| `PartnerDeleted` | DELETE /partners OK | APA-001, APA-002, APA-003 |
| `CreditLimitChanged` | PUT creditLimit đổi giá trị | APA-001 (recompute warning threshold) |
| `APARSettingsUpdated` | config cập nhật (aging buckets, stale thresholds) | APA-001, APA-002 (reload) |

## Artifacts trên disk (map)

### Domain / SPEC (spec content evidence-gated — rule 2026-11-04; tree layout + `REGISTRY.md` + `prototype/` READ-ONLY)

| File | Vai trò |
|------|---------|
| `screens/APA/101/a/SPEC.md` | Spec màn (14 sections chuẩn) |
| `screens/APA/101/a/domain/design.md` | BC, context map, domain events (§1) |
| `screens/APA/101/a/domain/service/ALGO-001_get-working-capital-metrics.md` | Working-capital metrics |
| `screens/APA/101/a/domain/service/ALGO-002_get-working-capital-analysis.md` | Working-capital analysis |
| `screens/APA/101/a/domain/usecase/UC-APA-007.md` | Use case |
| `screens/APA/101/a/entity/design.md` | Entity (Partner, PaymentTerms, …) |
| `screens/APA/101/a/i18n/` | Bundle i18n |
| `screens/APA/101/a/apa-101.html` | HTML mock |
| `screens/APA/101/docs/credit-limit-management-research.md` | Domain research (nguồn) |

### Prototype (Vue — `.claude/screens/prototype/`)

`src/views/apa/101/a/`: `apa101.vm.ts` (ViewModel) · `index.vue` · `apa101.style.css` ·
`apa101.test.ts` (vitest)

- ViewModel: 3 tabs `CREDIT_LIMITS` / `AGING_STANDARD` / `WARNING_THRESHOLDS`.
- `partnerForm` fields: `name, partnerCode, partnerType, creditLimit, paymentDays, earlyDiscountRate, warningPct`.
- State: `INITIAL → LOADING → LOADED → EMPTY → ERROR → FORM_OPEN → FORM_SUBMITTING → FORM_ERROR`.

### Backend (Python — `uk.fn/fn.ctx`, READ-ONLY đến P10)

`ffr/ws/apar/apar_web_service.py` — ninja Router `tags=["apar"]`:

| Endpoint | Handler | Ghi chú |
|----------|---------|---------|
| `GET /aging` | `getInsight().aparAging(None)` | Live insight (không fixture) |
| `GET /credit-limits/baselines` | fixture | Baseline credit limits |
| `PUT /credit-limits/{limit_id}` | fixture merge | Update baseline |

> ⚠️ `programs.json` (registry tĩnh) **không tồn tại**; runtime registry = Python
> `uk.core/application/web/navigation/programs/programs_manager.py` (fallback `_STATIC_TREE`).

## Quy tắc truy vết (map → code)

- Mọi screen item phải trace về `SPEC.md` §5 (field list) + `domain/design.md` — không UI mồ côi.
- Đổi domain/event → sửa `screens/APA/101/a/domain/*` (evidence-gated từ 2026-11-04: kèm
  `evidence_id`/`#ID` + change record + phê duyệt user trước khi ghi).
- Đổi prototype (vm/ts/vue/css) → `screens/prototype/src/views/apa/101/a/` (đã P9-DONE).
- Đổi endpoint → `ffr/ws/apar/apar_web_service.py` (chỉ mở sau P10 "OK PROMOTE TO PRODUCTION").
- i18n: mọi KPI/label/action phải có key `APA101_*` (prefix APA-101).
