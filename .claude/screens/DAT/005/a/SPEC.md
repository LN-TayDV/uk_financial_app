# DAT-005 — Giả định vận hành phục vụ dự báo

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Main                                             |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Drivers dự báo                   |
| **Persona chính** | KTT, CFO                                         |
| **Priority MVP**  | P1                                               |
| **Độ chín**       | B                                                |

---

## 1. Mục đích (1–2 câu)

Nguồn *Chi chắc / Thu chắc* bổ sung ngoài AR/AP: lịch trả nợ vay và chi định kỳ — feed MAIN-CF-02 theo schema import
SSOT.

## 2. User story

> Là **CFO**, tôi muốn **import/nhập lịch vay và chi cố định**, để **dự báo dòng tiền 13 tuần không chỉ dựa trên công nợ
mở**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện            | Đến tiếp |
|---------|----------------------|----------|
| DATA-01 | CF-02 pack thiếu Vay | DATA-05  |
| CF-02   | Thiếu driver         | DATA-05  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Tab: [Lịch vay] [Chi định kỳ]  [Tải mẫu JSON] [Import] [Thêm dòng] [Publish] ─┐
│ Validate: V-DRV-01…04 · số dòng lỗi                                             │
├─ Grid theo tab ─────────────────────────────────────────────────────────────────┤
├─ Preview 13W: Tổng chi chắc | Từ vay | Từ định kỳ | bar theo tuần ──────────────┤
└─ [Xem trên CF-02] ──────────────────────────────────────────────────────────────┘
```

*Wire khóa theo mock HTML + schema IMPORT §6.*

## 5. Trường & control

| Mã           | Nhãn VN          | Kiểu | BB | Nguồn / Ghi chú            |
|--------------|------------------|------|:--:|----------------------------|
| `loanId`     | Hợp đồng vay     | Text | ✓  | Tab A · unique với dueDate |
| `bankName`   | Ngân hàng        | Text | ✓  |                            |
| `dueDate`    | Ngày đến hạn     | Date | ✓  | `yyyy-MM-dd`               |
| `principal`  | Gốc              | Tiền | ✓  | VND                        |
| `interest`   | Lãi              | Tiền | ✓  | Có thể 0                   |
| `status`     | Trạng thái       | Enum | ✓  | `Due` \| `Paid`            |
| `name`       | Tên khoản chi    | Text | ✓  | Tab B                      |
| `amount`     | Số tiền          | Tiền | ✓  |                            |
| `dayOfMonth` | Ngày trong tháng | Số   | ✓  | 1–28                       |
| `active`     | Bật/tắt          | Bool | ✓  |                            |
| `currency`   | Tiền tệ          | Text | ✓  | VND (meta)                 |

## 6. Table · Chart · Đa kỳ

|                 | Giá trị                                   |
|-----------------|-------------------------------------------|
| AnalysisMode    | Preview calendar 13W (grain W)            |
| Grain · Horizon | D theo dueDate; M cho recurring           |
| Bảng            | 2 grid tab                                |
| Chart           | Bar chi chắc 13 tuần                      |
| series_id       | `cf.forecast.committed_out` (sau publish) |
| TC-01…05        | N/A trên DATA; CF-02 sau feed             |

## 7. API / DTO

| Method | Resource                          | DTO                                      |
|--------|-----------------------------------|------------------------------------------|
| GET    | `/data/drivers/loans`             | → `LoanDriverDTO[]`                      |
| GET    | `/data/drivers/recurring`         | → `RecurringDriverDTO[]`                 |
| POST   | `/data/drivers/import`            | `ImportDriverCommand`                    |
| PUT    | `/data/drivers/loans`             | `UpdateLoanCommand`                      |
| PUT    | `/data/drivers/recurring`         | `UpdateRecurringCommand`                 |
| POST   | `/data/drivers/publish-draft`     | `PublishDraftCommand`                    |
| GET    | `/data/drivers/preview-13w?asOf=` | → `Preview13WDTO`                        |

### 7.1 Request DTO

```typescript
interface DriverQuery {
    type: 'LOAN' | 'RECURRING';
}

interface Preview13WQuery {
    asOf: string;
}

interface ImportDriverCommand {
    fileContent: string;
    fileType: 'JSON' | 'EXCEL';
}

interface UpdateLoanCommand {
    loanId: string;
    status: 'Due' | 'Paid';
}

interface UpdateRecurringCommand {
    name: string;
    active: boolean;
}

interface PublishDraftCommand {
    driverId?: string;
}
```

### 7.2 Result DTO

```typescript
interface LoanDriverDTO {
    loanId: string;
    bankName: string;
    dueDate: string;
    principal: number;
    interest: number;
    status: 'Due' | 'Paid';
}

interface RecurringDriverDTO {
    name: string;
    amount: number;
    dayOfMonth: number;
    active: boolean;
}

