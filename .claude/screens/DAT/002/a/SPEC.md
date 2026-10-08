# DAT-002 — Bộ BCTC (B01 / B02 / B03)

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Main                                             |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Bộ BCTC                          |
| **Persona chính** | KTT, QTV                                         |
| **Priority MVP**  | P0                                               |
| **Độ chín**       | A                                                |

---

## 1. Mục đích (1–2 câu)

Quản lý bộ chỉ tiêu BCTC theo kỳ dùng cho mô hình phân tích — import, validate, publish nháp; không phải UX lập BCTC từ
sổ.

## 2. User story

> Là **KTT**, tôi muốn **import và xem trước BCTC theo thông tư**, để **đảm bảo đủ field cho Dupont, Z-Score và CF-03**.

## 3. Điều kiện vào / Deep-link

| Từ            | Điều kiện    | Đến tiếp                |
|---------------|--------------|-------------------------|
| DATA-01       | Ô BCTC Thiếu | DATA-02                 |
| CFO-01        | Xem BCTC gốc | DATA-02 kỳ đang chọn    |
| Explain drill | → dòng BCTC  | DATA-02 highlight field |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Tab: [Bộ chỉ tiêu phẳng] [B01 CDKT] [B02 KQHĐ] [B03 LCTT] [Lịch sử version] ──┐
│ Kỳ: [2026-Q2 ▼]  TT99  [Import JSON/Excel] [Xem trước] [So với kỳ trước]       │
│ [Publish nháp BCTC]                                                              │
├─ Grid: Mã | Nhãn VN | Giá trị | Đơn vị | Bắt buộc pack | Nguồn cột | Lỗi ─────┤
│ DT | Doanh thu thuần | 180.000.000.000 | ₫ | Dupont,DSO | col_DT |            │
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã             | Nhãn VN         | Kiểu     | BB | Nguồn / Ghi chú |
|----------------|-----------------|----------|:--:|-----------------|
| `KyBaoCao`     | Kỳ báo cáo      | Dropdown | ✓  |                 |
| `CheDoKeToan`  | Chế độ kế toán  | Label    |    | SET-SYS-01      |
| `MaChiTieu`    | Mã chỉ tiêu     | Text     |    | DT, LNST, TS…   |
| `NhanVN`       | Nhãn VN         | Text     |    |                 |
| `GiaTri`       | Giá trị         | Tiền/Số  | ✓* | *theo pack      |
| `DonVi`        | Đơn vị          | Label    |    | ₫               |
| `PackBatBuoc`  | Pack bắt buộc   | Badge    |    | Dupont, Z…      |
| `NguonCotFile` | Cột file import | Text     |    |                 |
| `LoiValidate`  | Lỗi             | Text     |    | V-BCTC-*        |
| `DeltaKyTruoc` | Δ% kỳ trước     | %        |    | readonly        |

**Field bắt buộc Dupont+Z:** DT, LNST, EBIT, TS, VCSH, NO, TS_NHANH, NO_NHANH, LN_GIU_LAI, WC.

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                            |
|-----------------------|------------------------------------|
| AnalysisMode mặc định | SINGLE (kỳ chọn)                   |
| Grain · Horizon       | Q/M/Y                              |
| Bảng                  | Grid chỉ tiêu; tab Lịch sử version |
| Chart                 | N/A — So kỳ trước dạng cột Δ% (P1) |
| series_id             | N/A                                |
| TC-01…05              | N/A                                |

## 7. API / DTO

| Method | Resource                                      | DTO                                      |
|--------|-----------------------------------------------|------------------------------------------|
| GET    | `/data/bctc/{periodId}`                       | → `BCTCDTO`                              |
| POST   | `/data/bctc/import`                           | `ImportBCTCCommand` → `BCTCImportResult`  |
| POST   | `/data/bctc/{periodId}/publish-draft`         | → `BCTCDTO`                              |
| GET    | `/data/bctc/{periodId}/versions`              | → `BCTCVersionDTO[]`                     |
| GET    | `/data/bctc/{periodId}/compare?prevPeriodId=` | → `CompareDTO`                           |

### 7.1 Request DTO

```typescript
interface BCTCQuery {
    periodId: string;
}

interface CompareQuery {
    periodId: string;
    prevPeriodId: string;
}

interface ImportBCTCCommand {
    fileContent: string;  // base64 or raw
    fileType: 'JSON' | 'EXCEL';
}
```

### 7.2 Result DTO

