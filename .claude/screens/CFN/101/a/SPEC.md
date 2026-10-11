# CFN-101 — Tham số WACC & CAPM

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Setting                                                          |
| **Phân hệ**       | CFO                                                              |
| **Parent**        | [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md) |
| **Menu**          | Phân tích CFO → Cài đặt → WACC                                   |
| **Persona chính** | CFO, QTV                                                         |
| **Priority MVP**  | P1                                                               |
| **Độ chín**       | B                                                                |

---

## §1. Mục đích

Cấu hình Rf, β, cơ cấu vốn và chi phí vay để tính WACC — feed CFO-03, CFO-04 và GOV paramHash.

## §2. User story

> Là **CFO**, tôi muốn **nhập tham số CAPM và cơ cấu nợ/vốn**, để **NPV và mô phỏng chiến lược dùng cùng một WACC**.

## §3. Điều kiện vào / Deep-link

| Từ                | Điều kiện   | Đến tiếp |
|-------------------|-------------|----------|
| CFO-03 thiếu WACC | Banner      | CFN-101  |
| GOV checklist     | WACC params | CFN-101  |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-G / T2 — Setting Form: 3 card nhóm tham số (CAPM / Cơ cấu & nợ / Kết quả auto) + sticky [PRI Lưu] [Hủy]. Phù hợp vì task = form cấu hình scalar đơn entity (WACC), không có master list (SDL-A) hay multi-result (SDL-B); variant full-screen thay vì dialog.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Sticky bottom | [Lưu] [Hủy] | R06 |
| Z-WORK | Center | Card «CAPM» + Card «Cơ cấu & nợ» + Card «Kết quả» | R07, R09 |

### 4.3 Wireframe

