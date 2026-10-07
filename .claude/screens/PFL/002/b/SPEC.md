# PFL-002b — Tạo/Sửa danh mục (Modal)

|              |          |
|--------------|----------|
| **Loại**     | Modal    |
| **Phân hệ**  | PFL      |
| **Parent**   | PFL-001a |
| **Priority** | P0       |
| **Độ chín**  | A        |
| **Screen Type** | Modal — Create/Edit |
| **Pattern**   | PATTERN-002 (Form Modal) |
| **Bounded Context** | Portfolio Management (Supporting — Domain Service) |

---

## 1. Mục đích (1–2 câu)

Modal tạo mới hoặc sửa thông tin danh mục đầu tư. Thu thập tên, mô tả, tiền tệ — sau đó emit `PortfolioCreated` hoặc `PortfolioUpdated`.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **tạo hoặc sửa danh mục**, để **quản lý portfolio**.

## 3. Điều kiện vào / Deep-link

| Từ       | Điều kiện                 | Đến tiếp |
|----------|---------------------------|----------|
| PFL-001a | Click "Tạo mới"          | PFL-002b |
| PFL-002a | Click "Sửa"               | PFL-002b |

## 4. Bố cục (wire)

```
┌────────────────────────────────────────┐
│ Tạo danh mục mới                  ✕ │
├────────────────────────────────────────┤
│ Tên danh mục *                       │
│ [________________]                    │
│                                        │
│ Mô tả                                 │
│ [________________]                    │
│                                        │
│ Tiền tệ                               │
│ [VND          ▼]                     │
│                                        │
├────────────────────────────────────────┤
│              [Hủy]  [Tạo]           │
└────────────────────────────────────────┘
```

**Nguồn trường:**
- `name`: Portfolio.name (entity field)
- `description`: Portfolio.description (entity field)
- `currency`: Portfolio.currency — enum 'VND' | 'USD', default 'VND'

## 5. Trường & control

| Mã          | Nhãn VN     | Kiểu     | BB | Validation          | DTO Field                  | Damodaran Ref |
|-------------|-------------|----------|:--:|--------------------|----------------------------|--------------|
| `name`      | Tên danh mục | Text     | ✓  | Required, max 255  | `CreatePortfolioDTO.name`   | —             |
| `description` | Mô tả     | Textarea |    | Optional           | `CreatePortfolioDTO.description` | —       |
| `currency`  | Tiền tệ     | Select   | ✓  | Default 'VND'      | `CreatePortfolioDTO.currency` | —         |

### 5.1 Enum — PortfolioStatus (inherited from Portfolio entity)

| Value     | Label VN      | Notes |
|-----------|--------------|-------|
| `ACTIVE`  | Đang hoạt động | Default on create |
| `INACTIVE` | Tạm ngưng  | Optional |
| `ARCHIVED` | Đã đóng    | Set by delete flow |

## 6. Hành động

| Nút         | Kết quả                    | Quyền | Use Case    | Domain Event |
|-------------|---------------------------|-------|-------------|-------------|
| **Tạo/Sửa** | POST/PUT /api/portfolios  | Edit  | UC-PFL-001 / UC-PFL-003 | `PortfolioCreated` / `PortfolioUpdated` |
| **Hủy**     | Đóng modal                 | View  | —           | —           |
| **X**       | Đóng modal                 | View  | —           | —           |

## 7. API / dữ liệu

| Method | Resource               | DTO                          |
|--------|------------------------|------------------------------|
| POST   | `/api/portfolios`      | `CreatePortfolioDTO` → `PortfolioDTO` |
| PUT    | `/api/portfolios/:id`  | `UpdatePortfolioDTO` → `PortfolioDTO` |

### 7.1 Request DTO — `CreatePortfolioDTO`

```typescript
interface CreatePortfolioDTO {
    name: string;           // Required, max 255 chars
    description?: string;    // Optional
    currency: 'VND' | 'USD'; // Required, default 'VND'
}
```

