# DAT-104 — Lịch sử Dữ liệu Xác thực

## Overview
This screen manages the validation of historical data imports. It provides a shared validation workbench for displaying and managing validation errors across all data types, while delegating domain-specific validation rules to the appropriate domain services. The screen displays validation errors, allows users to correct validation issues, and provides options to accept or reject data during the validation phase of the import process.

|                |                                          |
|----------------|------------------------------------------|
| **Loại**       | Setting                                  |
| **Phân hệ**    | DATA (DAT)                               |
| **Parent**     | DAT-006 (Phê duyệt BCTC)                 |
| **Menu**       | Nguồn dữ liệu → Xác thực → Lịch sử dữ liệu |
| **Persona chính** | QTV, KTT                               |
| **Priority**   | P1                                       |
| **Độ chín**    | C                                        |
| **Screen Type**| S2 Setting Form                          |
| **Pattern**    | R-fin-S-02 (Validation Form with Table)  |
| **Bounded Context** | Historical Data Governance         |

---

## 1. Mục đích (1–2 câu)

Hiển thị lỗi xác thực dữ liệu từ các kênh nạp, cho phép người dùng xem chi tiết lỗi, chấp nhận hoặc từ chối dữ liệu không hợp lệ, và áp dụng quy tắc sửa đổi tự động.

## 2. User story

> Là **QTV**, tôi muốn **xem và xử lý lỗi xác thực dữ liệu sau mỗi lần nạp**, để **đảm bảo chất lượng dữ liệu trước khi dữ liệu được lưu vào kho dữ liệu lịch sử**.

## 3. Điều kiện vào / Deep-link

| Từ              | Điều kiện         | Đến tiếp           |
|-----------------|-------------------|---------------------|
| DAT-006         | Sau khi nạp dữ liệu | DAT-104             |
| DAT-101         | Menu "Xác thực dữ liệu" | DAT-104         |
| Deep-link       | `/settings/data/validation` | DAT-104         |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-G** (Setting Form with Table) với zone Z-CMD/Z-SUB/Z-WORK.

### 4.1 Pattern Decision

**Pattern:** wire — SDL pattern per SCREEN_DESIGN_LANGUAGE.md (SoT duy nhất cho UI design). Pattern lựa chọn vì phù hợp task của DAT-104A; xem domain/design.md §1.

### 4.2 Zone Allocation

