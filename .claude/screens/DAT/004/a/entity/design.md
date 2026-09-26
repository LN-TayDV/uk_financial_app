# Entity — DAT-004

**Screen:** DAT-004 — Công nợ mở (Phải thu / Phải trả)

## Entity List

| Entity         | Type        | Fields              |
|----------------|-------------|---------------------|
| `invoiceId`    | ValueObject | Mã hóa đơn          |
| `DoiTac`       | ValueObject | Đối tác (KH/NCC)    |
| `NgayPhatHanh` | ValueObject | Ngày phát hành      |
| `HanThanhToan` | ValueObject | Hạn thanh toán      |
| `SoTienGoc`    | ValueObject | Số tiền gốc         |
| `SoTienConNo`  | ValueObject | Còn nợ              |
| `QuaHanNgay`   | ValueObject | Quá hạn (ngày)      |
| `bucket_id`    | ValueObject | Bucket              |
| `Loai`         | ValueObject | Phải thu / Phải trả |
| `asOf`         | ValueObject | Ngày snapshot       |

## Relationships

_Khai báo sau khi hoàn thiện SPEC §1._

## Validation

_Khai báo sau._
