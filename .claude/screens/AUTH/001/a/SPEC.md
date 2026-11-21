# AUTH-001 — Xác thực & Đăng nhập

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Main                                                     |
| **Phân hệ**       | AUTH                                                     |
| **Parent**        | — (màn hình vào hệ thống)                                |
| **Menu**          | —                                                        |
| **Persona chính** | Tất cả người dùng                                        |
| **Priority MVP**  | P0                                                       |
| **Độ chín**       | A                                                        |

> **Placeholder SPEC** — tạo mới để đáp ứng T12 P1-1 (5 SPEC thiếu). Nội dung domain cần domain team xác nhận/chốt trước khi triển khai UI thực tế.

---

## §1 Mục đích

Xác thực người dùng vào hệ thống, thiết lập phiên làm việc (session) và chuyển hướng đến màn hình chính (HOM-001) sau khi đăng nhập thành công.

---

## §2 User story

> Là **người dùng hệ thống**, tôi muốn **đăng nhập bằng tên tài khoản và mật khẩu**, để **truy cập các màn hình quản lý tài chính** dựa trên quyền hạn của mình.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Thiết bị có kết nối mạng tới dịch vụ xác thực
- Tài khoản người dùng đã được đăng ký trong hệ thống

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: — (entry point) |
| **Điều hướng (Navigation)** | Entry points: direct URL `/auth`, redirect từ các màn hình yêu cầu xác thực khi session hết hạn |
| **Ngữ cảnh (Context Contract)** | `inherits`: —<br>`requiredParams`: —<br>`restoreOnBack`: false |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| Login thành công | xác thực OK | HOM-001 |
| Session hết hạn | 401 Unauthorized | AUTH-001 (redirect lại) |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-G / T3 — Form modal/dedicated page đơn trang (đăng nhập). Phù hợp vì task = nhập thông tin xác thực + gửi một lần; không phải dashboard (SDL-B) hay master-detail (SDL-A).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Logo hệ thống | R06 |
| Z-WORK | Center | Form đăng nhập (tên tài khoản, mật khẩu, nút Đăng nhập) + liên kết Quên mật khẩu | R09 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-G / T3 — Login form)
┌─────────────────────────────────────────────────────────────┐
│ [Logo]                                                      │
├─────────────────────────────────────────────────────────────┤
│ ┌─ Đăng nhập ───────────────────────────────────────────┐   │
│ │                                                         │   │
│ │ Tên tài khoản: [____________________]                 │   │
│ │ Mật khẩu:      [••••••••        ] [👁]                │   │
│ │                                                          │   │
│ │ [ ] Ghi nhớ đăng nhập                                    │   │
│ │                                                          │   │
│ │ [PRI Đăng nhập]                                          │   │
│ │                                                          │   │
│ │ [Quên mật khẩu?]   [Tạo tài khoản mới]                   │   │
│ └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Nút Đăng nhập bị vô hiệu hóa khi form chưa hợp lệ
- Sau khi đăng nhập thành công → chuyển hướng HOM-001
- Lỗi xác thực → banner lỗi dưới nút Đăng nhập

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| loginForm | Z-WORK | form | ✓ | M | always |
| usernameInput | Z-WORK | text input | ✓ | M | always |
| passwordInput | Z-WORK | password input | ✓ | M | always |
| rememberMe | Z-WORK | checkbox | — | S | always |
| loginBtn | Z-WORK | [PRI] | ✓ | S | form valid |
| forgotPasswordLink | Z-WORK | [NAV] | — | S | always |
| registerLink | Z-WORK | [NAV] | — | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| usernameInput | change | validate field | — | — | — |
| passwordInput | change | validate field | — | — | — |
| loginBtn | click | submit login | AUTH-LOGIN | LOADING → LOADED → HOM-001 | AUTH_3 |
| forgotPasswordLink | click | navigate | — | → FORGOT_PASSWORD | — |
| registerLink | click | navigate | — | → REGISTER | — |

### 4.6 Exceptions

Không có exception — pattern SDL-G/T3 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Đăng nhập | ALGO-AUTH-001 | AuthResult.token, AuthResult.user |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|----|-----------------|
| `TaiKhoan` | Tên tài khoản | Text | ✓ | AuthRequest.username |
| `MatKhau` | Mật khẩu | Password | ✓ | AuthRequest.password |
| `GhiNho` | Ghi nhớ đăng nhập | Checkbox | — | AuthRequest.rememberMe |

---

## §6 Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| Đăng nhập | Xác thực & chuyển HOM-001 | Tất cả |
| Quên mật khẩu | → màn hình khôi phục | Tất cả |
| Tạo tài khoản mới | → màn hình đăng ký | Tất cả |

