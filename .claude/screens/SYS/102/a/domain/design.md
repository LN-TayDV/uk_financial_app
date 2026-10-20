# SYS-102 — Domain Design

> **Bounded Context**: SYS — System Configuration (shared platform: DAT · FRM · GOV · SYS)
> **Sub-domain**: Model Tax Parameters (C2)
> **Parent screen**: SYS-101 (entry point của nhóm SYS) — màn con, mở bằng route riêng (R-NAV-02)
> **Screen mapping**: SYS-101 → SYS-102 (cross-link từ status strip)

> **Bằng chứng**: `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C2), §4, §5, §7 ·
> `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §2, §4.2, §5, §6.

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                             |
|---------------------|---------------------------------------------------------------------------------------------------|
| **Bounded Context** | SYS — System Configuration (shared platform)                                                        |
| **Sub-domain**      | Model Tax Parameters (C2) — tham số đầu vào mô hình, **không phải** nghĩa vụ thuế                  |
| **Subdomain Type**  | Supporting                                                                                        |
| **Business Logic Pattern** | Transaction Script (form save) + Computed (hệ số 1−T)                                      |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                                |
| **Screen mapping**  | SYS-101 → SYS-102 (child)                                                                          |
| **Downstream consumer** | CFN-101 (WACC — dùng CIT của năm hiện hành làm `(1−T)`)                                    |
| **Damodaran BC**    | BC-1 (Data Sources) — tham số WACC                                                                 |

> ⚠ **Tách bạch với TAX**: TAX-001/002 khai báo **nghĩa vụ thuế** (actor kế toán, vòng đời kỳ kê khai).
> SYS-102 khai báo **tham số mô hình** (actor KTT/CFO, đầu vào cho CFN-101). Hai capability khác nhau.

---

## 2. Domain Events

| Event                    | Description                                                       |
|--------------------------|-------------------------------------------------------------------|
| `ModelTaxParamsLoaded`   | Thang CIT theo năm được nạp từ contract `/sys/tax`                |
| `ModelTaxParamsSaved`    | Thang CIT được ghi lại                                            |
| `TaxLadderGapDetected`   | Phát hiện lỗ hổng năm trong thang → chặn lưu (BR-SYS102-05)      |
| `WaccRecalculationRequested` | Yêu cầu CFN-101 tính lại WACC sau khi đổi CIT (BR-SYS102-03)  |

---

## 3. Core Domain Concepts

| Concept                | Description                                                     | Damodaran BC |
|------------------------|-----------------------------------------------------------------|-------------|
| **ModelTaxParams**     | Tập tham số thuế đầu vào cho bài toán WACC                       | BC-1        |
| **CitLadder**          | Thang thuế suất TNDN theo năm (liên tục, không lỗ hổng)          | BC-1        |
| **VatReference**       | Tham chiếu GTGT — **không** tham gia công thức WACC              | —           |
| **PolicyBaseline**     | Mức CIT mặc định do desk khai báo (20%)                          | BC-1        |
| **AfterTaxFactor**     | Hệ số `(1−T)` tính từ CIT của năm hiện hành                      | BC-1        |

---

## 4. Value Objects

> ⚠ **DTO bắt buộc theo contract thật** — `uk.core/fixtures/api_registry/sys-tax-params.json`.
> Domain cũ chỉ có `taxRate: number` → **sai**. Contract có **ladder theo năm**.

### CitLadderEntryVO

```typescript
interface CitLadderEntryVO {
  year: number;            // năm tài chính — BR-SYS102-05 (liên tục)
  citPct: number;          // BR-SYS102-01 — 0..50
  sourceClass: string;     // 'A' = luật, 'D' = desk — giữ nguyên khi lưu
  current?: boolean;       // năm hiện hành → nguồn của (1−T)
}
```

### VatReferenceVO