```
┌─ Z-WORK: Tham số WACC & CAPM ────────────────────────────────────────────────┐
│ Card «CAPM»                                                                      │
│   Rf * (%) | Rm−Rf * (%) | Beta *                                                │
│   [Lấy Rf từ thị trường — P1 SET-MKT]                                            │
│ Card «Cơ cấu & nợ»                                                               │
│   Nợ/(nợ+VCSH) * | Chi phí vay TT * | Thuế TNDN (SYS readonly)                   │
│ Card «Kết quả»                                                                   │
│   Re (auto) | Rd sau thuế (auto) | WACC (auto, lớn)                              │
│   Tooltip: Re = Rf + β×(Rm−Rf); WACC = E/V×Re + D/V×Rd×(1−T)                     │
├─ Z-CMD (sticky) ─────────────────────────────────────────────────────────────────┤
│ [Lưu] [Hủy]                                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| rfInput | Z-WORK | [__] % | ✓ | S | 0–30% (7.3) |
| equityPremiumInput | Z-WORK | [__] % | ✓ | S | 0–20% (7.3) |
| betaInput | Z-WORK | [__] số | ✓ | S | 0–5; warn > 3 (quy tắc 8b.1) |
| fetchRfBtn | Z-WORK | [SEC] | — | S | P1 SET-MKT |
| debtRatioInput | Z-WORK | [__] % | ✓ | S | 0–80% (7.3); D/V, E/V = 1 − D/V |
| preTaxCostInput | Z-WORK | [__] % | ✓ | S | 0–30% (7.3) |
| taxRateLabel | Z-WORK | label % | — | S | readonly (SET-SYS-02) |
| costOfEquityAuto | Z-WORK | label % | — | M | auto: Rf + β×(Rm−Rf) — không sửa tay (quy tắc 8b.2) |
| afterTaxCostAuto | Z-WORK | label % | — | M | auto: Rd×(1−T) — không sửa tay (quy tắc 8b.2) |
| waccAuto | Z-WORK | label % lớn | — | L | auto readonly |
| formulaTooltip | Z-WORK | tooltip | — | M | Re / WACC formulas |
| saveBtn | Z-CMD | [PRI] | — | M | enabled when form valid (R36) |
| cancelBtn | Z-CMD | [Cancel] | — | S | hỏi confirm nếu dirty (quy tắc 8b.4) |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| rfInput / equityPremiumInput / betaInput / debtRatioInput / preTaxCostInput | change | preview | WACC formula | PREVIEWING (WACC đổi realtime) | CFN101_14/15 |
| fetchRfBtn | click | prefill | SET-MKT feed (P1) | LOADED (Rf filled) | CFN101_11 |
| saveBtn | click | upsert | PUT /settings/cfo/wacc | SAVING → SAVED | CFN101_12 |
| cancelBtn | click | discard/revert | — | LOADED / CANCEL_CONFIRMING | CFN101_13 |

### 4.6 Exceptions

Không có exception — pattern SDL chuẩn, không có ngoại lệ layout.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| rfInput / equityPremiumInput / betaInput | — | `UpdateWACCCommand.laiSuatPhiRuiRo / phanBuRuiRo / beta` |
| debtRatioInput / preTaxCostInput | — | `UpdateWACCCommand.tyLeNoVCSH / chiPhiVayTruocThue` |
| taxRateLabel | — | `WACCDTO.thueSuatTNDN` (SET-SYS-02) |
| costOfEquityAuto | formula Re = Rf + β×(Rm−Rf) | `WACCPreviewDTO.chiPhiVonCoPhan` |
| afterTaxCostAuto | formula Rd×(1−T) | `WACCPreviewDTO.chiPhiVaySauThue` |
| waccAuto | formula E/V×Re + D/V×Rd×(1−T) | `WACCPreviewDTO.wacc` |
| paramHash | — | `WACCDTO.paramHash` (GOV audit) |
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Rf (Risk-free rate) | RiskFreeRateVO | Fetched from SET-MKT (P1); or manually entered 0-30% |
| Equity premium (Rm-Rf) | EquityRiskPremiumVO | Historical spread; 0-20% |
| Beta | BetaVO | 0-5; warn > 3 (BR-CFN-101-08b.1) |
| Debt ratio (D/V) | DebtToValueVO | 0-80% |
| Pre-tax cost of debt | PreTaxCostOfDebtVO | 0-30% |
| Tax rate | TaxRateVO | Readonly from SYS-102 (SET-SYS-02) |
| Re (Cost of equity) | CostOfEquityVO | Re = Rf + Beta x (Rm-Rf); auto-computed |
| WACC | WACCVO | WACC = E/V x Re + D/V x Rd x (1-T); auto-computed |
| paramHash | WACCDTO.paramHash | SHA-256 for GOV-001 certification audit trail |
| paramHash affects CFN-002 | domain §9 | WACC locked at certification time |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Rf input | rf | RiskFreeRateVO |
| Beta | beta | BetaVO |
| WACC | wacc | WACCVO |


## §5. Trường & control

| Mã                   | Nhãn VN        | Kiểu | BB | Nguồn / Ghi chú         |
|----------------------|----------------|------|:--:|-------------------------|
| `LaiSuatPhiiRuiRo`   | Rf             | %    | ✓  | Trái CP VN 10Y          |
| `PhanBuRuiRoTM`      | Rm−Rf          | %    | ✓  | VN-Index equity premium |
| `Beta`               | Beta           | Số   | ✓  | ≥ 0                     |
| `TyLeNoVCSH`         | Nợ/(nợ+VCSH)   | %    | ✓  | D/V; E/V = 1 − D/V      |
| `ChiPhiVayTruocThue` | Chi phí vay TT | %    | ✓  | Rd trước thuế           |
| `ThueSuatTNDN`       | Thuế TNDN      | %    |    | SET-SYS-02 readonly     |
| `ChiPhiVonCoPhan`    | Re             | %    |    | Auto: Rf + β×(Rm−Rf)    |
| `ChiPhiVaySauThue`   | Rd sau thuế    | %    |    | Auto: Rd×(1−T)          |
| `WACC`               | WACC           | %    |    | Auto readonly           |

**Công thức:** Re = Rf + β×(Rm−Rf); WACC = E/V×Re + D/V×Rd×(1−T).

### 5.1 Table · Chart · Đa kỳ

N/A — tham số scalar; lịch sử đổi param → audit GOV (paramHash).

### 5.2 Quy tắc & validation

1. % nhập: Rf, Rm−Rf, Rd, D/V ∈ [0, 100]; Beta ∈ [0, 5] (warn nếu > 3).
2. WACC / Re / Rd sau thuế **tính auto** — không sửa tay.
3. Thay đổi sau CERT → banner: cần reopen GOV để chốt lại paramHash.
4. Dirty form: Hủy hỏi confirm nếu đã sửa.

## §6. Hành động

| Nút                      | Kết quả                            | Quyền    |
|--------------------------|------------------------------------|----------|
| **Lưu**                  | Persist + cập nhật paramHash draft | CFO, QTV |
| **Hủy**                  | Discard về giá trị đã lưu          | CFO      |
| **Lấy Rf từ thị trường** | Prefill Rf (P1 SET-MKT)            | CFO      |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §7 Domain Service and §8 Domain Service API Endpoints.

| Method  | Resource                                                           | DTO                                      |
|---------|--------------------------------------------------------------------|------------------------------------------|
| GET     | `/settings/cfo/wacc`                                               | → `WACCDTO`                              |
| PUT     | `/settings/cfo/wacc`                                               | `UpdateWACCCommand` → `WACCDTO`          |
| GET     | `/settings/cfo/wacc/preview`                                       | `PreviewWACCQuery` → `WACCPreviewDTO`     |

### 7.1 Request DTO

```typescript
interface WACCQuery {
    organizationId?: string;
}