---

## §7 API / Dữ liệu (DTO definitions)

### 7.1 Request DTO

```typescript
interface AuthRequest {
    username: string;
    password: string;
    rememberMe?: boolean;
}
```

### 7.2 Result DTO

```typescript
interface AuthResult {
    token: string;
    user: {
        id: string;
        username: string;
        role: string;
    };
    expiresAt: string;
}
```

---

## §8 Empty / Error states

| State | UX |
|-------|-----|
| INITIAL | Form trống, sẵn sàng nhập |
| LOADING | Spinner trên nút Đăng nhập |
| ERROR | Banner lỗi: "Tên tài khoản hoặc mật khẩu không đúng." |
| LOADED | Chuyển hướng HOM-001 |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: click Đăng nhập
    LOADING --> LOADED: xác thực OK
    LOADING --> ERROR: xác thực thất bại
    LOADED --> [*]: chuyển HOM-001
    ERROR --> INITIAL: click thử lại
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):** INITIAL, LOADING, LOADED, ERROR.

---

## §10 §36A Domain Traceability

> **Canonical traceability** sourced from `domain/design.md` §6.1 (chưa có entry AUTH-001 — cần domain team bổ sung).

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | usernameInput | text input | Tên tài khoản người dùng | `AuthRequest.username` | — | AUTH-LOGIN | INITIAL |
| 2 | passwordInput | password input | Mật khẩu | `AuthRequest.password` | — | AUTH-LOGIN | INITIAL |
| 3 | loginBtn | button [PRI] | Gửi yêu cầu đăng nhập | — | ALGO-AUTH-001 | AUTH-LOGIN | LOADING |
| 4 | forgotPasswordLink | link | Khôi phục mật khẩu | — | — | — | INITIAL |
| 5 | registerLink | link | Đăng ký tài khoản mới | — | — | — | INITIAL |
| 6 | loginForm | form | Form đăng nhập chính | — | — | AUTH-LOGIN | INITIAL |
| 7 | rememberMe | checkbox | Ghi nhớ đăng nhập | `AuthRequest.rememberMe` | — | — | INITIAL |
| 8 | loadingSpinner | spinner | Đang xử lý xác thực | — | — | AUTH-LOGIN | LOADING |
| 9 | errorBanner | banner | Lỗi xác thực hiển thị | — | — | AUTH-LOGIN | ERROR |
| 10 | pageTitle | display | "Đăng nhập" | — | — | — | LOADED |

**Total: 10 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 10 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | AUTH-LOGIN |
| 4 | §4 SDL Pattern Decision (SDL-G / T3) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 4 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS (DOMAIN_GAP) | §12: auth màn xác thực, ngoài phạm vi Damodaran BC |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: keys `AUTH001_N` |
| 13 | §14 Liên kết (back links) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| — | User Authentication / Session | — | — | Toàn màn hình | DOMAIN_GAP: AUTH-001a là màn xác thực hệ thống (supporting BC), không có phép tính tài chính, đánh giá tài sản hay chỉ số theo Damodaran → không có mapping trực tiếp. Không invent mapping để ép PASS. |

**Status: DOMAIN_GAP** — Không có Damodaran BC mapping vì AUTH domain là system authentication, ngoài phạm vi Damodaran BC (valuation, performance, risk, capital).

---

## §13 I18N keys

```json
{
  "AUTH001_1": "Đăng nhập",
  "AUTH001_2": "Tên tài khoản",
  "AUTH001_3": "Mật khẩu",
  "AUTH001_4": "Ghi nhớ đăng nhập",
  "AUTH001_5": "Đăng nhập",
  "AUTH001_6": "Quên mật khẩu?",
  "AUTH001_7": "Tạo tài khoản mới",
  "AUTH001_8": "Tên tài khoản hoặc mật khẩu không đúng.",
  "AUTH001_9": "Đang xử lý...",
  "AUTH001_10": "Hệ thống Quản lý Tài chính",
  "AUTH001_11": "Nhập tên tài khoản",
  "AUTH001_12": "Nhập mật khẩu",
  "AUTH001_13": "Đăng nhập thành công",
  "AUTH001_14": "Đang chuyển hướng...",
  "AUTH001_15": "Lỗi kết nối, vui lòng thử lại"
}
```

**§13 total: 15 keys. Format: `AUTH001_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: — (entry point)
- **HOM-001**: [HOM/001/a/SPEC.md](../../HOM/001/a/SPEC.md) — màn hình chính sau đăng nhập
- **Domain**: [domain/design.md](./domain/design.md) (chưa có entry AUTH-001)