```typescript
interface BCTCDTO {
    periodId: string;
    accountingStandard: 'TT99' | 'TT200' | 'TT133';
    items: BCTCItemDTO[];
    version: string;
    status: 'DRAFT' | 'CERTIFIED';
    hash: string;
}

interface BCTCItemDTO {
    maChiTieu: string;
    nhanVN: string;
    giaTri: number | null;
    donVi: string;
    packBatBuoc: string[];
    nguonCotFile: string;
    loiValidate?: string;
    deltaKyTruoc?: number;
}

interface BCTCVersionDTO {
    version: string;
    hash: string;
    createdAt: string;
    createdBy: string;
}

interface BCTCImportResult {
    success: boolean;
    rowCount: number;
    errors: { row: number; field: string; message: string }[];
}

interface CompareDTO {
    periodId: string;
    prevPeriodId: string;
    items: BCTCItemDTO[];
}
```

### 7.3 Enums

| Enum                 | Values                               |
|----------------------|--------------------------------------|
| `AccountingStandard` | `TT99`, `TT200`, `TT133`            |
| `CertificationStatus`| `DRAFT` (Nháp), `CERTIFIED` (Đã chốt) |

## 8. Hành động

| Nút                     | Kết quả               | Quyền    |
|-------------------------|-----------------------|----------|
| **Import JSON/Excel**   | Upload + validate     | KTT, QTV |
| **Xem trước**           | Preview trước publish | KTT      |
| **So với kỳ trước**     | Hiện Δ%               | KTT, CFO |
| **Publish nháp BCTC**   | Cập nhật DATA-01      | KTT      |
| **Tab Lịch sử version** | Xem version/hash      | KTT, CFO |

## 9. Quy tắc & validation

1. V-BCTC-01/02 từ IMPORT-SCHEMAS.
2. Mapping mã ↔ dòng TT theo SET-DATA-02.
3. Đổi TT (SYS-01) → cảnh báo remap; không tự xóa số cũ.
4. Sau publish → cập nhật ma trận DATA-01.

## 9. API / dữ liệu

| Method | Resource                                      |
|--------|-----------------------------------------------|
| GET    | `/data/bctc/{periodId}`                       |
| POST   | `/data/bctc/import`                           |
| POST   | `/data/bctc/{periodId}/publish-draft`         |
| GET    | `/data/bctc/{periodId}/versions`              |
| GET    | `/data/bctc/{periodId}/compare?prevPeriodId=` |

## 10. Empty / Error / Stale

| State        | Copy VN                                        |
|--------------|------------------------------------------------|
| Chưa import  | *"Chưa có BCTC kỳ này. [Import hoặc tải mẫu]"* |
| Lỗi validate | *"File có {n} lỗi — xem chi tiết từng dòng"*   |
| CERT đã chốt | *"Kỳ đã chốt — cần mở lại GOV để ghi đè"*      |

## 11. UAT tối thiểu

| ID            | Given              | When             | Then                      |
|---------------|--------------------|------------------|---------------------------|
| UAT-DATA02-01 | File sample hợp lệ | Import + Publish | DATA-01 BCTC = Đủ         |
| UAT-DATA02-02 | Thiếu LNST         | Import           | Lỗi V-BCTC; không publish |
| UAT-DATA02-03 | 2 version          | Tab Lịch sử      | Hiện hash + thời gian     |
| UAT-DATA02-04 | So kỳ trước        | Bấm nút          | Δ% từng chỉ tiêu          |

## 12. Cần bổ sung? (review)

| # | Thiếu              | Mức | Đề xuất          |
|---|--------------------|:---:|------------------|
| 1 | Chart Δ% waterfall | P1  | Sau grid ổn định |

## 13. I18N Keys

| Key | Label |
|---|---|
| DAT002_1 | Kỳ báo cáo |
| DAT002_2 | Chế độ kế toán |
| DAT002_3 | Mã chỉ tiêu |
| DAT002_4 | Tên chỉ tiêu |
| DAT002_5 | Giá trị |
| DAT002_6 | Đơn vị |
|DAT002_7|Bộ dữ liệu bắt buộc|
| DAT002_8 | Cột file import |
| DAT002_9 | Lỗi |
| DAT002_10 | Thay đổi % kỳ trước |
| DAT002_11 | Danh mục chỉ tiêu |
| DAT002_12 | B01 |
| DAT002_13 | B02 |
| DAT002_14 | B03 |
| DAT002_15 | Nhập file |
| DAT002_16 | Xem trước |
| DAT002_17 | So với kỳ trước |
| DAT002_18 | Xuất báo cáo nháp |
| DAT002_19 | Chưa nhập |
| DAT002_20 | Lỗi dữ liệu |
| DAT002_21 | Kỳ đã chốt |

## 14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- Schema §2: [../ba-prototype/mock/IMPORT-SCHEMAS.md](../../ba-prototype/mock/IMPORT-SCHEMAS.md)
- SET-DATA-02: [SET-DATA-02.md](../SET-DATA-02/)