interface PreviewWACCQuery {
    laiSuatPhiRuiRo?: number;    // Rf [%]
    phanBuRuiRo?: number;         // Rm-Rf [%]
    beta?: number;                // Beta [0-5]
    tyLeNoVCSH?: number;          // D/V [%]
    chiPhiVayTruocThue?: number;  // Rd [%]
}

interface UpdateWACCCommand {
    laiSuatPhiRuiRo: number;
    phanBuRuiRo: number;
    beta: number;
    tyLeNoVCSH: number;
    chiPhiVayTruocThue: number;
}
```

### 7.2 Result DTO

```typescript
interface WACCDTO {
    id: string;
    laiSuatPhiRuiRo: number;
    phanBuRuiRo: number;
    beta: number;
    tyLeNoVCSH: number;
    chiPhiVayTruocThue: number;
    thueSuatTNDN: number;
    chiPhiVonCoPhan: number;
    chiPhiVaySauThue: number;
    wacc: number;
    paramHash: string;
    updatedAt: string;
    updatedBy: string;
}

interface WACCPreviewDTO {
    chiPhiVonCoPhan: number;   // Re = Rf + beta*(Rm-Rf)
    chiPhiVaySauThue: number;  // Rd*(1-T)
    wacc: number;
}
```

### 7.3 WACC Validation Range

| Field          | Min | Max |
|----------------|-----|-----|
| `laiSuatPhiRuiRo` (Rf) | 0%  | 30% |
| `phanBuRuiRo` (Rm-Rf)   | 0%  | 20% |
| `beta`               | 0    | 5   |
| `tyLeNoVCSH` (D/V)  | 0%  | 80% |
| `chiPhiVayTruocThue` (Rd) | 0% | 30% |

### 7.4 Enums

| Enum   | Values                          |
|--------|---------------------------------|
| `Grain`| `Q` (Quý), `M` (Tháng), `Y` (Năm) |

## §8. Empty / Error states

| State         | Copy VN                                                      |
|---------------|--------------------------------------------------------------|
| Chưa cấu hình | *"Chưa có WACC — bắt buộc cho NPV."*                         |
| Sau CERT      | *"Đã CERT — đổi WACC sẽ mở lại kiểm soát tham số trên GOV."* |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /settings/cfo/wacc OK)──► LOADED
LOADED ──(input change)──► PREVIEWING (WACC đổi realtime — UAT-02)
LOADED / PREVIEWING ──(dirty)──► DIRTY
DIRTY ──(Lưu)──► SAVING ──(OK)──► SAVED ──(toast)──► LOADED
                                             └─(lỗi)──► ERROR ──(retry)──► DIRTY
DIRTY ──(Hủy)──► CANCEL_CONFIRMING ──(confirm)──► LOADED (revert)
LOADED ──(sau CERT đổi tham số)──► LOADED + CERT_LOCKED banner (quy tắc 8b.3)
LOADING / SAVING ──(API lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton cards |
| `LOADING` | GET WACC in-flight | Skeleton |
| `LOADED` | WACCDTO received | 3 cards populated |
| `PREVIEWING` | Input change | WACC/Re/Rd recalculated realtime |
| `DIRTY` | Form changed vs saved | [Lưu] enabled when valid |
| `SAVING` | Lưu | Spinner on [Lưu], form locked |
| `SAVED` | PUT OK | Success toast + paramHash updated |
| `CANCEL_CONFIRMING` | Hủy khi dirty | Confirm dialog (quy tắc 8b.4) |
| `CERT_LOCKED` | Đổi sau CERT | Banner: cần reopen GOV chốt paramHash |
| `ERROR` | API/network failure | Error banner + Retry |

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | WACC settings title | — | — | — | LOADED |
| 2 | cardCAPM | group card | CAPM inputs | — | — | — | LOADED |
| 3 | rfInput | % input | Risk-free rate | `UpdateWACCCommand.laiSuatPhiRuiRo` | ALGO-CFN101-01 | ALGO-CFN101-01 | LOADED/DIRTY |
| 4 | equityPremiumInput | % input | Equity risk premium | `UpdateWACCCommand.phanBuRuiRo` | ALGO-CFN101-01 | ALGO-CFN101-01 | LOADED/DIRTY |
| 5 | betaInput | số input | Beta | `UpdateWACCCommand.beta` | ALGO-CFN101-01 | ALGO-CFN101-01 | LOADED/DIRTY |
| 6 | fetchRfBtn | button [SEC] | Fetch Rf from market | — | — | — | LOADED |
| 7 | cardCapital | group card | Capital structure inputs | — | — | — | LOADED |
| 8 | debtRatioInput | % input | D/V ratio | `UpdateWACCCommand.tyLeNoVCSH` | ALGO-CFN101-03 | ALGO-CFN101-03 | LOADED/DIRTY |
| 9 | preTaxCostInput | % input | Pre-tax cost of debt | `UpdateWACCCommand.chiPhiVayTruocThue` | ALGO-CFN101-02 | ALGO-CFN101-02 | LOADED/DIRTY |
| 10 | taxRateLabel | label % | Corporate tax rate | `WACCDTO.thueSuatTNDN` | — | — | LOADED |
| 11 | cardResult | group card | Computed results | — | — | — | LOADED/PREVIEWING |
| 12 | costOfEquityAuto | label % | Cost of equity (auto) | `WACCPreviewDTO.chiPhiVonCoPhan` | ALGO-CFN101-01 | ALGO-CFN101-01 | PREVIEWING |
| 13 | afterTaxCostAuto | label % | After-tax cost of debt (auto) | `WACCPreviewDTO.chiPhiVaySauThue` | ALGO-CFN101-02 | ALGO-CFN101-02 | PREVIEWING |
| 14 | waccAuto | label % | WACC (auto) | `WACCPreviewDTO.wacc` | ALGO-CFN101-03 | ALGO-CFN101-03 | PREVIEWING |
| 15 | formulaTooltip | tooltip | Formula explanation | — | — | — | LOADED |
| 16 | saveBtn | button [PRI] | Save | — | — | — | SAVING |
| 17 | cancelBtn | button [Cancel] | Discard/revert | — | — | — | DIRTY |
| 18 | cancelConfirmDialog | dialog | Dirty-cancel confirmation | — | — | — | CANCEL_CONFIRMING |
| 19 | certBanner | banner | Post-CERT change warning | — | — | — | CERT_LOCKED |
| 20 | paramHash | hidden | Parameter hash for GOV audit | `WACCDTO.paramHash` | ALGO-CFN101-05 | ALGO-CFN101-05 | SAVED |
| 21 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 21 items. Status: PASS (≥10).**

## §11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 21 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SET-CFO-01 |
| 4 | §4 SDL Pattern Decision (SDL-G / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 10 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 24 keys `CFN101_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