interface Preview13WDTO {
    weeks: { week: string; totalChiChan: number; tuVay: number; tuDinhKy: number }[];
    totalChiChan: number;
    tuVay: number;
    tuDinhKy: number;
}

interface DriverSummaryDTO {
    driverId: string;
    type: 'LOAN' | 'RECURRING';
    itemCount: number;
    preview13w: Preview13WDTO;
}
```

### 7.3 Enums

| Enum          | Values                          |
|---------------|---------------------------------|
| `DriverType`  | `LOAN` (Lịch vay), `RECURRING` (Chi định kỳ) |
| `LoanStatus`  | `Due`, `Paid`                   |
| `CertificationStatus` | `DRAFT` (Nháp), `CERTIFIED` (Đã chốt) |

## 8. Hành động

| Nút                      | Kết quả            | Quyền    |
|--------------------------|--------------------|----------|
| **Tải mẫu**              | `cf_drivers.json`  | KTT      |
| **Import**               | Validate V-DRV-*   | KTT, QTV |
| **Thêm dòng**            | Row mới            | KTT, CFO |
| **Publish nháp drivers** | DATA-01 pack CF-02 | KTT      |
| **Xem trên CF-02**       | Deep-link forecast | CFO      |

## 9. Quy tắc & validation

1. `dueDate` quá khứ + `status=Due` → **warn** (không block publish).
2. `dayOfMonth` ∈ [1, 28].
3. Unique (`loanId`, `dueDate`); unique `name` trong recurring active.
4. Feed → CF-02 cột Chi chắc (gốc+lãi Due trong horizon + recurring active).
5. `Paid` không đưa vào preview 13W.

## 9. API / dữ liệu

| Method | Resource                          |
|--------|-----------------------------------|
| GET    | `/data/drivers/loans`             |
| GET    | `/data/drivers/recurring`         |
| POST   | `/data/drivers/import`            |
| POST   | `/data/drivers/publish-draft`     |
| GET    | `/data/drivers/preview-13w?asOf=` |

Schema + sample: [IMPORT-SCHEMAS §6](../../../ba-prototype/mock/IMPORT-SCHEMAS.md) · [
`cf_drivers.json`](../../../ba-prototype/mock/samples/cf_drivers.json).

## 10. Empty / Error / Stale

| State                | Copy VN                                                         |
|----------------------|-----------------------------------------------------------------|
| Chưa có driver       | *"Chưa có lịch vay/chi định kỳ — CF-02 có thể thiếu chi chắc."* |
| Import lỗi           | *"{n} dòng lỗi — [Xuất lỗi] / xem V-DRV."*                      |
| Trùng loanId+dueDate | *"Dòng trùng — kiểm tra lại."*                                  |

## 11. UAT tối thiểu

| ID            | Given                    | When             | Then                     |
|---------------|--------------------------|------------------|--------------------------|
| UAT-DATA05-01 | Sample `cf_drivers.json` | Import + Publish | DATA-01 CF-02 Vay = Đủ   |
| UAT-DATA05-02 | Chi lương ngày 5         | CF-02            | Xuất hiện tuần tương ứng |
| UAT-DATA05-03 | status=Paid              | Preview 13W      | Không cộng vào tổng      |
| UAT-DATA05-04 | dayOfMonth=31            | Import           | Lỗi V-DRV-03             |

## 12. Cần bổ sung? (review)

| # | Thiếu                        | Mức | Đề xuất                    |
|---|------------------------------|:---:|----------------------------|
| 1 | Thu chắc / lịch thu ngoài AR | P1  | Mở rộng schema `inflows[]` |
| 2 | Multi-currency drivers       | Out | MVP VND only               |

**Đã đóng:** Schema import + sample + wire preview 13W (G2 dư).

## 13. I18N Keys

| Key | Label |
|---|---|
| DAT005_1 | Lịch vay |
| DAT005_2 | Chi định kỳ |
| DAT005_3 | Tải mẫu JSON |
|DAT005_4|Nhập|
| DAT005_5 | Thêm dòng |
| DAT005_6 | Publish |
| DAT005_7 | Hợp đồng vay |
| DAT005_8 | Ngân hàng |
| DAT005_9 | Ngày đến hạn |
| DAT005_10 | Gốc |
| DAT005_11 | Lãi |
| DAT005_12 | Trạng thái |
| DAT005_13 | Tên khoản chi |
| DAT005_14 | Số tiền |
| DAT005_15 | Ngày trong tháng |
| DAT005_16 | Bật/tắt |
| DAT005_17 | Tiền tệ |
| DAT005_18 | Tổng chi chắc |
| DAT005_19 | Từ vay |
| DAT005_20 | Từ định kỳ |
| DAT005_21 | Chưa có driver |
|DAT005_22|Nhập lỗi|
| DAT005_23 | Trùng loanId |

## 14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- CF-02: [MAIN-CF-02](../MAIN-CF-02/)
- Schema: [IMPORT-SCHEMAS](../../../ba-prototype/mock/IMPORT-SCHEMAS.md)