### 7.2 Request DTO — `UpdatePortfolioDTO`

```typescript
interface UpdatePortfolioDTO {
    name?: string;
    description?: string;
    currency?: 'VND' | 'USD';
    status?: PortfolioStatus;
}
```

## 8. Empty / Error

| State            | Copy                              | Domain Meaning                    |
|-----------------|----------------------------------|----------------------------------|
| Validation error | "Tên danh mục là bắt buộc"       | name.required → BR-PFL-INV-01   |
| API error        | "Đã xảy ra lỗi khi lưu. [Thử lại]" | Operation failed → retry          |
| Success          | Đóng modal, reload parent list    | `PortfolioCreated` event fired   |

## 9. UAT tối thiểu

| ID             | Given           | When  | Then                          |
|----------------|-----------------|-------|-------------------------------|
| UAT-PFL002b-01 | Form rỗng      | Click Tạo | Error: "Tên danh mục là bắt buộc" |
| UAT-PFL002b-02 | name = "DM001" | Click Tạo | Success + modal đóng + PFL-001 reload |
| UAT-PFL002b-03 | name > 255 chars | Type  | Error: "Tên không quá 255 ký tự"   |

## 10. §36A Domain Traceability

| Screen Item         | Domain Concept              | DTO Field                 | Damodaran Ref |
|--------------------|---------------------------|---------------------------|--------------|
| Field: Tên danh mục | Portfolio.name            | `CreatePortfolioDTO.name` | —             |
| Field: Mô tả      | Portfolio.description       | `CreatePortfolioDTO.description` | —       |
| Field: Tiền tệ    | Portfolio.currency          | `CreatePortfolioDTO.currency` | —         |
| Button: Tạo       | UC-PFL-001 CreatePortfolio | `CreatePortfolioDTO`       | —             |
| Button: Hủy       | Dismiss action             | —                         | —             |
| Button: X          | Dismiss action             | —                         | —             |
| Event: PortfolioCreated | Domain event         | Payload: portfolioId, name | —             |
| Validation: name required | BR-PFL-INV-01    | —                         | —             |
| Error: API fail    | Operation meaning          | —                         | —             |

**§36A total: 9 items**

## 11. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| CSS tokens `--uk-app-*` | N/A | Modal — shared component |
| State machine (INITIAL→LOADING→LOADED→ERROR) | ✅ | Form states: initial → submitting → success/error |
| §36A traceable | ✅ | §10: 9 screen items traceable |
| Damodaran BC-14/15 refs | N/A | Modal là form, không có KPI/NAV (refs nằm ở PFL-001/002) |
| DTO with field definitions | ✅ | §7.1–7.2: Create/Update DTOs |
| Empty state | N/A | Modal — not a list |
| Error state | ✅ | §8: API error message + retry |
| A11Y | ✅ | Modal: focus trap, ESC to close, aria-modal |

## §13 I18N Keys

| Key | Label |
|---|---|
| PFL002B_1 | Tạo danh mục mới |
| PFL002B_2 | Tên danh mục |
| PFL002B_3 | Mô tả |
| PFL002B_4 | Tiền tệ |
| PFL002B_5 | Hủy |
| PFL002B_6 | Tạo |
| PFL002B_7 | Sửa danh mục |
| PFL002B_8 | Tên danh mục là bắt buộc |
| PFL002B_9 | Đã xảy ra lỗi khi lưu |
| PFL002B_10 | Thử lại |
| PFL002B_11 | Đóng |
| PFL002B_12 | Danh mục đầu tư |
| PFL002B_13 | Tên danh mục không được để trống |
| PFL002B_14 | Đang lưu... |
| PFL002B_15 | Đã tạo danh mục |

## 12. Liên kết

- Parent: [PFL-001a](../001/a/SPEC.md)
- Parent Detail: [PFL-002a](../002/a/SPEC.md)
- Domain: [PFL-002a/domain/design.md](../002/a/domain/design.md)