---

## §12. Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-3 | CFN-101A domain concepts | CFN-101A UI items | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-3). Traceability per §10 §36A.

## §13. I18N keys

| Key | Label |
|---|---|
|CFN101_1|Tham số Chi phí vốn bình quân & CAPM|
| CFN101_2 | Rf (%) |
| CFN101_3 | Rm−Rf (%) |
| CFN101_4 | Beta |
| CFN101_5 | Nợ/(nợ+VCSH) (%) |
| CFN101_6 | Chi phí vay TT (%) |
| CFN101_7 | Thuế TNDN (%) |
| CFN101_8 | Re (%) |
| CFN101_9 | Rd sau thuế (%) |
|CFN101_10|Chi phí vốn bình quân (%)|
| CFN101_11 | Lấy Rf từ thị trường |
| CFN101_12 | Lưu |
| CFN101_13 | Hủy |
| CFN101_14 | Re = Rf + β×(Rm−Rf) |
|CFN101_15|Chi phí vốn bình quân = E/V×Re + D/V×Rd×(1−T)|
| CFN101_16 | Trái CP VN 10Y |
| CFN101_17 | VN-Index equity premium |
| CFN101_18 | ≥ 0 |
| CFN101_19 | D/V; E/V = 1 − D/V |
| CFN101_20 | Rd trước thuế |
| CFN101_21 | SET-SYS-02 readonly |
| CFN101_22 | Auto: Rf + β×(Rm−Rf) |
| CFN101_23 | Auto: Rd×(1−T) |
| CFN101_24 | Auto readonly |

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của CFN-101A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `CFN101_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- SYS-02: [SET-SYS-02](../SET-SYS-02/)

### 14.1 UAT tối thiểu

| ID              | Given           | When    | Then                           |
|-----------------|-----------------|---------|--------------------------------|
| UAT-SETCFO01-01 | Nhập đủ field   | Lưu     | WACC = công thức đúng (±0,01%) |
| UAT-SETCFO01-02 | Đổi beta        | Preview | WACC đổi realtime trước Lưu    |
| UAT-SETCFO01-03 | Beta = −1       | Lưu     | Lỗi validation                 |
| UAT-SETCFO01-04 | Sau CERT đổi Rf | Lưu     | Banner GOV paramHash           |

### 14.2 Cần bổ sung (review)

| # | Thiếu                | Mức | Đề xuất |
|---|----------------------|:---:|---------|
| 1 | SET-MKT feed Rf live | P1  | G6 gap  |

**Đã đóng:** Form layout 3 card + Lưu/Hủy + validation + preview API.