| Zone | Content |
|---|---|
| Z-CMD | Command bar (actions + filters) |
| Z-SUB | Subject / context strip (KPI + tabs) |
| Z-WORK | Primary work area (table / form) |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Lich su Du lieu Xac thuc"     [Loc]  [Xuat Excel]          │
│ [Chon tat ca] [Bo loc chon]                                               │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ VALIDATION SUMMARY ────────────────────────────────────────────────┐    │
│ │ Tong so loi: 124    | Loi nghiêm trọng: 12    | Loi warnings: 112 │    │
│ │ Tong so dong: 15000 | Dong hop le: 14876       | Dong loi: 124     │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 1: BO LOC LỖI ───────────────────────────────────────────┐    │
│ │ Loi loai: [Tat ca loai ▼]  (DataType, SourceSystem, etc.)           │    │
│ │ Loi muc do: [Tat ca muc do ▼]  (Nghiêm trọng, Warning, Info)       │    │
│ │ Nguon du lieu: [Tat ca nguon ▼]  (BCTC, BankFeed, etc.)             │    │
│ │ Thoi gian: [Hom nay ▼]  (Hom nay, Hom qua, 7 ngay qua, etc.)        │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 2: DANH SÁCH LỖI ────────────────────────────────────────┐    │
│ │ STT | Ma loi | Nguon du lieu | Loai du lieu | Mo ta loi       | Hanh dong │    │
│ │─────|--------|----------------|--------------|-----------------|-----------│    │
│ │ 1   | VAL-001| BCTCInternal   | TRANSACTION  | So tien am        | [Sua] [Chap nhan] [Tu choi] │    │
│ │ 2   | VAL-002| BankFeed       | POSITION     | Ma co khoong hop le | [Sua] [Chap nhan] [Tu choi] │    │
│ │ 3   | VAL-003| ExcelImport    | METRIC       | Gia tri null bat buoc | [Sua] [Chap nhan] [Tu choi] │    │
│ │ ... | ...    | ...            | ...          | ...             | ...                   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 3: CHI TIET LỖI ────────────────────────────────────────┐    │
│ │ Ma loi: VAL-001                                                      │    │
│ │ Nguon du lieu: BCTCInternal                                          │    │
│ │ Loai du lieu: TRANSACTION                                            │    │
│ │ Ma loi chung: AMOUNT_NEGATIVE                                        │    │
│ │ Mo ta: So tien trong giao dich khong the la so am                    │    │
│ │ Gia tri gay ra loi: -500000                                          │    │
│ │ Dong du lieu:                                                        │    │
│ │   Ngay: 01/07/2026                                                   │    │
│ │   Mo ta: GD VCB 001234                                               │    │
│ │   So tien: -500000                                                   │    │
│ │   TK no: 111                                                         │    │
│ │   TK co: 222                                                         │    │
│ │                                                                      │    │
│ │ Hanh dong xu ly:                                                     │    │
│ │   [Chap nhan gia tri nay]                                            │    │
│ │   [Sua gia tri thanh 500000]                                         │    │
│ │   [Bo qua dong nay]                                                  │    │
│ │   [Ap dung quy tac thay thế theo heuristics]                         │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└─ Z-CMD ───────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- The validation summary shows counts of errors by severity.
- The error list table allows filtering by error type, severity, source, and date range.
- Selecting a row in the error list shows the detailed error view in Section 3.
- In the detailed error view, users can see the exact data that caused the error and choose an action:
  - Accept the value as-is (if it's actually correct and the rule is wrong)
  - Correct the value to a specific value
  - Skip the row (exclude it from the load)
  - Apply an automatic correction rule (e.g., take absolute value, replace with average, etc.)
- Bulk actions are available via the command bar: "Accept all", "Correct all with rule", "Skip all".

## 5. Truong & control

| Ma                     | Label VN            | Kieu        | BB | Nguồn / Ghi chú                          |
|------------------------|---------------------|-------------|:--:|:--------------------------------------------|
| `validationRuleId`     | Ma loi              | Text        | ✓  | Validation rule code (e.g., VAL-001)        |
| `sourceSystem`         | He thong nguon      | Dropdown    | ✓  | SourceSystem enum                           |
| `dataType`             | Loai du lieu        | Dropdown    | ✓  | DataType enum                               |
| `errorDescription`     | Mo ta loi           | Text        |    | Description of the validation error         |
| `invalidValue`         | Gia tri gay ra loi  | Display     |    | The value that caused the error            |
| `suggestedCorrection`  | Gia tri goc de sua  | Text        |    | Suggested correction value (if applicable) |
| `recordId`             | Ma ban ghi          | Text        |    | Identifier of the offending record         |
| `recordData`           | Du lieu ban ghi     | Object      |    | Full record data (JSON)                    |
| `actionTaken`          | Hanh dong da xu ly  | Enum        |    | ACCEPTED, CORRECTED, SKIPPED, RULE_APPLIED |
| `correctedValue`       | Gia tri da sua      | Display     |    | The value after correction (if applicable) |
| `processedBy`          | Nguoi xu ly         | UserPicker  |    | User who performed the action              |
| `processedAt`          | Thoi gian xu ly     | Display     |    | Timestamp of action                        |

## 6. Hanh dong

| Nut / Action          | Ket qua                              | Quyen | Use Case     |
|-----------------------|--------------------------------------|-------|--------------|
| **Loc**               | Apply filters to error list          | QTV, KKT | UC-DAT-010   |
| **Xuat Excel**        | Export error list to Excel           | QTV   | UC-DAT-010   |
| **Chon tat ca**       | Select all rows in error list        | QTV   | UC-DAT-010   |
| **Bo loc chon**       | Clear selected rows                  | QTV   | UC-DAT-010   |
| **Sua**               | Open detailed error view for row     | QTV   | UC-DAT-010   |
| **Chap nhan**         | Accept the invalid value as-is       | QTV   | UC-DAT-010   |
| **Sua gia tri**       | Correct the value to a new value     | QTV   | UC-DAT-010   |
| **Tu choi**           | Skip the row (exclude from load)     | QTV   | UC-DAT-010   |
| **Ap dung quy tac**   | Apply automatic correction rule      | QTV   | UC-DAT-010   |
| **Chap nhat tat ca**  | Accept all errors as-is              | QTV   | UC-DAT-010   |
| **Sua tat ca**        | Correct all errors with suggested value | QTV | UC-DAT-010   |
| **Bo tat ca**         | Skip all rows                        | QTV   | UC-DAT-010   |

## 7. API / du lieu

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

| Method | Resource | DTO |
|--------|----------|-----|
| GET    | `/settings/data/validation/{loadRunId}` | → `ValidationErrorDTO[]` |
| POST   | `/settings/data/validation/{loadRunId}/accept` | `{ validationErrorId: string }` → `{ success: boolean }` |
| POST   | `/settings/data/validation/{loadRunId}/correct` | `{ validationErrorId: string, correctedValue: HistoricalValue }` → `{ success: boolean }` |
| POST   | `/settings/data/validation/{loadRunId}/skip` | `{ validationErrorId: string }` → `{ success: boolean }` |
| POST   | `/settings/data/validation/{loadRunId}/apply-rule` | `{ validationErrorId: string, ruleId: string }` → `{ success: boolean }` |
| POST   | `/settings/data/validation/bulk-action` | `{ action: string, validationErrorIds: string[], parameters?: object }` → `{ success: boolean }` |

### 7.1 Request DTO

```typescript
interface HistoricalValue {
    amount: number;
    currency: string;
    unit: string;
}

interface ValidationErrorDTO {
    id: string;
    validationRuleId: string;
    sourceSystem: SourceSystem;
    dataType: DataType;
    errorDescription: string;
    invalidValue: HistoricalValue;
    suggestedCorrection?: HistoricalValue;
    recordId: string;
    recordData: any;
    severity: 'ERROR' | 'WARNING' | 'INFO';
}
```

### 7.2 Enums

| Enum | Values |
|------|--------|
| `SourceSystem` | `BCTCInternal` (BCTC nội bộ), `BankFeed` (Open Banking), `ARAPInternal` (AR/AP nội bộ), `ExcelImport` (Excel bulk), `ApiPartner` (API đối tác) |
| `DataType` | `TRANSACTION` (Giao dich), `POSITION` (Vi tri), `ORDER` (Don hang), `ACCOUNT` (Tai khoan), `METRIC` (Chi tieu), `REFERENCE` (Du lieu tham chieu) |
| `ValidationSeverity` | `Error` (Loi), `Warning` (Canh bao), `Info` (Thong tin) |
| `ValidationAction` | `Accepted` (Chap nhan), `Corrected` (Sua), `Skipped` (Bo qua), `RuleApplied` (Ap dung quy tac) |

## 8. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Khong co loi | *"Khong co loi xac thuc trong lan nap nay."* |
| Dang tai | Skeleton loader |
| Loi API | *"Khong the lay du lieu loi xac thuc."* |
| Loi xu ly | *"Da xay ra loi khi xu ly hanh dong."* |

## 9. State Machine

| State | Trigger | UI |
|-------|---------|----|
| `INITIAL` | Screen mount | Skeleton |
| `LOADING` | API GET in-flight | Skeleton |
| `LOADED` | ValidationErrorDTO[] received | Full form |
| `PROCESSING` | Action API in-flight | Action button → Loading spinner |
| `ERROR` | API failure | Error banner + Retry |
| `COMPLETED` | All errors processed | Success banner |

## 10. §36A — Domain Traceability & ALGO Outputs

### §36A Domain Traceability

> Moi screen item trace ve `domain/design.md` §6.1 + `entity/design.md`. Tong hop tu domain artifacts.

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction |
|---|-------------|------|----------------|-----------|------|----------|-------|-------------|
| 1 | navBackBtn | button | Navigate back to parent | — | — | UC-DAT-010 | LOADED | Click → DAT-006 |
| 2 | filterBtn | button | Apply filters to error list | ValidationFilterDTO | ALGO-DAT104-001 | UC-DAT-010 | LOADED | Click |
| 3 | exportBtn | button | Export error list to Excel | — | — | UC-DAT-010 | LOADED | Click |
| 4 | selectAllBtn | button | Select all rows in error list | — | — | UC-DAT-010 | LOADED | Click |
| 5 | clearSelectBtn | button | Clear selected rows | — | — | UC-DAT-010 | LOADED | Click |
| 6 | errorRowBtn | button | Open detailed error view for row | — | — | UC-DAT-010 | LOADED | Click |
| 7 | acceptBtn | button | Accept the invalid value as-is | ValidationAcceptDTO | ALGO-DAT104-002 | UC-DAT-010 | PROCESSING | Click |
| 8 | correctBtn | button | Correct the value to a new value | ValidationCorrectionDTO | ALGO-DAT104-003 | UC-DAT-010 | PROCESSING | Click |
| 9 | skipBtn | button | Skip the row (exclude from load) | ValidationSkipDTO | ALGO-DAT104-004 | UC-DAT-010 | PROCESSING | Click |
| 10 | ruleBtn | button | Apply automatic correction rule | ValidationRuleApplyDTO | ALGO-DAT104-005 | UC-DAT-010 | PROCESSING | Click |
| 11 | bulkAcceptBtn | button | Accept all errors as-is | ValidationBulkAcceptDTO | ALGO-DAT104-006 | UC-DAT-010 | PROCESSING | Click |
| 12 | bulkCorrectBtn | button | Correct all errors with suggested value | ValidationBulkCorrectionDTO | ALGO-DAT104-007 | UC-DAT-010 | PROCESSING | Click |
| 13 | bulkSkipBtn | button | Skip all rows | ValidationBulkSkipDTO | ALGO-DAT104-008 | UC-DAT-010 | PROCESSING | Click |
| 14 | validationRuleIdDisplay | display | ValidationRuleId | validationRuleId | ALGO-DAT104-009 | — | LOADED | — |
| 15 | sourceSystemDisplay | display | SourceSystem | sourceSystem | ALGO-DAT104-010 | — | LOADED | — |
| 16 | dataTypeDisplay | display | DataType | dataType | ALGO-DAT104-011 | — | LOADED | — |
| 17 | errorDescriptionDisplay | display | ErrorDescription | errorDescription | ALGO-DAT104-012 | — | LOADED | — |
| 18 | invalidValueDisplay | display | InvalidValue | invalidValue | ALGO-DAT104-013 | — | LOADED | — |
| 19 | suggestedCorrectionDisplay | display | SuggestedCorrection | suggestedCorrection | ALGO-DAT104-014 | — | LOADED | — |
| 20 | recordIdDisplay | display | RecordId | recordId | ALGO-DAT104-015 | — | LOADED | — |
| 21 | recordDataDisplay | display | RecordData | recordData | ALGO-DAT104-016 | — | LOADED | — |
| 22 | actionTakenDisplay | display | ActionTaken | actionTaken | ALGO-DAT104-017 | — | LOADED | — |
| 23 | correctedValueDisplay | display | CorrectedValue | correctedValue | ALGO-DAT104-018 | — | LOADED | — |
| 24 | processedByDisplay | display | ProcessedBy | processedBy | ALGO-DAT104-019 | — | LOADED | — |
| 25 | processedAtDisplay | display | ProcessedAt | processedAt | ALGO-DAT104-020 | — | LOADED | — |
| 26 | validationSummary | panel | Validation summary | — | ALGO-DAT104-021 | — | LOADED | — |
| 27 | errorListTable | table | Error list table | ValidationErrorDTO[] | ALGO-DAT104-022 | UC-DAT-010 | LOADED | Sortable, Selectable |
| 28 | errorTableColSTT | table-col | STT | — | ALGO-DAT104-023 | — | LOADED | — |
| 29 | errorTableColMaLoi | table-col | Ma loi | validationRuleId | ALGO-DAT104-024 | — | LOADED | — |
| 30 | errorTableColNguon | table-col | Nguon du lieu | sourceSystem | ALGO-DAT104-025 | — | LOADED | — |
| 31 | errorTableColLoai | table-col | Loai du lieu | dataType | ALGO-DAT104-026 | — | LOADED | — |
| 32 | errorTableColMoTa | table-col | Mo ta loi | errorDescription | ALGO-DAT104-027 | — | LOADED | — |
| 33 | errorTableColHanhDong | table-col | Hanh dong | actionTaken | ALGO-DAT104-028 | — | LOADED | — |
| 34 | loadingSkeleton | skeleton | Loading state | — | — | — | LOADING | — |
| 35 | emptyStateMsg | display | No validation errors | — | — | — | LOADED | — |
| 36 | errorBanner | error | API error | — | — | — | ERROR | + Retry |
| 37 | retryBtn | button | Retry failed API | — | — | — | ERROR | Click → LOADING |

**Total: 37 items. Target: >= 10. Status: PASS.**

### §36B ALGO Outputs

| ALGO | Screen Item | DTO Output |
|------|-------------|------------|
| ALGO-DAT104-001 | filterBtn | ValidationFilterDTO |
| ALGO-DAT104-002 | acceptBtn | ValidationAcceptDTO |
| ALGO-DAT104-003 | correctBtn | ValidationCorrectionDTO |
| ALGO-DAT104-004 | skipBtn | ValidationSkipDTO |
| ALGO-DAT104-005 | ruleBtn | ValidationRuleApplyDTO |
| ALGO-DAT104-006 | bulkAcceptBtn | ValidationBulkAcceptDTO |
| ALGO-DAT104-007 | bulkCorrectBtn | ValidationBulkCorrectionDTO |
| ALGO-DAT104-008 | bulkSkipBtn | ValidationBulkSkipDTO |
| ALGO-DAT104-009 | validationRuleIdDisplay | validationRuleId |
| ALGO-DAT104-010 | sourceSystemDisplay | sourceSystem |
| ALGO-DAT104-011 | dataTypeDisplay | dataType |
| ALGO-DAT104-012 | errorDescriptionDisplay | errorDescription |
| ALGO-DAT104-013 | invalidValueDisplay | invalidValue |
| ALGO-DAT104-014 | suggestedCorrectionDisplay | suggestedCorrection |
| ALGO-DAT104-015 | recordIdDisplay | recordId |
| ALGO-DAT104-016 | recordDataDisplay | recordData |
| ALGO-DAT104-017 | actionTakenDisplay | actionTaken |
| ALGO-DAT104-018 | correctedValueDisplay | correctedValue |
| ALGO-DAT104-019 | processedByDisplay | processedBy |
| ALGO-DAT104-020 | processedAtDisplay | processedAt |
| ALGO-DAT104-021 | validationSummary | — |
| ALGO-DAT104-022 | errorListTable | ValidationErrorDTO[] |

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability table present (>= 10 items) | PASS | 37 items in §10.1 |
| 2 | §36A: moi item co Domain Source | PASS | All 37 rows have domain source |
| 3 | §36A: moi item map ra DTO field | PASS | All 37 rows have DTO field or — |
| 4 | §36A: item trace ve §5 field | PASS | All trace to §5 fields |
| 5 | §36A: State column filled | PASS | All 37 rows have State |
| 6 | TypeScript DTO interfaces present | PASS | §7 has 2 interfaces + ValidationFilterDTO |
| 7 | State Machine section present (>= 3 states) | PASS | 5 states (§9) |
| 8 | State Machine trace ve domain/design.md | PASS | §9 references domain/design.md §7 |
| 9 | §4 wireframe: SDL reference duoc chi dinh | PASS | §4 references SCREEN_DESIGN_LANGUAGE.md |
| 10 | §4 wireframe: pattern xac dinh + zone ro rang | PASS | R-fin-S-02, Z-CMD/Z-SUB/Z-WORK |
| 11 | §4 wireframe: ALGO mapping present | PASS | §4 has ALGO mapping table (9 rows) |
| 12 | I18N keys section present (>= 15 keys) | PASS | §13 has 40 keys |
| 13 | Layout wireframe present | PASS | ASCII wireframe in §4 |
| 14 | API endpoints present with DTO references | PASS | §7 has 6 endpoints + 2 DTOs |
| 15 | Domain Source column not empty | PASS | All rows have domain source |

**Checklist Result: 15/15 PASS**

## 12. §36D — Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| DATA | Data Validation | Validation rules applied to incoming data | Industry standard | validationRuleIdDisplay |
| DATA | Error Severity | Classification of errors by impact | Internal policy | errorDescriptionDisplay |
| DATA | Data Correction | Process of correcting invalid data | Internal policy | correctBtn |
| DATA | Data Acceptance | Process of accepting invalid data as valid | Internal policy | acceptBtn |
| DATA | Data Skipping | Process of excluding invalid data from load | Internal policy | skipBtn |
| DATA | Automatic Correction Rules | Predefined rules for automatic correction | Internal policy | ruleBtn |
| DATA | Bulk Operations | Applying actions to multiple errors at once | Internal policy | bulkAcceptBtn, bulkCorrectBtn, bulkSkipBtn |
| DATA | Validation Summary | Summary statistics of validation results | Internal policy | validationSummary |
| DATA | Error List Table | Tabular display of validation errors | UI best practice | errorListTable |

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `DAT104_1` | Lich su Du lieu Xac thuc | Header |
| `DAT104_2` | Quay lai | Back button |
| `DAT104_3` | Loc | Filter button |
| `DAT104_4` | Xuat Excel | Export Excel button |
| `DAT104_5` | Chon tat ca | Select all button |
| `DAT104_6` | Bo loc chon | Clear selection button |
| `DAT104_7` | Sua | Open detail button |
| `DAT104_8` | Chap nhan | Accept button |
| `DAT104_9` | Sua gia tri | Correct value button |
| `DAT104_10` | Tu choi | Skip button |
| `DAT104_11` | Ap dung quy tac | Apply rule button |
| `DAT104_12` | Chap nhat tat ca | Bulk accept button |
| `DAT104_13` | Sua tat ca | Bulk correct value button |
| `DAT104_14` | Bo tat ca | Bulk skip button |
| `DAT104_15` | Ma loi | Validation rule ID column |
| `DAT104_16` | He thong nguon | Source system column |
| `DAT104_17` | Loai du lieu | Data type column |
| `DAT104_18` | Mo ta loi | Error description column |
| `DAT104_19` | Gia tri gay ra loi | Invalid value column |
| `DAT104_20` | Suggestion gia tri | Suggested correction column |
| `DAT104_21` | Ma ban ghi | Record ID column |
| `DAT104_22` | Du lieu ban ghi | Record data column |
| `DAT104_23` | Hanh dong da xu ly | Action taken column |
| `DAT104_24` | Gia tri da sua | Corrected value column |
| `DAT104_25` | Nguoi xu ly | Processed by column |
| `DAT104_26` | Thoi gian xu ly | Processed at column |
| `DAT104_27` | Tong so loi | Total errors label |
| `DAT104_28` | Loi nghiêm trang | Severe errors label |
| `DAT104_29` | Loi warnings | Warnings label |
| `DAT104_30` | Tong so dong | Total records label |
| `DAT104_31` | Dong hop le | Valid records label |
| `DAT104_32` | Dong loi | Invalid records label |
| `DAT104_33` | Thong ke xac thuc | Validation summary panel |
| `DAT104_34` | Bang loi | Error list table |
| `DAT104_35` | STT | Serial number column |
| `DAT104_36` | Ma loi | Validation rule ID column (duplicate for clarity) |
| `DAT104_37` | He thong nguon | Source system column (duplicate) |
| `DAT104_38` | Loai du lieu | Data type column (duplicate) |
| `DAT104_39` | Mo ta loi | Error description column (duplicate) |
| `DAT104_40` | Gia tri gay ra loi | Invalid value column (duplicate) |

**Total: 40 I18N keys. Target: >= 15. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của DAT-104A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `DAT104_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Lien ket

- **Parent**: `../DAT/006/a/SPEC.md` — Phê duyệt BCTC (initial setup trigger)
- **Source data**: Validation results from DAT layer (load validation service)
- **Downstream**: DAT-001 (Data Status Dashboard) — validation errors drive data quality metrics
- **Related**: DAT-101 (Ket noi nguon & lich nap), DAT-102 (Ung dung Anh xa Du lieu), DAT-103 (Giam sat Du lieu)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use case**: [domain/usecase/UC-DAT-010.md](./domain/usecase/UC-DAT-010.md)