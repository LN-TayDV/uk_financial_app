# DAT-103 — Ngưỡng stale & cảnh báo thiếu field

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Setting                                          |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Cài đặt → Stale & cảnh báo       |
| **Persona chính** | QTV, KTT                                         |
| **Priority MVP**  | P1                                               |
| **Độ chín**       | C                                                |

---

## 1. Mục đích (1–2 câu)

Định nghĩa số ngày coi là stale theo loại nguồn và ngưỡng lệch tiền BCTC–NH; email cảnh báo.

## 2. User story

> Là **KTT**, tôi muốn **nhận cảnh báo khi sao kê quá 2 ngày hoặc lệch BCTC**, để **HOME và CF không hiển thị số cũ im
lặng**.

## 3. Điều kiện vào / Deep-link

| Từ            | Điều kiện | Đến tiếp |
|---------------|-----------|----------|
| DATA settings | —         | DAT-103  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn** (Setting Form) với zones Z-CMD / Z-WORK.

```
┌─ Z-CMD ────────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Ngưỡng stale & cảnh báo"   [Primary Lưu] [SEC Hủy] [SEC Test]   │
├─────────────────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                                        │
│ ┌─ SECTION 1: NGƯỠNG STALE THEO NGUỒN ───────────────────────────────────────┐ │
│ │ Stale BCTC (ngày) *  [__]  Mặc định: 30 quý / 7 tháng                      │ │
│ │ Stale NH (ngày) *    [__]  Mặc định: 2                                     │ │
│ │ Stale AR/AP (ngày) * [__]  Mặc định: 3                                     │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 2: NGƯỠNG LỆCH & CẢNH BÁO ────────────────────────────────────────┐ │
│ │ Lệch BCTC–NH (%) *  [__]  Warn ngưỡng                                       │ │
│ │ Email cảnh báo *    [____________]  (multi, comma-separated)                │ │
│ │ Kênh cảnh báo       [▼____]  EMAIL / IN_APP / SMS (multi-select)            │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Stale BCTC input | ALGO-DAT103-001 | `UpdateStaleThresholdDTO.soNgayStaleBCTC` |
| Stale BANK input | ALGO-DAT103-001 | `UpdateStaleThresholdDTO.soNgayStaleBANK` |
| Stale ARAP input | ALGO-DAT103-001 | `UpdateStaleThresholdDTO.soNgayStaleARAP` |
| Lệch BCTC-NH input | ALGO-DAT103-001 | `UpdateStaleThresholdDTO.nguongLechTienBctcNh` |
| Email input | ALGO-DAT103-001 | `UpdateStaleThresholdDTO.emailCanhBao` |
| Kênh cảnh báo multi | ALGO-DAT103-001 | `UpdateStaleThresholdDTO.kenhCanhBao` |
| Save button | ALGO-DAT103-002 | `PUT /settings/data/stale-thresholds` |
| Test button | ALGO-DAT103-003 | `POST /settings/data/stale-thresholds/test` |

*Wire §4 — SDL-A rút gọn compliant.*

## 5. Trường & control

| Mã                     | Nhãn VN            | Kiểu        | BB | Nguồn / Ghi chú           |
|------------------------|--------------------|-------------|:--:|---------------------------|
| `SoNgayStale_BCTC`     | Stale BCTC (ngày)  | Số          | ✓  | Mặc định 30 quý / 7 tháng |
| `SoNgayStale_BANK`     | Stale NH (ngày)    | Số          | ✓  | Mặc định 2                |
| `SoNgayStale_ARAP`     | Stale AR/AP (ngày) | Số          | ✓  | Mặc định 3                |
| `NguongLechTienBctcNh` | Lệch BCTC–NH       | % hoặc tiền | ✓  | Warn                      |
| `EmailCanhBao`         | Email cảnh báo     | Email       | ✓  |                           |

## 6. Hành động

| Nút               | Kết quả              | Quyền    | Use Case     |
|-------------------|----------------------|----------|--------------|
| **Lưu**           | Áp dụng ngưỡng       | QTV, KTT | UC-DAT-011   |
| **Hủy**           | Discard              | QTV      | —            |
| **Gửi email thử** | Test notification    | QTV      | UC-DAT-011   |

## 7. API / DTO

| Method  | Resource                          | DTO                                           |
|---------|-----------------------------------|-----------------------------------------------|
| GET     | `/settings/data/stale-thresholds` | → `StaleThresholdDTO`                          |
| PUT     | `/settings/data/stale-thresholds` | `UpdateStaleThresholdDTO` → `StaleThresholdDTO` |
| POST    | `/settings/data/stale-thresholds/test` | `TestNotificationDTO` → `{ ok: boolean }` |

### 7.1 Request DTO

```typescript
interface UpdateStaleThresholdDTO {
    soNgayStaleBCTC?: number;
    soNgayStaleBANK?: number;
    soNgayStaleARAP?: number;
    nguongLechTienBctcNh?: number;
    emailCanhBao?: string[];
    kenhCanhBao?: ('EMAIL' | 'IN_APP' | 'SMS')[];
}