```typescript
interface VatReferenceVO {
  method: string;          // 'deduction' | …
  filingPeriod: string;    // 'Q' | 'M' | …
  note: string;            // "Reference only — not in WACC formula"
}
```

### ModelTaxParamsVO

```typescript
interface ModelTaxParamsVO {
  policyBaseline: {sourceClass: string; source: string; defaultCitPct: number};
  citLadder: CitLadderEntryVO[];
  vatReference: VatReferenceVO;
}
```

### AfterTaxFactorVO (computed)

```typescript
/** 1 − citPct/100 của năm hiện hành — công thức WACC (Damodaran BC-12). */
type AfterTaxFactor = number;   // ví dụ citPct = 20 → 0.80
```

---

## 5. Entity & Aggregate Root

### ModelTaxParams (Aggregate Root)

> Single-tenant; không có `companyId` trong context.

```typescript
class ModelTaxParams {
  paramsId: string;                       // 'default'

  policyBaseline: {sourceClass: string; source: string; defaultCitPct: number};

  /** Thang CIT theo năm — phải liên tục (BR-SYS102-05). */
  citLadder: CitLadderEntryVO[];

  /** Tham chiếu GTGT — read-only trong UI, không ảnh hưởng WACC (BR-SYS102-04). */
  vatReference: VatReferenceVO;

  updatedAt: string;
  updatedBy: string;

  // Methods
  setRate(year: number, citPct: number): void;      // raise TaxLadderGapDetected nếu lỗ hổng
  addYear(year: number): void;                       // dùng policyBaseline.defaultCitPct
  removeYear(year: number): void;
  currentRate(): number;                             // CIT của năm current
  afterTaxFactor(): AfterTaxFactor;                  // 1 − currentRate()/100
}
```

---

## 6. Business Rules & Invariants

| ID             | Rule                                                                              | Severity | Nguồn |
|----------------|-------------------------------------------------------------------------------------|----------|-------|
| BR-SYS102-01   | CIT ∈ [0, 50] %                                                                     | CRITICAL | design §6 |
| BR-SYS102-02   | CIT mặc định 20 % khi chưa lưu (`policyBaseline.defaultCitPct`)                       | WARNING  | fixture `policyBaseline.defaultCitPct: 20` |
| BR-SYS102-03   | Đổi CIT → CFN-101 tính lại WACC                                                     | WARNING  | `cfn-wacc-params.json` — **DERIVED** (chưa có endpoint/event thật) |
| BR-SYS102-04   | Tham số VAT chỉ là **tham chiếu**, không ảnh hưởng công thức WACC                  | WARNING  | fixture `vatReference.note` |
| BR-SYS102-05   | **Thang CIT phải liên tục theo năm** (không lỗ hổng)                                | CRITICAL | fixture `ERR_CIT_LADDER_GAP` |

---

## 7. Domain State

**Screen State Machine (SYS-102):**

| State       | Description                                             |
|-------------|---------------------------------------------------------|
| `INITIAL`   | Màn vừa mở, chưa nạp                                    |
| `LOADING`   | `GET /sys/tax` đang chạy                               |
| `LOADED`    | Ladder hiển thị, chưa có thay đổi                       |
| `DIRTY`     | Người dùng sửa ô CIT / thêm năm / xoá năm              |
| `SAVING`    | `PUT /sys/tax` đang chạy                                |
| `SAVED`     | Lưu thành công → toast → `LOADED`                       |
| `ERROR`     | Lỗi nạp/lưu hoặc validation (gap ladder)               |

---

## 8. Domain Service

```typescript
class ModelTaxParamsService {
  /** UC-SYS102-001: Nạp tham số thuế mô hình */
  getModelTaxParams(): ModelTaxParams;

  /** UC-SYS102-002: Lưu tham số (validate BR-SYS102-01/05 trước) */
  saveModelTaxParams(params: ModelTaxParams): ModelTaxParams;

  /** UC-SYS102-003: Tính hệ số (1−T) của năm hiện hành */
  getAfterTaxFactor(params: ModelTaxParams): AfterTaxFactor;
}
```

