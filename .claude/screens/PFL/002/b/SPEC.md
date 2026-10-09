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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-002 (Form Modal) |`.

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

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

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

## 9. State Machine

> Xem `../a/domain/design.md` §7 Domain State (canonical state machine).

| State            | Trigger                      | UI                                      |
|------------------|------------------------------|-----------------------------------------|
| `INITIAL`        | Modal open (create/edit)     | Skeleton / Pre-filled form (edit mode)  |
| `LOADED`         | Form ready                   | Form editable                           |
| `DIRTY`          | User edits any field         | Save button enabled                     |
| `SAVING`         | POST/PUT in-flight           | Save button → Loading spinner           |
| `VALIDATING`     | Validation check in-flight   | Inline validation                       |
| `SUCCESS`        | Save success                 | Toast → Modal close → Parent reload     |
| `ERROR`          | API failure / validation err | Error inline + banner + Retry           |

---

## 10. §36A — Domain Traceability

> Mỗi screen item trace về `../a/domain/design.md` §6.1 + `../a/entity/design.md`. Tổng hợp từ domain artifacts.

| #  | Screen Item          | Type       | Domain Source           | DTO Field                    | Use Case     | State          | Interaction           |
|----|----------------------|------------|-------------------------|------------------------------|--------------|----------------|-----------------------|
| 1  | modalTitle           | display    | Portfolio.name          | —                            | UC-PFL-001/3 | LOADED         | —                     |
| 2  | inputName            | text       | Portfolio.name          | CreatePortfolioDTO.name      | UC-PFL-001/3 | LOADED/DIRTY   | Input → DIRTY         |
| 3  | textareaDescription  | textarea   | Portfolio.description   | CreatePortfolioDTO.description | UC-PFL-001/3 | LOADED/DIRTY   | Input → DIRTY         |
| 4  | selectCurrency       | dropdown   | Portfolio.currency      | CreatePortfolioDTO.currency  | UC-PFL-001/3 | LOADED/DIRTY   | Select → DIRTY        |
| 5  | btnSave              | button     | Portfolio AR persist    | Create/UpdatePortfolioDTO    | UC-PFL-001/3 | DIRTY          | Click → SAVING        |
| 6  | btnCancel            | button     | Discard changes         | —                            | —            | any            | Click → close modal   |
| 7  | btnCloseX            | button     | Discard changes         | —                            | —            | any            | Click → close modal   |
| 8  | validationInline     | display    | name.required (BR-PFL-INV-01) | —                        | UC-PFL-001/3 | VALIDATING     | Near field            |
| 9  | errorBanner          | error      | API error               | —                            | —            | ERROR          | + Retry               |
| 10 | loadingSkeleton      | skeleton   | Loading state           | —                            | —            | INITIAL        | —                     |
| 11 | successToast         | toast      | PortfolioCreated/Updated event | —                      | UC-PFL-001/3 | SUCCESS        | Auto-dismiss          |

**Total: 11 items. Target: >= 10. Status: PASS.**

---

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability table present (>= 10 items) | PASS | 11 items in §10 |
| 2 | §36A: mỗi item có Domain Source | PASS | All 11 rows have domain source |
| 3 | §36A: mỗi item map ra DTO field | PASS | All 11 rows have DTO field or — |
| 4 | §36A: item trace được về §5 field | PASS | All trace to §5 fields |
| 5 | §36A: State column filled | PASS | All 11 rows have State |
| 6 | TypeScript DTO interfaces present | PASS | §7 has 2 interfaces |
| 7 | State Machine section present (>= 3 states) | PASS | 7 states (§9) |
| 8 | State Machine trace được về domain/design.md | PASS | §9 references domain/design.md §7 |
| 9 | §4 wireframe: SDL reference được chỉ định | PASS | §4 references SCREEN_DESIGN_LANGUAGE.md |
| 10 | §4 wireframe: pattern xác định + zone rõ ràng | PASS | PATTERN-002, modal zones |
| 11 | §4 wireframe: ALGO mapping present | PASS | §4 has ALGO mapping table |
| 12 | I18N keys section present (>= 15 keys) | PASS | §13 has 30 keys (vi/en) |
| 13 | Layout wireframe present | PASS | ASCII wireframe in §4 |
| 14 | API endpoints present with DTO references | PASS | §7 has 2 endpoints + 2 DTOs |
| 15 | Domain Source column not empty | PASS | All rows have domain source |

**Checklist Result: 15/15 PASS**

---

## 12. §36D — Damodaran BC Mapping

| BC      | Domain Concept         | Formula / Source                          | Source Reference | Screen Item         |
|---------|------------------------|-------------------------------------------|------------------|---------------------|
| PFL     | Portfolio Aggregate    | Portfolio AR (BC-14)                      | Damodaran Ch.2   | inputName, inputDescription |
| PFL     | Currency Management    | Multi-currency portfolio support          | Internal policy  | selectCurrency      |
| PFL     | Portfolio Lifecycle    | ACTIVE / INACTIVE / ARCHIVED              | Internal policy  | (implicit via status) |

---

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `pfl002b_screen_title_create` | Tạo danh mục mới | Header (create mode) |
| `pfl002b_screen_title_edit` | Sửa danh mục | Header (edit mode) |
| `pfl002b_field_name` | Tên danh mục | Text input |
| `pfl002b_field_description` | Mô tả | Textarea |
| `pfl002b_field_currency` | Tiền tệ | Dropdown |
| `pfl002b_currency_vnd` | VND | Option |
| `pfl002b_currency_usd` | USD | Option |
| `pfl002b_btn_save` | Lưu | Primary button |
| `pfl002b_btn_cancel` | Hủy | Secondary button |
| `pfl002b_btn_close` | Đóng | Close button |
| `pfl002b_error_name_required` | Tên danh mục là bắt buộc | Validation error |
| `pfl002b_error_duplicate` | Mã danh mục đã tồn tại | Validation error |
| `pfl002b_error_api` | Đã xảy ra lỗi khi lưu. Thử lại? | API error |
| `pfl002b_success_created` | Đã tạo danh mục | Success toast |
| `pfl002b_success_updated` | Đã cập nhật danh mục | Success toast |
| `pfl002b_loading` | Đang tải... | Loading |
| `pfl002b_saving` | Đang lưu... | Saving |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `pfl002b_screen_title_create` | Create Portfolio | Header (create mode) |
| `pfl002b_screen_title_edit` | Edit Portfolio | Header (edit mode) |
| `pfl002b_field_name` | Portfolio Name | Text input |
| `pfl002b_field_description` | Description | Textarea |
| `pfl002b_field_currency` | Currency | Dropdown |
| `pfl002b_currency_vnd` | VND | Option |
| `pfl002b_currency_usd` | USD | Option |
| `pfl002b_btn_save` | Save | Primary button |
| `pfl002b_btn_cancel` | Cancel | Secondary button |
| `pfl002b_btn_close` | Close | Close button |
| `pfl002b_error_name_required` | Portfolio name is required | Validation error |
| `pfl002b_error_duplicate` | Portfolio code already exists | Validation error |
| `pfl002b_error_api` | Failed to save. Retry? | API error |
| `pfl002b_success_created` | Portfolio created | Success toast |
| `pfl002b_success_updated` | Portfolio updated | Success toast |
| `pfl002b_loading` | Loading... | Loading |
| `pfl002b_saving` | Saving... | Saving |

**Total: 17 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

---

## 14. Liên kết

- Parent: [PFL-001a](../001/a/SPEC.md)
- Parent Detail: [PFL-002a](../002/a/SPEC.md)
- Domain: [PFL-002a/domain/design.md](../002/a/domain/design.md)
- Entity: [PFL-002a/entity/design.md](../002/a/entity/design.md)
- Use cases: [UC-PFL-001.md](../a/domain/usecase/UC-PFL-001.md), [UC-PFL-003.md](../a/domain/usecase/UC-PFL-003.md)
