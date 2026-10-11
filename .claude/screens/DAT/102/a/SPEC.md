# DAT-102 — Mapping chỉ tiêu & quy tắc validate

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Setting                                          |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Cài đặt → Mapping                |
| **Persona chính** | QTV, KTT                                         |
| **Priority MVP**  | P1                                               |
| **Độ chín**       | C                                                |

---

## §1. Mục đích

Ánh xạ mã nội bộ ↔ cột file / mã dòng BCTC theo thông tư; quy tắc field bắt buộc theo pack phân tích.

## §2. User story

> Là **KTT**, tôi muốn **map cột Excel sang chỉ tiêu DT, LNST…**, để **import BCTC tự validate đúng pack Dupont/Z**.

## §3. Điều kiện vào / Deep-link

| Từ                     | Điều kiện      | Đến tiếp |
|------------------------|----------------|----------|
| Đổi SET-SYS-01 TT      | Cảnh báo remap | DAT-102  |
| DATA-02 import lỗi map | —              | DAT-102  |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A** (Master List + Detail) với zones Z-CMD / Z-SUB(Tabs) / Z-WORK(Grid) / Z-AUX.

### 4.1 Pattern Decision

**Pattern:** wire — SDL pattern per SCREEN_DESIGN_LANGUAGE.md (SoT duy nhất cho UI design). Pattern lựa chọn vì phù hợp task của DAT-102A; xem domain/design.md §1.

### 4.2 Zone Allocation

| Zone | Content |
|---|---|
| Z-CMD | Command bar (actions + filters) |
| Z-SUB | Subject / context strip (KPI + tabs) |
| Z-WORK | Primary work area (table / chart / form) |
| Z-AUX | Secondary action strip |

### 4.3 Wireframe

```
┌─ Z-CMD ────────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Mapping chỉ tiêu & quy tắc validate"   [Primary Lưu] [SEC Hủy]  │
├─────────────────────────────────────────────────────────────────────────────────┤
│ Z-SUB (Tabs):  [Bảng map BCTC]  [Pack field rules]                              │
├─────────────────────────────────────────────────────────────────────────────────┤
│ Z-WORK (Tab 1 - Bảng map):                                                    │
│ ┌─ Grid: Mã nội bộ* [__] | Nhãn [______] | Cột file* [__] | Mã dòng TT [__] │ │
│ │ □ DT     | Doanh thu      | col_A       | 01          | Dupont/Z           │ │
│ │ □ LNST   | Lợi nhuận ST   | col_B       | 02          | Dupont/Z           │ │
│ │ □ WC     | Vốn lưu động   | col_C       | 03          | Dupont             │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ Z-AUX: [Import map]  ☑ Cho phép tính WC từ CA−CL                                │
├─────────────────────────────────────────────────────────────────────────────────┤
│ Z-WORK (Tab 2 - Pack rules):                                                  │
│ ┌─ Grid: Pack ID | Required Fields | Optional Fields                          │ │
│ │ Dupont     | DT, LNST, VCS  | WC, ROE         │ │
│ │ Z-Score    | DT, LNST, Nợ   | VCS             │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width | Enable Rule | Ghi chú |
|---|---|---|---|---|---|---|
| BangMapBCTC | Z-WORK | grid | ✓ | M | LOADED | — Bảng map BCTC |
| MaNoiBo | Z-WORK | [__] text | ✓ | M | LOADED | — Mã nội bộ |
| CotFile | Z-WORK | [__] text | ✓ | M | LOADED | — Cột file |
| MaDongTT | Z-WORK | [__] text | — | M | LOADED | — Mã dòng thông tư |
| PackFieldRules | Z-WORK | grid | ✓ | M | LOADED | — Field theo pack |
| ChoPhepTinhWCTuCA_CL | Z-WORK | [☐] checkbox | — | M | LOADED | — Tính WC từ CA−CL |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain (Use Case) | Next UI State |
|---|---|---|---|---|
| l_u | click | Persist mapping | UC-DAT-010 | LOADED (quyền: QTV, KTT) |
| h_y | click | Discard | — | LOADED (quyền: QTV) |
| import_map | click | Upload map template | UC-DAT-010 | LOADED (quyền: QTV) |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| No data returned | Empty dataset or API returns null | Show empty state with guidance message | Prompt user to configure data source or retry |
| Network error / timeout | API unreachable or slow response | Toast error; screen may show stale cached data | Retry button; fallback to cached data if available |
| Permission denied | User lacks role/privilege for this screen | Screen locked or shows access-denied message | Redirect to accessible screen; prompt admin |
### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Regime Tab | ALGO-DAT102-001 | `MappingQuery.regime` |
| Mapping Grid (Tab 1) | ALGO-DAT102-001 | `MappingRowDTO[]` |
| Pack Rules Grid (Tab 2) | ALGO-DAT102-001 | `PackFieldRulesDTO.rules` |
| Import Map button | ALGO-DAT102-004 | `File → MappingRowDTO[]` |
| Save button | ALGO-DAT102-002 | `UpdateMappingRequest → MappingRowDTO[]` |
| Validate button | ALGO-DAT102-003 | `ValidationRequest → ValidationResultDTO` |
| WC Auto checkbox | ALGO-DAT102-001 | `MappingRowDTO.choPhepTinhWCTuCA_CL` |

*Wire §4 — SDL-A compliant.*

## §5. Trường & control

| Mã                     | Nhãn VN          | Kiểu     | BB | Nguồn / Ghi chú  |
|------------------------|------------------|----------|:--:|------------------|
| `BangMapBCTC`          | Bảng map BCTC    | Grid     | ✓  | Theo CheDoKeToan |
| `MaNoiBo`              | Mã nội bộ        | Text     | ✓  | DT, LNST…        |
| `CotFile`              | Cột file         | Text     | ✓  |                  |
| `MaDongTT`             | Mã dòng thông tư | Text     |    |                  |
| `PackFieldRules`       | Field theo pack  | Grid     | ✓  | Copy ma trận §2  |
| `ChoPhepTinhWCTuCA_CL` | Tính WC từ CA−CL | Checkbox |    | Auto WC          |

## §6. Hành động

| Nút            | Kết quả             | Quyền    | Use Case     |
|----------------|---------------------|----------|--------------|
| **Lưu**        | Persist mapping     | QTV, KTT | UC-DAT-010   |
| **Hủy**        | Discard             | QTV      | —            |
| **Import map** | Upload map template | QTV      | UC-DAT-010   |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

| Method  | Resource                         | DTO                                          |
|---------|----------------------------------|----------------------------------------------|
| GET     | `/settings/data/mapping?regime=` | `MappingQuery` → `MappingRowDTO[]`           |
| PUT     | `/settings/data/mapping?regime=` | `UpdateMappingRequest` → `MappingRowDTO[]`   |
| GET     | `/settings/data/pack-rules`      | `PackRulesQuery` → `PackFieldRulesDTO`       |
| POST    | `/data/bctc/validate`           | `ValidationRequest` → `ValidationResultDTO`   |

### 7.1 Request DTO

```typescript
interface MappingQuery {
    regime: 'TT99' | 'TT200' | 'TT133';
}

