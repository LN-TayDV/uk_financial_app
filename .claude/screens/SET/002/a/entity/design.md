# SET-002 — Entity Design

> **Bounded Context**: System Administration (Supporting — Reference Data)
> **Screen Type**: S1 — Setting Form
>
> Template: investment-architecture SKILL.md §40.

---

## CẤN BẰNG (Entity không được sinh từ screen / database / calculation)

Entity được định nghĩa từ **business concept** → **entity research** → **entity model**.
Không sinh từ UI display, schema DB, hay metric tính toán.

---

## 1. Entity Model

### 1.1 SystemSetting (Entity)

| Attribute     | Type       | Mô tả                  |
|---------------|------------|------------------------|
| `settingId`   | Identifier | Mã cấu hình (PK)       |
| `category`    | String     | Danh mục cấu hình      |
| `key`         | String     | Khóa cấu hình          |
| `value`       | String     | Giá trị cấu hình       |
| `dataType`    | Enum       | Kiểu dữ liệu (string, number, boolean, date) |
| `isEditable`  | Boolean    | Có thể chỉnh sửa?      |
| `updatedBy`   | Identifier | Người cập nhật cuối    |
| `updatedAt`   | DateTime   | Thời gian cập nhật     |

**Lifecycle**: Draft → Active → Archived

> SET-002: Hiển thị tên công ty, mã số thuế, năm tài chính, tiền tệ, số chữ số thập phân, định dạng ngày.

### 1.2 CompanyInfo (Entity)

| Attribute   | Type       | Mô tả                   |
|-------------|------------|-------------------------|
| `companyId` | Identifier | Mã công ty (PK)         |
| `name`      | String     | Tên đầy đủ              |
| `taxId`     | String     | Mã số thuế              |
| `address`   | String     | Địa chỉ                 |
| `phone`     | String     | Số điện thoại           |
| `email`     | String     | Email liên hệ           |

**Lifecycle**: Active → Inactive

> SET-002: Thông tin nhận dạng đơn vị hiển thị trong form Thông tin chung.

---

## 2. Value Objects

### 2.1 FiscalYear (VO)

| Attribute   | Type    | Mô tả              |
|-------------|---------|--------------------|
| `year`      | Number  | Năm tài chính      |
| `startDate` | Date    | Ngày bắt đầu       |
| `endDate`   | Date    | Ngày kết thúc      |
| `isActive`  | Boolean | Năm đang sử dụng   |

> SET-002: Dropdown chọn năm tài chính mặc định.

### 2.2 BaseCurrency (VO)

| Attribute   | Type       | Mô tả              |
|-------------|------------|--------------------|
| `code`      | String     | Mã tiền tệ (VND, USD, ...) |
| `name`      | String     | Tên tiền tệ        |
| `symbol`    | String     | Ký hiệu tiền tệ    |

> SET-002: Tiền tệ cơ sở dùng cho tất cả báo cáo.

### 2.3 DisplayRule (VO)

| Attribute       | Type       | Mô tả                    |
|-----------------|------------|--------------------------|
| `decimalPlaces` | Number     | Số chữ số thập phân      |
| `dateFormat`    | String     | Định dạng ngày (DD/MM/YYYY, ...) |
| `numberFormat`  | String     | Định dạng số             |

> SET-002: Quy tắc hiển thị số liệu trên hệ thống.

---

## 3. Enums

| ID   | Enum               | Values                                    | Mô tả             |
|------|--------------------|-------------------------------------------|-------------------|
| E-01 | `SettingDataType`  | `STRING`, `NUMBER`, `BOOLEAN`, `DATE`     | Kiểu dữ liệu cấu hình |
| E-02 | `CurrencyCode`     | `VND`, `USD`, `EUR`                       | Mã tiền tệ        |

---

## 4. Relationships

```text
SystemSetting (1)
  │→ references CompanyInfo (n:1) — nếu cấu hình liên company

CompanyInfo (1)
  │→ owns SystemSetting (*) — nhiều cấu hình trên 1 công ty
```

### 4.1 Relationship → UI

```text
CompanyInfo
  ↓ (owns)
SystemSetting
  ├─(companyName) → Trường "Tên công ty"
  ├─(taxId) → Trường "Mã số thuế"
  └─(fiscalYear, baseCurrency, decimalPlaces, dateFormat) → Quy tắc định dạng
```

---

## 5. Entity → Screen Item mapping

| Entity       | Screen Item              | DTO Field                 | Use Case   |
|--------------|--------------------------|---------------------------|------------|
| CompanyInfo  | Tên công ty input        | SystemSetting.companyName | UC-SET-002 |
| CompanyInfo  | Mã số thuế input         | SystemSetting.taxId       | UC-SET-002 |
| SystemSetting| Năm tài chính select     | SystemSetting.fiscalYear  | UC-SET-002 |
| BaseCurrency | Tiền tệ cơ sở select     | SystemSetting.baseCurrency| UC-SET-002 |
| DisplayRule  | Số chữ số thập phân select | SystemSetting.decimalPlaces | UC-SET-002 |
| DisplayRule  | Định dạng ngày select    | SystemSetting.dateFormat  | UC-SET-002 |

---

## 6. Entity lifecycle relevant to SET-002

### 6.1 SystemSetting lifecycle

```text
Draft (chưa lưu)
  ↓ (click [Lưu])
Active (đã lưu vào hệ thống)
  ↓ (click [Hủy] trước khi lưu)
Draft (khôi về lần tải cuối)
```

---

## 7. Domain Service

### 7.1 SystemSettingService

| Method                              | Input                    | Output       | Domain Rule |
|-------------------------------------|--------------------------|--------------|-------------|
| `updateSystemSetting(category, key, value)` | category, key, value | `SettingDTO` | QTV role required |
| `getSystemSetting(category, key)`   | category, key            | `SettingDTO` | Read-only |

### 7.2 Application Service

| Service                                | Methods                                                                 |
|----------------------------------------|-------------------------------------------------------------------------|
| `SystemSettingApplicationService`      | `updateSystemSetting(request: SettingRequest): SettingResponse`         |

Flow: Request DTO → Application Service → SystemSettingService (domain logic) → Result DTO → Screen VM

---

## 8. Domain events visible on screen

| Event                 | Screen effect                        |
|-----------------------|--------------------------------------|
| `SystemSettingUpdated`| Toast success/error sau khi lưu      |