> `PUT /api/v1/sys/tax` là **fixture passthrough** → FE validate trước khi PUT (GAP-01).

---

## 9. Data Lineage

```
uk.core/fixtures/api_registry/sys-tax-params.json
  └─ data.citLadder[] ──GET /api/v1/sys/tax──▶ CitLadderEntryVO[] → ladder grid
      └─ entry.current = true → afterTaxFactor = 1 − citPct/100 → preview (1−T)
          └─ CFN-101 (WACC) — dùng làm Tc

uk.core/fixtures/api_registry/sys-tax-params.json
  └─ data.vatReference ──▶ VatReferenceVO → section tham chiếu (read-only)
      └─ KHÔNG đi vào công thức WACC (BR-SYS102-04)
```

---

## §6.1 Screen Item Traceability

> **Screen**: SYS-102 — Tham số thuế mô hình
> **Screen Type**: S3 Settings | **Density**: D2 | **Anchor**: taxLadder
> **Screen Role**: settings | **Pattern**: R-fin-L-10 Param/Settings + ladder grid + preview `(1−T)`
> **Zones**: Z-CMD · Z-WORK (ladder + VAT) · Z-ACTION · Z-AUX (preview, cảnh báo gap)

| #  | Screen Item ID       | Type      | Domain Meaning                        | DTO Field / Source          | ALGO | Use Case | State  | Interaction                  | BC |
|----|----------------------|-----------|---------------------------------------|------------------------------|------|----------|--------|------------------------------|----|
| 1  | screenTitle          | DISPLAY   | Tiêu đề màn                           | —                            | —    | —        | —      | —                            | —  |
| 2  | screenSubtitle       | DISPLAY   | Mô tả phạm vi (→ WACC)                | —                            | —    | —        | —      | —                            | —  |
| 3  | saveBtn              | COMMAND   | Lưu thang CIT                         | `citLadder[]`               | ALGO-SYS102-002 | UC-SYS102-002 | DIRTY | Click → PUT `/sys/tax`   | BC-1 |
| 4  | cancelBtn            | COMMAND   | Bỏ thay đổi chưa lưu                  | `original`                   | —    | —        | DIRTY  | Click → khôi phục             | —   |
| 5  | ladderRowYear        | INPUT     | Năm của 1 bậc thang                   | `citLadder[i].year`          | ALGO-SYS102-002 | UC-SYS102-002 | LOADED | Nhập → DIRTY              | BC-1 |
| 6  | ladderRowCitPct      | INPUT     | Thuế suất TNDN (%)                    | `citLadder[i].citPct`        | ALGO-SYS102-002 | UC-SYS102-002 | LOADED | Nhập → DIRTY              | BC-1 |
| 7  | ladderRowCurrent     | DISPLAY   | Nhãn "năm hiện hành"                  | `citLadder[i].current`       | —    | —        | LOADED | —                            | —   |
| 8  | addYearBtn           | COMMAND   | Thêm năm kế tiếp vào thang            | `policyBaseline.defaultCitPct`| ALGO-SYS102-002 | UC-SYS102-002 | LOADED | Click → DIRTY              | BC-1 |
| 9  | removeYearBtn        | COMMAND   | Xoá 1 bậc khỏi thang                  | `citLadder[i]`               | ALGO-SYS102-002 | UC-SYS102-002 | LOADED | Click → DIRTY              | BC-1 |
| 10 | vatReferenceSection  | DISPLAY   | Tham chiếu GTGT (read-only)            | `vatReference`               | —    | —        | LOADED | —                            | —   |
| 11 | afterTaxFactorPreview| DISPLAY   | Hệ số (1−T) của năm hiện hành         | `citLadder[current].citPct`  | ALGO-SYS102-003 | UC-SYS102-003 | LOADED | live theo ô đang sửa   | BC-1 |
| 12 | ladderGapError       | FEEDBACK  | Cảnh báo lỗ hổng năm (BR-SYS102-05)    | `citLadder[]`                | ALGO-SYS102-002 | UC-SYS102-002 | DIRTY  | Chặn lưu                 | —   |
| 13 | loadingState         | FEEDBACK  | Skeleton khi nạp                      | —                            | ALGO-SYS102-001 | UC-SYS102-001 | LOADING | —                          | —   |
| 14 | savedToast           | FEEDBACK  | Xác nhận lưu thành công                | —                            | ALGO-SYS102-002 | UC-SYS102-002 | SAVED  | —                            | —   |
| 15 | errorBanner          | FEEDBACK  | Lỗi nạp/lưu + nút thử lại              | —                            | ALGO-SYS102-001 | UC-SYS102-001 | ERROR  | Click → retry              | —   |