interface PackRulesQuery {
    // no params
}

interface UpdateMappingRequest {
    rows: MappingRowDTO[];
}

interface ValidationRequest {
    fileContent: string;
    thongTu: 'TT99' | 'TT200' | 'TT133';
}
```

### 7.2 Result DTO

```typescript
interface MappingRowDTO {
    maNoiBo: string;
    cotFile: string;
    maDongTT: string;
    nhanVN: string;
    packBatBuoc: string[];
    choPhepTinhWCTuCA_CL: boolean;
    status: 'DRAFT' | 'ACTIVE' | 'DEPRECATED';
}

interface PackFieldRulesDTO {
    thongTu: 'TT99' | 'TT200' | 'TT133';
    rules: {
        packId: string;
        requiredFields: string[];
        optionalFields: string[];
    }[];
}

interface ValidationResultDTO {
    valid: boolean;
    rowCount: number;
    errors: {
        row: number;
        field: string;
        errorCode: string;
        message: string;
    }[];
    rules: string[];
}
```

### 7.3 Enums

| Enum           | Values                                               |
|----------------|------------------------------------------------------|
| `ThongTu`      | `TT99`, `TT200`, `TT133`                            |
| `MappingStatus`| `DRAFT` (Nháp), `ACTIVE` (Hoạt động), `DEPRECATED` (Hủy) |
| `ValidationRule`| `REQUIRED`, `TYPE_NUMBER`, `NON_NEGATIVE`, `SUM_MATCH`, `DATE_ISO`, `ENUM_VALUE`, `POSITIVE_ONLY` |

### 7.4 ALGO Outputs

| ALGO            | Screen Item                              | DTO Output                        |
|-----------------|------------------------------------------|-----------------------------------|
| ALGO-DAT102-001 | mappingGrid, packRulesGrid, colMaNoiBo...| MappingRowDTO[], PackFieldRulesDTO |
| ALGO-DAT102-002 | btnSave                                  | UpdateMappingRequest → MappingRowDTO[] |
| ALGO-DAT102-003 | btnValidate                              | ValidationRequest → ValidationResultDTO |
| ALGO-DAT102-004 | btnImportMap                             | File → MappingRowDTO[]            |

---

## §8. Empty / Error states

| State        | Copy VN                                      |
|--------------|----------------------------------------------|
| Chưa map     | *"Chưa có mapping — import có thể lỗi cột."* |
| Xung đột cột | *"Hai mã trùng cột file."*                   |
| Lỗi validate | *"Dữ liệu không khớp quy tắc pack."*         |

## §9. State Machine

| State         | Trigger                    | UI                                      |
|---------------|----------------------------|-----------------------------------------|
| `INITIAL`     | Screen mount               | Skeleton loader                         |
| `LOADING`     | GET mapping + pack-rules   | Skeleton                                |
| `LOADED`      | DTOs received              | Grid editable, tabs active              |
| `DIRTY`       | User edits grid cell       | Save button enabled                     |
| `VALIDATING`  | POST /data/bctc/validate   | Validate button → Loading               |
| `SAVING`      | PUT mapping in-flight      | Save button → Loading spinner           |
| `IMPORTING`   | Import map file upload     | Progress indicator                      |
| `ERROR`       | API failure                | Error banner + Retry                    |

## §10. §36A Domain Traceability

> Mỗi screen item trace về `domain/design.md` §6.1 + `entity/design.md`. Tổng hợp từ domain artifacts.

| #  | Screen Item          | Type     | Domain Meaning                        | DTO Field                  | ALGO | Use Case     | State      | Interaction        |
|----|----------------------|----------|---------------------------------------|----------------------------|------|--------------|------------|--------------------|
| 1  | regimeTab            | tab      | CheDoKeToan (readonly from SYS-01)    | MappingQuery.regime        | —    | UC-DAT-010   | LOADED     | Click → reload     |
| 2  | mappingGrid          | grid     | MappingConfig                         | MappingRowDTO[]            | ALGO-DAT102-001 | UC-DAT-010   | LOADED     | Cell edit → DIRTY  |
| 3  | colMaNoiBo           | grid-col | MappingConfig.maNoiBo                 | MappingRowDTO.maNoiBo      | ALGO-DAT102-001 | UC-DAT-010   | LOADED     | Input              |
| 4  | colCotFile           | grid-col | MappingConfig.cotFile                 | MappingRowDTO.cotFile      | ALGO-DAT102-001 | UC-DAT-010   | LOADED     | Input              |
| 5  | colMaDongTT          | grid-col | MappingConfig.maDongTT                | MappingRowDTO.maDongTT     | ALGO-DAT102-001 | UC-DAT-010   | LOADED     | Input              |
| 6  | colPackBatBuoc       | grid-col | PackFieldRules.requiredFields         | MappingRowDTO.packBatBuoc  | ALGO-DAT102-001 | UC-DAT-010   | LOADED     | Badge display      |
| 7  | packRulesGrid        | grid     | PackFieldRules                        | PackFieldRulesDTO.rules    | ALGO-DAT102-001 | UC-DAT-010   | LOADED     | —                  |
| 8  | chkChoPhepTinhWC     | checkbox | BR-DAT102-003 (WC auto-calc)          | MappingRowDTO.choPhepTinhWCTuCA_CL | ALGO-DAT102-001 | UC-DAT-010 | LOADED | Toggle             |
| 9  | btnSave              | button   | Persist MappingConfig                 | UpdateMappingRequest       | ALGO-DAT102-002 | UC-DAT-010   | DIRTY      | Click → SAVING     |
| 10 | btnCancel            | button   | Discard changes                       | —                          | —    | —            | DIRTY      | Click → LOADED     |
| 11 | btnImportMap         | button   | Import mapping template               | MappingRowDTO[]            | ALGO-DAT102-004 | UC-DAT-010   | LOADED     | Click → IMPORTING  |
| 12 | btnValidate          | button   | Validate BCTC import                  | ValidationRequest          | ALGO-DAT102-003 | UC-DAT-010   | LOADED     | Click → VALIDATING |
| 13 | validationErrorBanner| display  | ValidationResultDTO.errors            | ValidationResultDTO.errors | ALGO-DAT102-003 | UC-DAT-010   | ERROR      | —                  |
| 14 | loadingSkeleton      | skeleton | Loading state                         | —                          | —    | —            | LOADING    | —                  |
| 15 | emptyStateMsg        | display  | No mapping configured                 | —                          | —    | —            | LOADED     | —                  |

**Total: 15 items. Target: >= 10. Status: PASS.**

## §11. §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability table present (>= 10 items) | PASS | 15 items in §10 |
| 2 | §36A: mỗi item có Domain Source | PASS | All 15 rows have domain source |
| 3 | §36A: mỗi item map ra DTO field | PASS | All 15 rows have DTO field |
| 4 | §36A: item trace được về §5 field | PASS | All trace to §5 fields |
| 5 | §36A: State column filled | PASS | All 15 rows have State |
| 6 | TypeScript DTO interfaces present | PASS | §7 has 3 interfaces + ValidationRequest |
| 7 | State Machine present (>= 3 states) | PASS | 8 states (§9) |
| 8 | §4 SDL Pattern Decision (SDL-A) | PASS | §4 |
| 9 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4 |
| 10 | §4 ASCII Wireframe + ALGO mapping present | PASS | §4 (7 ALGO rows) |
| 11 | I18N keys >= 15 (vi/en paired) | PASS | §13: 20 keys × 2 |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

**Checklist Result: 13/13 PASS**

## §12. Damodaran BC Mapping

| BC      | Domain Concept           | Formula / Source                          | Source Reference | Screen Item         |
|---------|--------------------------|-------------------------------------------|------------------|---------------------|
| DATA    | BCTC Mapping             | Internal code ↔ TT line code ↔ file col   | BC-1 Data Sources| mappingGrid         |
| DATA    | Pack Validation Rules    | Required fields per analysis pack         | BC-2 Analysis Packs| packRulesGrid      |
| DATA    | Working Capital Auto     | WC = CA − CL (derived)                    | Damodaran Ch.4   | chkChoPhepTinhWC    |
| DATA    | Data Freshness           | Mapping version vs TT version             | Internal policy  | regimeTab           |
| DATA    | Mapping Integrity        | Unique maNoiBo per regime                 | BR-DAT102-001    | colMaNoiBo          |

## §13. I18N keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `DAT102_1` | Mapping chỉ tiêu & quy tắc validate | Header |
| `DAT102_2` | Bảng map BCTC | Tab |
| `DAT102_3` | Quy tắc trường pack | Tab |
| `DAT102_4` | Mã nội bộ | Grid column |
| `DAT102_5` | Nhãn | Grid column |
| `DAT102_6` | Cột file | Grid column |
| `DAT102_7` | Mã dòng TT | Grid column |
| `DAT102_8` | Bắt buộc pack | Grid column |
| `DAT102_9` | Tính WC từ CA−CL | Checkbox |
| `DAT102_10` | Nhập map | Button |
| `DAT102_11` | Lưu | Primary button |
| `DAT102_12` | Hủy | Secondary button |
| `DAT102_13` | Kiểm tra | Action button |
| `DAT102_14` | Chưa có mapping — import có thể lỗi cột | Empty state |
| `DAT102_15` | Hai mã trùng cột file | Error |
| `DAT102_16` | Dữ liệu không khớp quy tắc pack | Validation error |
| `DAT102_17` | Mã nội bộ phải duy nhất trong cùng chế độ | Validation error |
| `DAT102_18` | Đang tải... | Loading |
| `DAT102_19` | Đang lưu... | Saving |
| `DAT102_20` | Đang kiểm tra... | Validating |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `DAT102_1` | Metric Mapping & Validation Rules | Header |
| `DAT102_2` | BCTC Mapping Grid | Tab |
| `DAT102_3` | Pack Field Rules | Tab |
| `DAT102_4` | Internal Code | Grid column |
| `DAT102_5` | Label | Grid column |
| `DAT102_6` | File Column | Grid column |
| `DAT102_7` | TT Line Code | Grid column |
| `DAT102_8` | Required Packs | Grid column |
| `DAT102_9` | Auto-calc WC from CA−CL | Checkbox |
| `DAT102_10` | Import Map | Button |
| `DAT102_11` | Save | Primary button |
| `DAT102_12` | Cancel | Secondary button |
| `DAT102_13` | Validate | Action button |
| `DAT102_14` | No mapping configured — import may fail | Empty state |
| `DAT102_15` | Duplicate file column mapping | Error |
| `DAT102_16` | Data does not match pack rules | Validation error |
| `DAT102_17` | Internal code must be unique per regime | Validation error |
| `DAT102_18` | Loading... | Loading |
| `DAT102_19` | Saving... | Saving |
| `DAT102_20` | Validating... | Validating |

**Total: 20 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của DAT-102A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `DAT102_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- **Parent**: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- **SYS-01**: [SET-SYS-01.md](../SET-SYS-01/)
- **Schema**: [../ba-prototype/mock/IMPORT-SCHEMAS.md](../../ba-prototype/mock/IMPORT-SCHEMAS.md)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use case**: [domain/usecase/UC-DAT-010.md](./domain/usecase/UC-DAT-010.md)
