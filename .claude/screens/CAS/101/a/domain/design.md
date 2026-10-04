# CAS-101 — Domain Design

**Screen:** Cấu hình Nguồn dữ liệu Dòng tiền
**Bounded Context:** Cash Flow (CF) — Settings sub-domain
**Parent screen:** 01-phan-he-dong-tien.md
**Damodaran Refs:** BC-14 (bank account as primary cash position source)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `TenNganHang` | Ngân hàng | ValueObject | Tên ngân hàng. Dropdown: VCB, TCB, BIDV, VietinBank, ACB, VPBank. Không hardcode — load từ SET-SYS-03 |
| `SoTaiKhoan` | Số tài khoản | ValueObject | Số TK NH, 10-20 chữ số. Unique per DN. Dùng làm accountId trong CF-01 |
| `TenChuTK` | Tên chủ TK | ValueObject | Tên chủ tài khoản — phải khớp với tên trên sao kê NH |
| `MaAPI` | Mã kết nối API | ValueObject | API key/token Open Banking. Masked display. Lưu encrypted trong backend |
| `TaiKhoanKeToan` | TK KT ánh xạ | ValueObject | Tài khoản kế toán tương ứng: 1111 (Tiền mặt VND), 1121 (Tiền gửi NH). Ánh xạ TK NH → TK KT để đối chiếu BCTC |
| `TrangThaiKetNoi` | Trạng thái kết nối | ValueObject | `HOAT_DONG` (xanh), `LOI` (đỏ), `DANG_KIEM_TRA` (vàng) |
| `LanDongBoCuoi` | Đồng bộ cuối | ValueObject | Timestamp đồng bộ cuối cùng. Nếu > 24h → badge Stale trên CF-01 |
| `accountId` | Mã TK trong hệ thống | ValueObject | UUID/ID nội bộ của liên kết TK NH |

---

## Use Cases

### UC-CF-111: Liên kết tài khoản ngân hàng
- **Actor:** KTT, QTV
- **Trigger:** Bấm "Thêm" hoặc submit form thêm/sửa
- **Preconditions:** SYS-03 đã cấu hình; user có quyền QTV
- **Flow:**
  1. Validate: SoTaiKhoan chưa tồn tại trong danh sách liên kết của DN này
  2. Validate: MaAPI hợp lệ (format provider-specific)
  3. Gọi POST `/settings/cf/accounts/test-connection` → kiểm tra API
  4. Nếu test OK → save account mapping
  5. Lưu TaiKhoanKeToan ánh xạ
  6. Trigger `BankAccountLinked` event → CF-01 thêm tab mới
- **Postconditions:** CF-01 hiển thị tab TK mới; DATA-03 có TK trong dropdown

### UC-CF-112: Kiểm tra kết nối
- **Actor:** KTT, QTV
- **Trigger:** Bấm "Kiểm tra kết nối"
- **Preconditions:** Form có MaAPI đã nhập
- **Flow:**
  1. Gọi POST `/settings/cf/accounts/test-connection` với MaAPI
  2. Backend gọi Open Banking API provider với token
  3. Nếu response 200 + balance data → TrangThaiKetNoi = HOAT_DONG
  4. Nếu lỗi → TrangThaiKetNoi = LOI, hiển thị chi tiết lỗi
- **Postconditions:** TrangThaiKetNoi updated; lỗi hiển thị nếu có

### UC-CF-113: Xóa liên kết tài khoản
- **Actor:** QTV
- **Trigger:** Bấm "Xóa" + confirm modal
- **Preconditions:** Có ít nhất 1 TK đang liên kết
- **Flow:**
  1. Confirm modal: "Xóa liên kết {TenNganHang} {SoTaiKhoan}?"
  2. Gọi DELETE `/settings/cf/accounts/{id}`
  3. Trigger `BankAccountUnlinked` event
- **Postconditions:** CF-01 mất tab TK; DATA-03 không còn TK trong danh sách

---

## Key Calculations / Business Rules

### Validation Rules

**Số tài khoản unique:**
```
NOT EXISTS(account WHERE account.organizationId = currentOrg AND account.soTaiKhoan = input.SoTaiKhoan)
→ Error: "Số tài khoản đã được liên kết"
```

**Định dạng số TK:**
```
LEN(SoTaiKhoan) ∈ [10, 20] AND SoTaiKhoan ∈ digits only
→ Error: "Số tài khoản phải từ 10-20 chữ số"
```

### Ánh xạ TK NH → TK KT

| TaiKhoanKeToan | Nhãn | BCTC Sheet | Dòng |
|---|---|---|---|
| 1111 | Tiền mặt VND | B01 | 111 |
| 1121 | Tiền gửi ngân hàng | B01 | 112 |

**Quy tắc đồng bộ:**
- LanDongBoCuoi refresh mỗi khi: feed chạy thành công, import DATA-03 thành công
- Nếu LanDongBoCuoi > 48h → CF-01 hiển thị badge "Stale" trên tab TK đó

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `BankAccountLinked` | Save new account | CF-01 (add tab), DATA-01 (NH cell), DATA-03 |
| `BankAccountUpdated` | Edit existing account | CF-01, DATA-03 |
| `BankAccountUnlinked` | Delete account | CF-01 (remove tab), DATA-01, DATA-03 |
| `BankConnectionTested` | Test API connection | CAS-101 (update TrangThaiKetNoi) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/settings/cf/accounts` | `BankAccountDTO[]` |
| PUT | `/settings/cf/accounts` | `UpdateBankAccountCommand` → `BankAccountDTO[]` |
| POST | `/settings/cf/accounts/test-connection` | `TestConnectionCommand` → `TestConnectionResult` |
| DELETE | `/settings/cf/accounts/{id}` | `DeleteResult` |

```typescript
interface BankAccountDTO {
  id: string
  tenNganHang: string
  soTaiKhoan: string
  tenChuTK: string
  taiKhoanKeToan: string
  trangThaiKetNoi: 'HOAT_DONG' | 'LOI' | 'DANG_KIEM_TRA'
  lanDongBoCuoi: string | null
  createdAt: string
  updatedAt: string
}

interface TestConnectionCommand {
  provider: string
  apiKey: string
  accountNumber: string
}

interface TestConnectionResult {
  success: boolean
  status: 'HOAT_DONG' | 'LOI'
  errorMessage?: string
  lastSync?: string
}
```