**Total: 15 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept   | Source Contract                  | DTO                   | Screen Item(s)     |
|------------------|----------------------------------|-----------------------|--------------------|
| ModelTaxParams   | `sys-tax-params.json`            | `ModelTaxParamsVO`   | #3–#9             |
| CitLadder        | `sys-tax-params.json`            | `CitLadderEntryVO[]` | #5–#9, #11–#12    |
| VatReference     | `sys-tax-params.json`            | `VatReferenceVO`     | #10               |
| AfterTaxFactor   | `citLadder[current].citPct`      | `AfterTaxFactor`     | #11               |

---

## §6.3 I18N Key Coverage

> Key đầy đủ: `.claude/screens/SYS/102/a/i18n/{vi,en}.json` — khớp 1–1 với
> `src/views/sys/102/a/sys102.vm.ts`.

| Key group                                   | Screen Item(s) | Status |
|---------------------------------------------|----------------|--------|
| `SYS102_TITLE` / `SYS102_SUBTITLE`          | #1, #2         | OK     |
| `SYS102_SAVE` / `SYS102_CANCEL`             | #3, #4         | OK     |
| `SYS102_SECTION_LADDER`, `SYS102_COL_*`     | #5–#7          | OK     |
| `SYS102_ADD_YEAR` / `SYS102_REMOVE_YEAR`    | #8, #9         | OK     |
| `SYS102_SECTION_VAT`, `SYS102_VAT_*`        | #10            | OK     |
| `SYS102_PREVIEW_*`                          | #11            | OK     |
| `SYS102_ERROR_RANGE` / `SYS102_ERROR_GAP`   | #12            | OK     |
| `SYS102_LOADING` / `SYS102_SAVED` / `SYS102_RETRY` | #13–#15 | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC định nghĩa **nội tuyến** trong `domain/design.md`. Thư mục `domain/service/` và
> `domain/usecase/` đã **xoá** (chứa artifact của domain thế hệ cũ: audit log, export audit log).

| ALGO-ID           | Service Method         | Input                | Output              | Nguồn contract |
|-------------------|------------------------|----------------------|---------------------|----------------|
| ALGO-SYS102-001   | `getModelTaxParams`    | —                    | `ModelTaxParams`    | `GET /api/v1/sys/tax` |
| ALGO-SYS102-002   | `saveModelTaxParams`   | `ModelTaxParams`     | `ModelTaxParams`    | `PUT /api/v1/sys/tax` |
| ALGO-SYS102-003   | `getAfterTaxFactor`    | `ModelTaxParams`     | `AfterTaxFactor`    | derived (`citLadder[current].citPct`) |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 4 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 5 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 4 interfaces/types in §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `ModelTaxParams` in §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 5 rules with severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 7 states in §7 |
| 8 | §8 Domain Service TypeScript signatures | PASS | §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 15 items in §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | SYS — TAX-001 xử lý TNCN |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | Không áp dụng cho SYS |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
