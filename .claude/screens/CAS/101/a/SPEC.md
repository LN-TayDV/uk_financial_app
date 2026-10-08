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

## 1. Mục đích (1–2 câu)

Liên kết tài khoản ngân hàng (API/ánh xạ TK KT) — bắt buộc trước MAIN-CF-01.

## 2. User story

> Là **KTT**, tôi muốn **thêm TK NH và kiểm tra kết nối**, để **CF dashboard hiển thị đúng số dư từng tài khoản**.

## 3. Điều kiện vào / Deep-link

| Từ          | Điều kiện  | Đến tiếp |
|-------------|------------|----------|
| CF-01 empty | Cấu hình   | CAS-101  |
| SET-SYS-03  | Link       | CAS-101  |
| Triển khai  | Sau SYS-03 | CAS-101  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Danh sách tài khoản liên kết ─────────────────────────────────────────────┐
│ NH      | Số TK        | TK KT | Trạng thái | Đồng bộ cuối    | [Sửa][Xóa] │
├──────────────────────────────────────────────────────────────────────────────┤
│ Form thêm / sửa                                                              │
│ Ngân hàng * | Số TK * | Tên chủ TK * | Mã API * | TK kế toán ánh xạ *        │
│ [Kiểm tra kết nối]  [Lưu]  [Hủy]                                             │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                | Nhãn VN        | Kiểu     | BB | Nguồn / Ghi chú |
|-------------------|----------------|----------|:--:|-----------------|
| `TenNganHang`     | Ngân hàng      | Dropdown | ✓  | VCB, TCB, BIDV… |
| `SoTaiKhoan`      | Số tài khoản   | Text     | ✓  | 10–20 số        |
| `TenChuTK`        | Tên chủ TK     | Text     | ✓  | Khớp sao kê     |
| `MaAPI`           | Mã kết nối API | Password | ✓  | Open Banking    |
| `TaiKhoanKeToan`  | TK KT ánh xạ   | Dropdown | ✓  | 1111, 1121…     |
| `TrangThaiKetNoi` | Trạng thái     | Badge    |    | Hoạt động/Lỗi   |
| `LanDongBoCuoi`   | Đồng bộ cuối   | Datetime |    | readonly        |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. API / DTO

### 7.1 Query DTO

```typescript
// GET /settings/cf/accounts
interface BankAccountQuery {
    organizationId?: string;
}
```

### 7.2 Result DTO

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

### 7.3 Command DTO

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

### 7.4 Actions

| Nút                  | Kết quả        | Quyền    |
|----------------------|----------------|----------|
| **Kiểm tra kết nối** | Test API ✓/lỗi | KTT, QTV |
| **Lưu**              | Lưu cấu hình   | KTT, QTV |
| **Xóa liên kết**     | Modal xác nhận | QTV      |
| **Hủy**              | Discard form   | KTT      |

## 8. Quy tắc & validation

1. SoTaiKhoan unique per DN.
2. Phải test kết nối thành công trước Lưu lần đầu (khuyến nghị).
3. Ảnh hưởng MAIN-CF-01 tabs.

## 9. API / dữ liệu

| Method  | Resource                                |
|---------|-----------------------------------------|
| GET/PUT | `/settings/cf/accounts`                 |
| POST    | `/settings/cf/accounts/test-connection` |
| DELETE  | `/settings/cf/accounts/{id}`            |

## 10. Empty / Error / Stale

| State           | Copy VN                                |
|-----------------|----------------------------------------|
| Danh sách trống | *"Chưa liên kết tài khoản ngân hàng."* |
| API lỗi         | *"Kết nối thất bại: {chi tiết}"*       |

## 11. UAT tối thiểu

| ID             | Given                 | When    | Then              |
|----------------|-----------------------|---------|-------------------|
| UAT-SETCF01-01 | Form hợp lệ + test OK | Lưu     | CF-01 hiện tab TK |
| UAT-SETCF01-02 | Số TK trùng           | Lưu     | Validation lỗi    |
| UAT-SETCF01-03 | Xóa TK                | Confirm | CF-01 mất tab     |

## 12. Cần bổ sung? (review)

| # | Thiếu                        | Mức | Đề xuất    |
|---|------------------------------|:---:|------------|
| 1 | Open Banking provider matrix | P1  | product/14 |

## 14. Liên kết

- Parent: [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md)
- SYS-03: [SET-SYS-03.md](../SET-SYS-03/)
- DATA-03: [MAIN-DATA-03.md](../MAIN-DATA-03/)

## §13 I18N Keys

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
