# CAS-001 — Domain Design

**Screen:** Bảng điều khiển Dòng tiền
**Bounded Context:** Cash Flow (CF) — Transactional sub-domain
**Parent screen:** 01-phan-he-dong-tien.md
**Damodaran Refs:** BC-14 (Portfolio NAV / liquidity position)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `TaiKhoanNH` | Tài khoản NH | ValueObject | Ngân hàng + số TK được liên kết, ánh xạ tới TK kế toán 1111/1121 |
| `BoLocTienTe` | Loại tiền | ValueObject | Filter tiền tệ: VND (default), USD, EUR; ảnh hưởng đơn vị hiển thị |
| `TongSoDuKhaDung` | Tổng số dư KĐ | ValueObject | Tổng Σ số dư khả dụng của tất cả TK NH liên kết tại asOf cuối cùng |
| `DongTienThuanLuyKe` | DT thuần LK | ValueObject | Tổng thu - tổng chi trong khoảng thời gian chọn |
| `HeSoThanhToanNhanh` | HS thanh toán nhanh | ValueObject | (Tài sản lưu động - Hàng tồn kho) / Nợ ngắn hạn. Sourced from BCTC |
| `HeSoTienMat` | HS tiền mặt | ValueObject | Tiền và tương đương tiền / Nợ ngắn hạn. Reflects immediate liquidity |
| `NgayGiaoDich` | Ngày GD | ValueObject | Ngày giao dịch phát sinh trên sao kê NH |
| `NoiDungGD` | Nội dung | ValueObject | Mô tả giao dịch (nội dung trên sao kê) |
| `SoDuSauGD` | Số dư sau GD | ValueObject | Số dư sau mỗi giao dịch = số dư trước + thu - chi |
| `NguonSo` | Nguồn số | ValueObject | Badge: Import (file CSV/JSON) hoặc Feed (Open Banking API). Xác định data lineage |
| `accountId` | Mã tài khoản | ValueObject | Identifier của TK NH trong hệ thống |
| `TyLePhanBo` | Tỷ lệ phân bổ | ValueObject | % số dư mỗi TK / Tổng số dư. Dùng cho donut chart |

---

## Use Cases

### UC-CF-001: Xem vị thế thanh khoản
- **Actor:** CFO, KTT, GD
- **Trigger:** Mở màn, click tab TK NH, thay đổi bộ lọc ngày
- **Preconditions:** Đã SET-CF-01 (ít nhất 1 TK NH liên kết)
- **Flow:**
  1. Hệ thống load danh sách TK NH + số dư từ `/cf/position/summary`
  2. Hệ thống load giao dịch theo khoảng thời gian (mặc định -30 ngày)
  3. Tính tổng số dư khả dụng = Σ(SoDuKhaDung mỗi TK)
  4. Tính DT thuần LK = Σ(SoTienThu - SoTienChi) trong dải
  5. Tính Hệ số thanh toán nhanh từ BCTC cùng kỳ (BC-3)
- **Postconditions:** Hiển thị donut phân bổ + cột Thu/Chi theo tuần + grid 20 dòng/trang

### UC-CF-002: Làm mới số dư
- **Actor:** CFO, KTT
- **Trigger:** Bấm "Làm mới số dư"
- **Preconditions:** Có ít nhất 1 TK NH đã liên kết
- **Flow:**
  1. Gọi POST `/cf/position/refresh` — trigger feed hoặc import latest statement
  2. Backend fetch từ Open Banking API hoặc parse import file mới nhất
  3. Tính lại tổng số dư và update DATA-01 matrix cell NH
  4. Nếu lệch BCTC > ngưỡng → banner vàng
  5. Nếu lỗi feed → banner vàng với chi tiết lỗi
- **Postconditions:** Số dư updated; domain event `CashPositionRefreshed` published; HOME KPI cập nhật

