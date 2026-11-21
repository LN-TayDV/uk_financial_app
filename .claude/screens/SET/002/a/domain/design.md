# SET-002 — Domain Design

**Screen:** SET-002 — Cấu hình Hệ thống
**Bounded Context:** System Administration (Supporting — Reference Data)
**Parent screen:** Menu → Cài đặt → Hệ thống

---

## Ubiquitous Language

| Term | Definition |
|------|------------|
| SystemSetting | Cấu hình hệ thống (quản trị, chỉ QTV sửa) |
| CompanyInfo | Thông tin nhận dạng đơn vị (tên công ty, mã số thuế) |
| FiscalYear | Năm tài chính mặc định dùng cho báo cáo |
| BaseCurrency | Tiền tệ cơ sở dùng cho tất cả báo cáo |
| DisplayRule | Quy tắc hiển thị (số thập phân, định dạng ngày) |

---

## Use Cases

### UC-SET-002: Update System Setting

**Actor:** QTV (Admin)
**Trigger:** Change system-level setting
**Precondition:** User has QTV role

#### Flow

1. Validate authorization (QTV role)
2. `PUT /api/settings/:category/:key`
3. Emit `SystemSettingUpdated` event
4. Notify affected users (if system-wide setting)

#### Exception Flows

- Non-QTV tries to edit system setting → 403 Forbidden
- Invalid value type → 400 Bad Request

---

## API Contract

| Method | Resource | DTO |
|--------|----------|-----|
| PUT | `/api/settings/:category/:key` | `SettingDTO` |

---

## Domain Events

| Event | Description |
|-------|-------------|
| `SystemSettingUpdated` | Admin changed system setting |

---

## §6.1 Screen Item Traceability

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) | Interaction |
|---|----------------|------|----------------|-----------|------|----------|----------|-------------|
| 1 | pageTitle | DISPLAY | "Cấu hình Hệ thống" | — | — | — | LOADED | — |
| 2 | companyNameInput | INPUT | Tên công ty | SystemSetting.companyName | — | UC-SET-002 | LOADED | Edit → dirty |
| 3 | taxIdInput | INPUT | Mã số thuế | SystemSetting.taxId | — | UC-SET-002 | LOADED | Edit → dirty |
| 4 | fiscalYearSelect | SELECT | Năm tài chính | SystemSetting.fiscalYear | — | UC-SET-002 | LOADED | Change → dirty |
| 5 | baseCurrencySelect | SELECT | Tiền tệ cơ sở | SystemSetting.baseCurrency | — | UC-SET-002 | LOADED | Change → dirty |
| 6 | decimalPlacesSelect | SELECT | Số chữ số thập phân | SystemSetting.decimalPlaces | — | UC-SET-002 | LOADED | Change → dirty |
| 7 | dateFormatSelect | SELECT | Định dạng ngày | SystemSetting.dateFormat | — | UC-SET-002 | LOADED | Change → dirty |
| 8 | saveBtn | button [PRI] | Lưu cấu hình hệ thống | — | — | UC-SET-002 | SAVING | Click → PUT /api/settings/:category/:key |
| 9 | cancelBtn | button [DES] | Hủy / khôi dữ liệu | — | — | — | LOADED | Click → restore baseline |
| 10 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING | — |
| 11 | toastSuccess | toast | Lưu thành công | — | — | UC-SET-002 | SUCCESS | — |
| 12 | toastError | toast | Lưu thất bại | — | — | UC-SET-002 | ERROR | — |

**Total: 12 items. Status: PASS (≥10).**

---

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | Status |
|---------|----------------|-------|--------|--------|
| ALGO-SET002-001 | updateSystemSetting | `{ category, key, value }` | `SettingDTO` | PASS |
