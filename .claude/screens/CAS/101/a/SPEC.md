# CAS-101 — Cấu hình Nguồn dữ liệu Dòng tiền

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Setting                                                  |
| **Phân hệ**       | CF                                                       |
| **Parent**        | [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md) |
| **Menu**          | Dòng tiền → Cài đặt → Nguồn dữ liệu                      |
| **Persona chính** | KTT, QTV                                                 |
| **Priority MVP**  | P0                                                       |
| **Độ chín**       | B                                                        |

---

## §1. Mục đích

Liên kết tài khoản ngân hàng (API/ánh xạ TK KT) — bắt buộc trước MAIN-CF-01.

## §2. User story

> Là **KTT**, tôi muốn **thêm TK NH và kiểm tra kết nối**, để **CF dashboard hiển thị đúng số dư từng tài khoản**.

## §3. Điều kiện vào / Deep-link

| Từ          | Điều kiện  | Đến tiếp |
|-------------|------------|----------|
| CF-01 empty | Cấu hình   | CAS-101  |
| SET-SYS-03  | Link       | CAS-101  |
| Triển khai  | Sau SYS-03 | CAS-101  |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-A / T2 — Cấu hình nguồn dữ liệu: master list (tài khoản đã liên kết) + detail form (thêm/sửa) + [PRI Lưu] / [SEC Kiểm tra kết nối] / [Xóa gated QTV]. Phù hợp vì task = quản lý danh sách tài khoản NH với form chỉnh sửa; không phải dashboard (SDL-B) hay dialog (SDL-F/G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top / Bottom | [Lưu] [Hủy] (form context) | R06 |
| Z-WORK | Center | Master: danh sách tài khoản liên kết · Detail: form thêm/sửa | R07, R09, R18 |

### 4.3 Wireframe

```
┌─ Z-WORK: Master — Danh sách tài khoản liên kết ──────────────────────────┐
│ NH      | Số TK        | TK KT | Trạng thái | Đồng bộ cuối    | [Sửa][Xóa] │
├─ Z-WORK: Detail — Form thêm / sửa ──────────────────────────────────────────┤
│ Ngân hàng * | Số TK * | Tên chủ TK * | Mã API * | TK kế toán ánh xạ *      │
├─ Z-CMD ───────────────────────────────────────────────────────────────────┤
│ [Kiểm tra kết nối]  [Lưu]  [Hủy]                                          │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| accountList | Z-WORK | table | — | L | always; empty → EMPTY |
| editBtn | Z-WORK | [SEC] row action | — | S | per row |
| deleteBtn | Z-WORK | [DES] row action | — | S | QTV only; gated by confirm dialog |
| addAccountBtn | Z-WORK | [PRI] | — | S | opens empty form |
| bankName | Z-WORK | [▼] dropdown | ✓ | M | VCB, TCB, BIDV… |
| accountNumber | Z-WORK | [__] text | ✓ | M | 10–20 số; unique per DN |
| accountHolderName | Z-WORK | [__] text | ✓ | M | khớp sao kê |
| apiKey | Z-WORK | [__] password | ✓ | M | Open Banking |
| mappedLedgerAccount | Z-WORK | [▼] dropdown | ✓ | S | 1111, 1121… |
| connectionStatus | Z-WORK | badge | — | S | HOAT_DONG / LOI / CHUA_KET_NOI |
| lastSync | Z-WORK | datetime | — | S | readonly |
| testConnectionBtn | Z-CMD | [SEC] | — | M | validates before save (khuyến nghị) |
| saveBtn | Z-CMD | [PRI] | — | M | enabled when form valid (R36) |
| cancelBtn | Z-CMD | [Cancel] | — | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| addAccountBtn | click | open form | — | EDITING | CAS101_16 |
| editBtn | click | load row → form | — | EDITING | CAS101_15 |
| deleteBtn | click | confirm dialog | — | DELETE_CONFIRMING | CAS101_13 |
| testConnectionBtn | click | test connection | POST /settings/cf/accounts/test-connection | TESTING → EDITING | CAS101_11/18 |
| saveBtn | click | upsert | POST/PUT /settings/cf/accounts | SAVING → LOADED | CAS101_12 |
| cancelBtn | click | discard | — | LOADED | CAS101_14 |
| accountNumber | change | validate | unique-per-DN check | valid/invalid | CAS101_20 |

### 4.6 Exceptions

Không có exception — pattern SDL chuẩn, không có ngoại lệ layout.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| accountList | — | `BankAccountListDTO.accounts[]` |
| bankName / accountNumber / accountHolderName | — | `CreateBankAccountCommand.*` |
| apiKey | — | `CreateBankAccountCommand.maAPI` |
| mappedLedgerAccount | — | `CreateBankAccountCommand.taiKhoanKeToan` |
| connectionStatus / lastSync | — | `BankAccountDTO.trangThaiKetNoi / lanDongBoCuoi` |
| testConnectionBtn | — | `TestConnectionCommand` → `TestConnectionResult` |
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Bank account list | BankAccountVO[] | Connected bank accounts with GL mapping |
| So TK | BankAccountVO.accountNumber | 10-20 digits; unique per DN (BR-CAS-101-03) |
| TK ke toan anh xa | LedgerAccountVO | GL account mapping: 1111 (Tien mat VND), 1121 (Tien gui) |
| Trang thai ket noi | ConnectionStatus enum | HOAT_DONG / LOI / CHUA_KET_NOI |
| Lan dong bo cuoi | BankAccountVO.lastSync | Readonly; timestamp of last successful sync |
| Kiem tra ket noi | BR-CAS-101-02 | Test connection before first save (recommended) |
| Connection affects CAS-001 | domain §9 | Bank accounts drive cash feed in CAS-001 (ACC-001) |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Bank account list | accounts[] | BankAccountVO[] |
| So TK | accountNumber | BankAccountVO.accountNumber |


## §5. Trường & control

| Mã                | Nhãn VN        | Kiểu     | BB | Nguồn / Ghi chú |
|-------------------|----------------|----------|:--:|-----------------|
| `TenNganHang`     | Ngân hàng      | Dropdown | ✓  | VCB, TCB, BIDV… |
| `SoTaiKhoan`      | Số tài khoản   | Text     | ✓  | 10–20 số        |
| `TenChuTK`        | Tên chủ TK     | Text     | ✓  | Khớp sao kê     |
| `MaAPI`           | Mã kết nối API | Password | ✓  | Open Banking    |
| `TaiKhoanKeToan`  | TK KT ánh xạ   | Dropdown | ✓  | 1111, 1121…     |
| `TrangThaiKetNoi` | Trạng thái     | Badge    |    | Hoạt động/Lỗi   |
| `LanDongBoCuoi`   | Đồng bộ cuối   | Datetime |    | readonly        |

### 5.1 Table · Chart · Đa kỳ

N/A.

### 5.2 Quy tắc & validation

1. SoTaiKhoan unique per DN.
2. Phải test kết nối thành công trước Lưu lần đầu (khuyến nghị).
3. Ảnh hưởng MAIN-CF-01 tabs.

## §6. Hành động

| Nút                  | Kết quả        | Quyền    |
|----------------------|----------------|----------|
| **Kiểm tra kết nối** | Test API ✓/lỗi | KTT, QTV |
| **Lưu**              | Lưu cấu hình   | KTT, QTV |
| **Xóa liên kết**     | Modal xác nhận | QTV      |
| **Hủy**              | Discard form   | KTT      |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO

### 7b.1 Query DTO

```typescript
// GET /settings/cf/accounts
interface BankAccountQuery {
    organizationId?: string;
}
```

### 7b.2 Result DTO

```typescript
// BankAccountDTO — one linked bank account
interface BankAccountDTO {
    id: string;
    tenNganHang: string;       // Tên ngân hàng
    soTaiKhoan: string;        // Số tài khoản
    tenChuTK: string;          // Tên chủ TK
    taiKhoanKeToan: string;    // Ánh xạ TK kế toán (e.g. '1121')
    trangThaiKetNoi: ConnectionStatus; // 'HOAT_DONG' | 'LOI' | 'CHUA_KET_NOI'
    lanDongBoCuoi: string | null;  // ISO datetime, last sync
    createdAt: string;          // ISO datetime
    updatedAt: string;          // ISO datetime
}

type ConnectionStatus = 'HOAT_DONG' | 'LOI' | 'CHUA_KET_NOI';

// BankAccountListDTO
interface BankAccountListDTO {
    accounts: BankAccountDTO[];
}

// TestConnectionResult
interface TestConnectionResult {
    success: boolean;
    status: ConnectionStatus;
    errorMessage?: string;
    lastSync?: string;   // ISO datetime
}
```

### 7b.3 Command DTO

```typescript
// POST /settings/cf/accounts
interface CreateBankAccountCommand {
    tenNganHang: string;
    soTaiKhoan: string;        // unique per DN
    tenChuTK: string;
    maAPI?: string;           // Open Banking API key
    taiKhoanKeToan: string;    // e.g. '1111', '1121'
}

// PUT /settings/cf/accounts/{id}
interface UpdateBankAccountCommand {
    id: string;
    tenNganHang?: string;
    soTaiKhoan?: string;
    tenChuTK?: string;
    maAPI?: string;
    taiKhoanKeToan?: string;
}

// POST /settings/cf/accounts/test-connection
interface TestConnectionCommand {
    provider: string;   // e.g. 'VCB', 'TCB', 'BIDV'
    apiKey: string;
    accountNumber: string;
}

// DELETE /settings/cf/accounts/{id}
interface DeleteBankAccountCommand {
    id: string;
}
```

## §8. Empty / Error states

| State           | Copy VN                                |
|-----------------|----------------------------------------|
| Danh sách trống | *"Chưa liên kết tài khoản ngân hàng."* |
| API lỗi         | *"Kết nối thất bại: {chi tiết}"*       |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /settings/cf/accounts OK)──► LOADED
LOADED ──(Thêm / Sửa)──► EDITING ──(Kiểm tra kết nối)──► TESTING ──(OK/lỗi)──► EDITING
EDITING ──(Lưu)──► SAVING ──(OK)──► SAVED ──(toast)──► LOADED
                                              └─(lỗi)──► ERROR ──(retry)──► EDITING
EDITING ──(Hủy)──► LOADED (discard)
LOADED ──(Xóa)──► DELETE_CONFIRMING ──(confirm)──► DELETING ──(OK)──► LOADED
LOADING / SAVING / DELETING ──(API lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton list |
| `LOADING` | GET accounts in-flight | Skeleton |
| `LOADED` | BankAccountListDTO received | List + badges |
| `EDITING` | Thêm / Sửa | Form populated, [Lưu] gated by validation |
| `TESTING` | Kiểm tra kết nối | Spinner on [Kiểm tra kết nối] |
| `SAVING` | Lưu | Spinner on [Lưu], form locked |
| `SAVED` | Upsert OK | Success toast |
| `DELETE_CONFIRMING` | Xóa | Confirm dialog |
| `DELETING` | Confirm xóa | Delete in-flight |
| `ERROR` | API/network failure | Error banner + Retry |

## §36A Domain Traceability

> **Canonical traceability table** sourced from `domain/design.md` §6.1.

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Settings title | — | — | — | LOADED |
| 2 | accountList | table | Linked bank accounts | `BankAccountListDTO.accounts[]` | ALGO-CAS-013 | UC-SET-CF-01 | LOADED |
| 3 | addAccountBtn | button [PRI] | Add account | — | ALGO-CAS-013 | UC-SET-CF-01 | EDITING |
| 4 | editBtn | button [SEC] | Edit account | — | ALGO-CAS-014 | UC-SET-CF-01 | LOADED → EDITING |
| 5 | deleteBtn | button [DES] | Delete link | — | ALGO-CAS-015 | UC-SET-CF-01 | DELETE_CONFIRMING |
| 6 | bankName | dropdown | Bank provider | `CreateBankAccountCommand.tenNganHang` | ALGO-CAS-013 | UC-SET-CF-01 | EDITING |
| 7 | accountNumber | text input | Account number | `CreateBankAccountCommand.soTaiKhoan` | ALGO-CAS-013 | UC-SET-CF-01 | EDITING |
| 8 | accountHolderName | text input | Account holder | `CreateBankAccountCommand.tenChuTK` | ALGO-CAS-013 | UC-SET-CF-01 | EDITING |
| 9 | apiKey | password input | Open Banking key | `CreateBankAccountCommand.maAPI` | ALGO-CAS-013 | UC-SET-CF-01 | EDITING |
| 10 | mappedLedgerAccount | dropdown | Ledger account mapping | `CreateBankAccountCommand.taiKhoanKeToan` | ALGO-CAS-013 | UC-SET-CF-01 | EDITING |
| 11 | connectionStatus | badge | Connection status | `BankAccountDTO.trangThaiKetNoi` | ALGO-CAS-013 | — | LOADED |
| 12 | lastSync | datetime | Last sync | `BankAccountDTO.lanDongBoCuoi` | ALGO-CAS-013 | — | LOADED |
| 13 | testConnectionBtn | button [SEC] | Test connection | — | ALGO-CAS-016 | UC-SET-CF-01 | TESTING |
| 14 | saveBtn | button [PRI] | Save | — | ALGO-CAS-014 | UC-SET-CF-01 | SAVING |
| 15 | cancelBtn | button [Cancel] | Discard | — | — | — | EDITING |
| 16 | deleteConfirmDialog | dialog | Delete confirmation | — | ALGO-CAS-015 | — | DELETE_CONFIRMING |
| 17 | emptyState | empty state | No linked accounts | — | — | — | LOADED (empty) |
| 18 | connectionError | error text | Connection failure | `TestConnectionResult.errorMessage` | ALGO-CAS-016 | — | EDITING |
| 19 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 19 items. Status: PASS (≥10).**

## §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 19 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SET-CF-01 |
| 4 | §4 SDL Pattern Decision (SDL-A / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 10 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 20 keys `CAS101_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

---

## §12. Damodaran BC Mapping
---

## §12. Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-14 | CAS-101A domain concepts | CAS-101A UI items | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-14). Traceability per §10 §36A.

## §13. I18N keys

| Key | Label |
|---|---|
| CAS101_1 | Ngân hàng |
| CAS101_2 | Số tài khoản |
| CAS101_3 | Tên chủ TK |
| CAS101_4 | Mã kết nối API |
| CAS101_5 | TK KT ánh xạ |
| CAS101_6 | Trạng thái |
| CAS101_7 | Đồng bộ cuối |
| CAS101_8 | Hoạt động |
| CAS101_9 | Lỗi |
| CAS101_10 | Chưa kết nối |
| CAS101_11 | Kiểm tra kết nối |
| CAS101_12 | Lưu |
| CAS101_13 | Xóa liên kết |
| CAS101_14 | Hủy |
| CAS101_15 | Sửa |
| CAS101_16 | Thêm tài khoản |
| CAS101_17 | Danh sách tài khoản liên kết |
| CAS101_18 | Kết nối thất bại |
| CAS101_19 | Chưa liên kết tài khoản ngân hàng |
| CAS101_20 | Bắt buộc |

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của CAS-101A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `CAS101_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md)
- SYS-03: [SET-SYS-03.md](../SET-SYS-03/)
- DATA-03: [MAIN-DATA-03.md](../MAIN-DATA-03/)
- CF-01: [CAS-001](../001/a/SPEC.md) — tabs tài khoản NH (consumer)

### 14.1 UAT tối thiểu

| ID             | Given                 | When    | Then              |
|----------------|-----------------------|---------|-------------------|
| UAT-SETCF01-01 | Form hợp lệ + test OK | Lưu     | CF-01 hiện tab TK |
| UAT-SETCF01-02 | Số TK trùng           | Lưu     | Validation lỗi    |
| UAT-SETCF01-03 | Xóa TK                | Confirm | CF-01 mất tab     |

### 14.2 Cần bổ sung (review)

| # | Thiếu                        | Mức | Đề xuất    |
|---|------------------------------|:---:|------------|
| 1 | Open Banking provider matrix | P1  | product/14 |