### UC-CF-003: Xuất dữ liệu thanh khoản
- **Actor:** CFO, KTT
- **Trigger:** Bấm "Xuất Excel"
- **Preconditions:** Grid có dữ liệu
- **Flow:**
  1. FE gọi GET `/cf/position` với filter hiện tại
  2. Backend trả về rows giao dịch + summary
  3. FE generate .xlsx với columns: Ngày GD, Nội dung, Thu, Chi, Số dư, Nguồn
- **Postconditions:** File .xlsx download về client

---

## Key Calculations / Business Rules

### BC-14: Liquidity Ratios (Sourced from BCTC — BC-3)

**Hệ số thanh toán nhanh (Quick Ratio):**
```
HeSoThanhToanNhanh = (TaiSanLuongDong - HangTonKho) / NoNganHan
```
- Inputs: TS lưu động (B01 dòng `112`), Hàng tồn kho (B01 dòng `152`), Nợ ngắn hạn (B01 dòng `311`)
- Đơn vị: lần

**Hệ số tiền mặt (Cash Ratio):**
```
HeSoTienMat = (TienMat + TienGuiNganHan) / NoNganHan
```
- Inputs: Tiền mặt (B01 dòng `111`), Tiền gửi ngân hàng (B01 dòng `112`), Nợ ngắn hạn (B01 dòng `311`)
- Đơn vị: lần

**Tổng số dư khả dụng:**
```
TongSoDuKhaDung = Σ(accountId ∈ LinkedBankAccounts) SoDuHienTai(accountId)
```
- Số dư khả dụng = số dư tài khoản trừ tiền đang chờ xử lý (pending)
- Không khớp sổ kế toán 112 — chỉ phản ánh thanh khoản ngân hàng

**Quy tắc làm mới:**
- `TuNgay` mặc định: hôm nay - 30 ngày
- `DenNgay` mặc định: hôm nay
- `TuNgay` ≤ `DenNgay` ≤ hôm nay (validation rule)
- Stale: nếu `asOf` > 2 ngày → ô NH trên DATA-01 matrix hiển thị badge Stale

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `CashPositionRefreshed` | POST `/cf/position/refresh` | DATA-01 (NH cell), HOME (KPI widget), CF-02 (opening balance) |
| `CashPositionImported` | Import CSV/JSON via DATA-03 | DATA-01, CF-01 |
| `BankAccountLinked` | SET-CF-01 save | CF-01 (adds tab), DATA-01 |
| `BankAccountUnlinked` | SET-CF-01 delete | CF-01 (removes tab) |
| `LiquidityRatiosComputed` | CF-01 load with BCTC available | HOME (KPI), CFN-002 (covenant) |

---

## API Contract

| Method | Resource | DTO | Notes |
|--------|----------|-----|-------|
| GET | `/cf/position` | `CashPositionQuery` → `CashPositionResponse[]` | ?accountId=, from=, to= |
| GET | `/cf/position/summary` | `CashSummaryDTO` | Tổng số dư, DT thuần, hệ số thanh toán |
| POST | `/cf/position/refresh` | `RefreshCommand` → `RefreshResult` | Trigger feed hoặc re-import |
| GET | `/cf/transactions` | `TransactionQuery` → `TransactionDTO[]` | Grid pagination: page, size |

```typescript
interface CashSummaryDTO {
  totalAvailable: number          // Tổng số dư KĐ (VND)
  netCashFlow: number            // DT thuần LK trong dải
  quickRatio: number             // Hệ số thanh toán nhanh (lần)
  cashRatio: number              // Hệ số tiền mặt (lần)
  asOf: string                  // ISO date số dư cuối
}

interface CashPositionQuery {
  accountId?: string
  from: string                  // yyyy-MM-dd
  to: string                  // yyyy-MM-dd
  currency?: string            // VND (default), USD, EUR
}

interface TransactionDTO {
  transactionId: string
  accountId: string
  transactionDate: string       // yyyy-MM-dd
  description: string           // NoiDungGD
  inflow: number               // SoTienThu
  outflow: number              // SoTienChi
  balanceAfter: number         // SoDuSauGD
  source: 'IMPORT' | 'FEED'  // NguonSo
}
```