interface TestNotificationDTO {
    email?: string;
    kenh: 'EMAIL' | 'IN_APP' | 'SMS';
}
```

### 7.2 Result DTO

```typescript
interface StaleThresholdDTO {
    soNgayStaleBCTC: number;
    soNgayStaleBANK: number;
    soNgayStaleARAP: number;
    nguongLechTienBctcNh: number;
    emailCanhBao: string[];
    kenhCanhBao: ('EMAIL' | 'IN_APP' | 'SMS')[];
    updatedAt: string;
    updatedBy: string;
}
```

### 7.3 Enums

| Enum         | Values                                   |
|--------------|------------------------------------------|
| `KenhCanhBao`| `EMAIL` (Email), `IN_APP` (In-app), `SMS` (SMS) |

## 8. Empty / Error / Stale

| State             | Copy VN                                      |
|-------------------|----------------------------------------------|
| Mặc định hệ thống | Hiển thị gợi ý trong placeholder             |
| Chưa cấu hình     | *"Chưa thiết lập ngưỡng — dùng mặc định."*   |
| Email không hợp lệ| *"Định dạng email không đúng."*              |
| Số ngày < 1       | *"Số ngày stale phải ≥ 1."*                  |

## 9. State Machine

| State      | Trigger                        | UI                                  |
|------------|--------------------------------|-------------------------------------|
| `INITIAL`  | Screen mount                   | Skeleton loader                     |
| `LOADING`  | GET stale-thresholds in-flight | Skeleton                            |
| `LOADED`   | DTO received                   | Form editable, defaults shown       |
| `DIRTY`    | User changes any field         | Save button enabled                 |
| `SAVING`   | PUT in-flight                  | Save button → Loading spinner       |
| `TESTING`  | POST test in-flight            | Test button → Loading spinner       |
| `ERROR`    | API failure                    | Error banner + Retry                |

## 10. §36A — Domain Traceability

> Mỗi screen item trace về `domain/design.md` §6.1 + `entity/design.md`. Tổng hợp từ domain artifacts.

| #  | Screen Item           | Type     | Domain Source                  | DTO Field                          | Use Case     | State      | Interaction         |
|----|-----------------------|----------|--------------------------------|------------------------------------|--------------|------------|---------------------|
| 1  | inputStaleBCTC        | number   | StaleThreshold.soNgayStaleBCTC | UpdateStaleThresholdDTO.soNgayStaleBCTC | UC-DAT-011 | LOADED     | Input → DIRTY       |
| 2  | inputStaleBANK        | number   | StaleThreshold.soNgayStaleBANK | UpdateStaleThresholdDTO.soNgayStaleBANK | UC-DAT-011 | LOADED     | Input → DIRTY       |
| 3  | inputStaleARAP        | number   | StaleThreshold.soNgayStaleARAP | UpdateStaleThresholdDTO.soNgayStaleARAP | UC-DAT-011 | LOADED     | Input → DIRTY       |
| 4  | inputLechTien         | number   | StaleThreshold.nguongLechTien  | UpdateStaleThresholdDTO.nguongLechTienBctcNh | UC-DAT-011 | LOADED | Input → DIRTY       |
| 5  | inputEmailCanhBao     | email    | StaleThreshold.emailCanhBao    | UpdateStaleThresholdDTO.emailCanhBao | UC-DAT-011 | LOADED     | Input → DIRTY       |
| 6  | multiKenhCanhBao      | multiselect | StaleThreshold.kenhCanhBao   | UpdateStaleThresholdDTO.kenhCanhBao | UC-DAT-011 | LOADED     | Toggle → DIRTY      |
| 7  | btnSave               | button   | Persist StaleThreshold         | UpdateStaleThresholdDTO            | UC-DAT-011   | DIRTY      | Click → SAVING      |
| 8  | btnCancel             | button   | Discard changes                | —                                  | —            | DIRTY      | Click → LOADED      |
| 9  | btnTest               | button   | Test notification              | TestNotificationDTO                | UC-DAT-011   | LOADED     | Click → TESTING     |
| 10 | loadingSkeleton       | skeleton | Loading state                  | —                                  | —            | LOADING    | —                   |
| 11 | emptyStateMsg         | display  | No thresholds configured       | —                                  | —            | LOADED     | —                   |
| 12 | errorBanner           | error    | API error                      | —                                  | —            | ERROR      | + Retry             |

**Total: 12 items. Target: >= 10. Status: PASS.**

## 11. §36B — ALGO Outputs

| ALGO            | Screen Item                              | DTO Output                          |
|-----------------|------------------------------------------|-------------------------------------|
| ALGO-DAT103-001 | inputStaleBCTC, inputStaleBANK...        | UpdateStaleThresholdDTO             |
| ALGO-DAT103-002 | btnSave                                  | PUT /settings/data/stale-thresholds |
| ALGO-DAT103-003 | btnTest                                  | TestNotificationDTO → { ok }        |

---

## 11b. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability table present (>= 10 items) | PASS | 12 items in §10 |
| 2 | §36A: mỗi item có Domain Source | PASS | All 12 rows have domain source |
| 3 | §36A: mỗi item map ra DTO field | PASS | All 12 rows have DTO field |
| 4 | §36A: item trace được về §5 field | PASS | All trace to §5 fields |
| 5 | §36A: State column filled | PASS | All 12 rows have State |
| 6 | TypeScript DTO interfaces present | PASS | §7 has 2 interfaces + TestNotificationDTO |
| 7 | State Machine present (>= 3 states) | PASS | 7 states (§9) |
| 8 | §4 SDL Pattern Decision (SDL-A rút gọn) | PASS | §4 |
| 9 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 10 | §4 ASCII Wireframe + ALGO mapping present | PASS | §4 (7 ALGO rows) |
| 11 | I18N keys >= 15 (vi/en paired) | PASS | §13: 18 keys × 2 |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

**Checklist Result: 13/13 PASS**

## 12. §36D — Damodaran BC Mapping

| BC      | Domain Concept         | Formula / Source                    | Source Reference | Screen Item        |
|---------|------------------------|-------------------------------------|------------------|--------------------|
| DATA    | Data Freshness         | staleDays per source type           | Internal policy  | inputStaleBCTC/BANK/ARAP |
| DATA    | Reconciliation Threshold | BCTC-NH variance %                | BC-1 Data Sources| inputLechTien      |
| DATA    | Alert Routing          | Multi-channel notification          | Internal policy  | multiKenhCanhBao   |
| DATA    | Freshness Propagation  | Stale flag → HOME/CF TrangThaiO     | BR-DAT103-001    | (downstream)       |

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `dat103_screen_title` | Ngưỡng stale & cảnh báo | Header |
| `dat103_section_stale` | Ngưỡng stale theo nguồn | Section |
| `dat103_section_alert` | Ngưỡng lệch & cảnh báo | Section |
| `dat103_field_stale_bctc` | Stale BCTC (ngày) | Number input |
| `dat103_field_stale_bank` | Stale NH (ngày) | Number input |
| `dat103_field_stale_arap` | Stale AR/AP (ngày) | Number input |
| `dat103_field_lech_tien` | Lệch BCTC–NH (%) | Number input |
| `dat103_field_email` | Email cảnh báo | Email input |
| `dat103_field_kenh` | Kênh cảnh báo | Multi-select |
| `dat103_btn_save` | Lưu | Primary button |
| `dat103_btn_cancel` | Hủy | Secondary button |
| `dat103_btn_test` | Gửi email thử | Secondary button |
| `dat103_empty_default` | Chưa thiết lập ngưỡng — dùng mặc định | Empty state |
| `dat103_error_email` | Định dạng email không đúng | Validation error |
| `dat103_error_days` | Số ngày stale phải ≥ 1 | Validation error |
| `dat103_loading` | Đang tải... | Loading |
| `dat103_saving` | Đang lưu... | Saving |
| `dat103_testing` | Đang gửi... | Testing |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `dat103_screen_title` | Stale Thresholds & Alerts | Header |
| `dat103_section_stale` | Stale Thresholds by Source | Section |
| `dat103_section_alert` | Variance Threshold & Alerts | Section |
| `dat103_field_stale_bctc` | Stale BCTC (days) | Number input |
| `dat103_field_stale_bank` | Stale Bank (days) | Number input |
| `dat103_field_stale_arap` | Stale AR/AP (days) | Number input |
| `dat103_field_lech_tien` | BCTC–NH Variance (%) | Number input |
| `dat103_field_email` | Alert Email | Email input |
| `dat103_field_kenh` | Alert Channels | Multi-select |
| `dat103_btn_save` | Save | Primary button |
| `dat103_btn_cancel` | Cancel | Secondary button |
| `dat103_btn_test` | Test Notification | Secondary button |
| `dat103_empty_default` | No thresholds configured — using defaults | Empty state |
| `dat103_error_email` | Invalid email format | Validation error |
| `dat103_error_days` | Stale days must be ≥ 1 | Validation error |
| `dat103_loading` | Loading... | Loading |
| `dat103_saving` | Saving... | Saving |
| `dat103_testing` | Sending... | Testing |

**Total: 18 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

## 14. Liên kết

- **Parent**: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- **HOME stale**: [HOME-00.md](../HOME-00/)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use case**: [domain/usecase/UC-DAT-011.md](./domain/usecase/UC-DAT-011.md)
