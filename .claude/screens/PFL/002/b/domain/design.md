# PFL-002b — Domain Design

**Screen:** PFL-002b — Create/Edit Portfolio Modal
**Bounded Context:** Portfolio Management (Supporting — Domain Service)
**Parent screen:** PFL-001 (Portfolio List) · PFL-002/a (Portfolio Detail)

---

## Use Cases

### UC-PFL-001: Create Portfolio
**Actor:** Investor
**Trigger:** Click "Tạo mới" on PFL-001
**Postcondition:** Portfolio created with ACTIVE status

#### Flow
1. User fills: name (required), description, currency (VND/USD, default VND)
2. System validates name unique per user
3. `POST /api/portfolios` → Portfolio created
4. Emit `PortfolioCreated`
5. Close modal + refresh PFL-001

### UC-PFL-003: Update Portfolio
**Actor:** Investor
**Trigger:** Click "Sửa" on PFL-002/a
**Postcondition:** Portfolio updated

#### Flow
1. Form pre-filled with existing data
2. User edits: name, description, status
3. `PUT /api/portfolios/:id` → Portfolio updated
4. Emit `PortfolioUpdated`
5. Close modal + refresh PFL-002/a

---

## Validation Rules

| Rule               | Message                          | Domain Rule    |
|--------------------|----------------------------------|---------------|
| name required       | "Vui lòng nhập tên danh mục"    | BR-PFL-003    |
| name max 255 chars | "Tên không được quá 255 ký tự"  | BR-PFL-003    |
| name unique per user | "Tên danh mục đã tồn tại"     | BR-PFL-003    |
| currency valid      | "Tiền tệ không hợp lệ"          | BR-PFL-003    |

---

## Domain Events

| Event              | Description           | Consumers       |
|--------------------|----------------------|----------------|
| `PortfolioCreated` | New portfolio        | PFL-001       |
| `PortfolioUpdated` | Portfolio edited      | PFL-001, PFL-002/a |
| `PortfolioDeleted` | Portfolio archived    | PFL-001       |

---

## API Contract

| Method | Resource                    | DTO                                      |
|--------|-----------------------------|------------------------------------------|
| POST   | `/api/portfolios`           | `CreatePortfolioDTO` → `PortfolioDTO`  |
| PUT    | `/api/portfolios/:id`       | `UpdatePortfolioDTO` → `PortfolioDTO`  |

---

## UI State

| State       | Trigger                        |
|-------------|--------------------------------|
| INITIAL     | Modal opened (create mode)    |
| EDIT        | Modal opened (edit mode)       |
| SUBMITTING  | Click "Tạo/Sửa"              |
| SUCCESS     | API returns 200               |
| ERROR       | API returns 4xx/5xx           |
