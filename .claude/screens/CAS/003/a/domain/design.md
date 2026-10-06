# CAS-003 — Domain Design

**Screen:** Báo cáo Lưu chuyển Tiền tệ (B03)
**Bounded Context:** Cash Flow (CF) — Reporting sub-domain
**Parent screen:** 01-phan-he-dong-tien.md
**Damodaran Refs:** BC-14 (Cash Flow Statement); VAS 24 (QĐ 100/2005/QĐ-BTC) standard format

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `KyBaoCao` | Kỳ báo cáo | ValueObject | Kỳ được chọn làm kỳ neo (anchor) cho waterfall chart và xuất PDF. Quý hoặc Năm |
| `PhuongPhap` | Phương pháp | ValueObject | TT (Trực tiếp) hoặc GT (Gián tiếp). VAS 24 cho phép cả hai |
| `CheDoKeToan` | Chế độ kế toán | ValueObject | Thông tư 133/2016/TT-BTC (active) hoặc Thông tư 200/2014/TT-BTC (superseded). Cấu hình từ SET-SYS-01 |
| `DongTienKD` | Dòng tiền hoạt động | ValueObject | Nhóm I trong B03. Phương pháp GT bắt đầu từ LNST và điều chỉnh các khoản phi tiền tệ |
| `DT` | Dòng tiền từ hoạt động đầu tư | ValueObject | Nhóm II. Mua sắm TSCĐ, thanh lý, đầu tư tài chính |
| `TC` | Dòng tiền từ hoạt động tài chính | ValueObject | Nhóm III. Vay nợ, trả nợ, cổ tức, tăng vốn |
| `TienDauKy` | Tiền đầu kỳ | ValueObject | Số dư tiền (111+112) đầu kỳ báo cáo. Cross-check với B01 cùng kỳ |
| `TienCuoiKy` | Tiền cuối kỳ | ValueObject | Số dư tiền (111+112) cuối kỳ báo cáo. **Phải =** SoDuHienTai(cùng kỳ) trên CF-01 |
| `ViewMode` | Chế độ hiển thị | ValueObject | **`RANGE_5Y`** (default): 5 cột năm × dòng B03. **`FILING_2COL`**: 2 cột (Năm nay | Năm trước) |
| `DongTienThuan` | Dòng tiền thuần | ValueObject | Tổng I + II + III = TienCuoiKy - TienDauKy |
| `MucLoiNhuanKeToan` | Mức lợi nhuận kế toán | ValueObject | LNST từ B02. Điểm khởi đầu phương pháp gián tiếp |

---

## Use Cases

### UC-CF-031: Xem B03 theo dải 5 năm
- **Actor:** CFO, KTT
- **Trigger:** Mở màn (default), đổi ViewMode → RANGE_5Y
- **Preconditions:** Đã import BCTC B03 cho ít nhất 1 năm; Chế độ kế toán đã cấu hình SET-SYS-01
- **Flow:**
  1. Xác định 5 năm kết thúc tại năm của KyBaoCao (VD: KyBaoCao=2026-Q2 → năm: 2022, 2023, 2024, 2025, 2026)
  2. Với mỗi năm: fetch B03 từ DATA-02/06
  3. Vẽ bảng: hàng = dòng B03 (I, II, III + tiền đầu/cuối), cột = 5 năm
  4. Cột năm nào thiếu B03 → hiển thị trống + badge "Thiếu" + deep-link DATA-02/06
  5. Vẽ line chart: series `cf.b03.cash_end` = TienCuoiKy theo 5 năm
  6. Waterfall chart cho kỳ neo
- **Postconditions:** Bảng 5 cột năm + line 5 năm + waterfall kỳ neo hiển thị

### UC-CF-032: Xuất B03 theo mẫu nộp (2 cột)
- **Actor:** CFO, KTT
- **Trigger:** Bấm "Xuất PDF" hoặc "Tạo báo cáo"
- **Preconditions:** Có B03 cho Năm nay và Năm trước
- **Flow:**
  1. Luôn render FILING_2COL cho KyBaoCao đang chọn — không phụ thuộc UI đang ở RANGE_5Y
  2. Fetch B03 Năm nay và Năm trước cùng grain (Q hoặc Y)
  3. Header DN từ SET-SYS-01 (tên DN, MST, địa chỉ)
  4. Render PDF với 2 cột theo layout mẫu B03 VAS 24
- **Postconditions:** PDF tải về với 2 cột chuẩn mẫu B03

### UC-CF-033: Validate đối chiếu B03 vs CF-01
- **Actor:** CFO, KTT
- **Trigger:** Tự động khi load B03 hoặc bấm "Đối chiếu CF-01"
- **Preconditions:** Có B03 kỳ neo và số dư CF-01 cùng kỳ
- **Flow:**
  1. Lấy TienCuoiKy từ B03 kỳ neo
  2. Lấy SoDuHienTai từ CF-01 cùng kỳ (tổng TK NH)
  3. So sánh: nếu |TienCuoiKy - SoDuHienTai| > ngưỡng → cảnh báo đỏ
- **Postconditions:** Cảnh báo đỏ hiển thị nếu lệch

---

## Key Calculations / Business Rules

### Phương pháp Gián tiếp (GT) — VAS 24 chuẩn

**Dòng tiền hoạt động (Nhóm I):**
```
Lợi nhuận trước thuế (B02)
±  Điều chỉnh các khoản:
    + Khấu hao TSCĐ (B03 dòng "Khấu hao")
    ±  Lãi/lỗ chênh lệch tỷ giá chưa thực hiện
    ±  Lãi/lỗ từ hoạt động đầu tư
    ±  Chi phí lãi vay
    ±  Thay đổi vốn lưu động:
        - Tăng (-) / Giảm (+) các khoản phải thu
        - Tăng (+) / Giảm (-) các khoản phải trả
        - Tăng (+) / Giảm (-) hàng tồn kho
= Dòng tiền thuần từ HĐKD (I)
```

**Đối chiếu:**
```
TienCuoiKy = TienDauKy + I + II + III
DongTienThuan = I + II + III
TienCuoiKy(B03) PHẢI = SoDuHienTai(CF-01, cùng kỳ)
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `B03Imported` | Import B03 vào DATA-02 | DATA-01 (BCTC cell), CF-01 (reconciliation) |
| `B03CrossChecked` | Compare TienCuoiKy vs CF-01 balance | CF-03 (reconciliation alert), DATA-01 |
| `B03Exported` | Xuất PDF | Audit log, GOV-001 (certification source) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/cf/b03` | `B03Query` → `B03FilingDTO` | FILING_2COL payload |
| GET | `/cf/b03/range` | `B03RangeQuery` → `B03RangeDTO` | Matrix dòng × 5 năm |
| POST | `/cf/b03/generate` | `B03GenerateCommand` | Tính GT từ B02/B01 |
| GET | `/cf/b03/export/pdf` | `B03ExportQuery` → PDF binary | Luôn 2 cột |

```typescript
interface B03FilingDTO {
  periodId: string
  method: 'TT' | 'GT'
  accountingStandard: string
  header: { companyName: string; taxId: string; address: string }
  rows: B03RowDTO[]
  cashBeginning: number
  cashEnding: number
  priorYear: { periodId: string; rows: B03RowDTO[]; cashEnding: number }
}

interface B03RowDTO {
  group: 'I' | 'II' | 'III'
  code: string
  label: string
  currentYear: number | null
  priorYear: number | null
  isTotal: boolean
}
```
