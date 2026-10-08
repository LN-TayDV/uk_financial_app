# FRM-101 — Quản lý Biến số Hệ thống

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Setting                                                  |
| **Phân hệ**       | FORM                                                     |
| **Parent**        | [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md) |
| **Menu**          | Công thức → Cài đặt → Biến số                            |
| **Persona chính** | CFO, QTV                                                 |
| **Priority MVP**  | P1                                                       |
| **Độ chín**       | C                                                        |

---

## 1. Mục đích (1–2 câu)

Định nghĩa biến `{DoanhThu}`, `{LNST}`… — kiểu, nguồn BCTC hoặc nhập tay — dùng trong engine công thức.

## 2. User story

> Là **QTV**, tôi muốn **map biến DoanhThu tới B02 dòng DT**, để **công thức tự lấy số từ DATA khi evaluate**.

## 3. Điều kiện vào / Deep-link

| Từ            | Điều kiện  | Đến tiếp |
|---------------|------------|----------|
| FORM-02       | Thiếu biến | FRM-101  |
| FORM settings | —          | FRM-101  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Grid biến: Mã | Tên hiển thị | Kiểu | Nguồn | Chỉ tiêu BCTC | Mô tả | [Sửa] ────┐
├─ Form thêm/sửa ───────────────────────────────────────────────────────────────────┤
│ [Lưu] [Hủy] [Thêm biến]                                                          │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented**.*

## 5. Trường & control

| Mã             | Nhãn VN       | Kiểu     | BB | Nguồn / Ghi chú     |
|----------------|---------------|----------|:--:|---------------------|
| `MaBien`       | Mã biến       | Text     | ✓  | `{DoanhThu}` unique |
| `TenBien`      | Tên hiển thị  | Text     | ✓  |                     |
| `KieuDuLieu`   | Kiểu          | Dropdown | ✓  | Số/Tiền/%/Ngày      |
| `NguonDuLieu`  | Nguồn         | Dropdown | ✓  | BCTC/Nhập tay/API   |
| `DuongDanBCTC` | Chỉ tiêu BCTC | Text     |    | B02 dòng 01         |
| `MoTa`         | Mô tả         | Text     |    |                     |

**Biến chuẩn:** `{DoanhThu}`, `{CA}`, `{CL}`, `{LNST}`…

## 6. Table · Chart · Đa kỳ

N/A.

## 7. API / DTO

| Method  | Resource                   | DTO                                         |
|---------|----------------------------|---------------------------------------------|
| GET     | `/settings/form/variables` | → `VariableCatalogDTO`                      |
| PUT     | `/settings/form/variables` | `UpdateVariableCommand` → `VariableDTO`      |
| POST    | `/settings/form/variables` | `CreateVariableCommand` → `VariableDTO`      |
| DELETE  | `/settings/form/variables/:maBienSo` | `DeleteVariableCommand`             |
| POST    | `/settings/form/variables/refresh` | `RefreshQuery` → `RefreshResult`    |

### 7.1 Request DTO

```typescript
interface VariableQuery {
    loaiBienSo?: 'SYSTEM' | 'CALCULATED' | 'USER';
    nguonDuLieu?: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL';
    q?: string;
}

interface RefreshQuery {
    ky: string;
}

interface CreateVariableCommand {
    maBienSo: string;
    tenBienSo: string;
    loaiBienSo: 'SYSTEM' | 'CALCULATED' | 'USER';
    nguonDuLieu: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL';
    donVi: 'VND' | 'LAN' | 'PCT' | 'DAY';
    moTa?: string;
}

interface UpdateVariableCommand {
    maBienSo: string;
    tenBienSo?: string;
    donVi?: 'VND' | 'LAN' | 'PCT' | 'DAY';
    moTa?: string;
    congThucNguon?: string;
}

interface DeleteVariableCommand {
    maBienSo: string;
}
```

### 7.2 Result DTO

```typescript
interface VariableDTO {
    maBienSo: string;
    tenBienSo: string;
    loaiBienSo: 'SYSTEM' | 'CALCULATED' | 'USER';
    nguonDuLieu: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL';
    donVi: 'VND' | 'LAN' | 'PCT' | 'DAY';
    congThucNguon?: string;
    giaTriHienTai?: GiaTriHienTai;
    kyHienTai?: string;
    moTa?: string;
    readOnlyFields: string[];
}

interface GiaTriHienTai {
    value: number;
    ky: string;
    asOf: string;
}

interface VariableCatalogDTO {
    variables: VariableDTO[];
    loaiOptions: ('SYSTEM' | 'CALCULATED' | 'USER')[];
    nguonOptions: ('BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL')[];
    donViOptions: ('VND' | 'LAN' | 'PCT' | 'DAY')[];
}

interface RefreshResult {
    variables: { maBienSo: string; giaTriHienTai: number; kyHienTai: string }[];
    refreshedAt: string;
}
```

### 7.3 Enums

| Enum          | Values                                                                                      |
|---------------|---------------------------------------------------------------------------------------------|
| `LoaiBienSo`  | `SYSTEM` (Hệ thống), `CALCULATED` (Tính toán), `USER` (Người dùng)                       |
| `NguonDuLieu` | `BCTC` (BCTC), `NH` (NH), `AR` (AR), `AP` (AP), `VAY` (VAY), `WACC_PARAMS` (WACC), `COVENANT` (Covenants), `MANUAL` (Nhập tay) |
| `DonVi`       | `VND` (VND), `LAN` (lần), `PCT` (%), `DAY` (ngày)                                          |

## 8. Hành động

| Nút           | Kết quả  | Quyền    |
|---------------|----------|----------|
| **Lưu**       | Persist  | QTV, CFO |
| **Hủy**       | Discard  |          |
| **Thêm biến** | Form mới | QTV      |

## 9. Quy tắc & validation

1. MaBien format `{Name}` unique.
2. Nguồn BCTC → bắt buộc DuongDanBCTC.
3. Không xóa biến đang dùng công thức Hoạt động.

## 10. Empty / Error / Stale

| State           | Copy VN                                  |
|-----------------|------------------------------------------|
| Xóa biến in-use | *"Biến đang được công thức #n sử dụng."* |

## 12. UAT tối thiểu

| ID               | Given             | When         | Then          |
|------------------|-------------------|--------------|---------------|
| UAT-SETFORM01-01 | Map {DoanhThu}→DT | Evaluate #30 | Lấy đúng BCTC |
| UAT-SETFORM01-02 | Trùng MaBien      | Lưu          | Lỗi unique    |

## 13. I18N Keys

| Key | Label |
|---|---|
| FRM101_1 | Quản lý Biến số Hệ thống |
| FRM101_2 | Mã biến |
| FRM101_3 | Tên hiển thị |
| FRM101_4 | Kiểu |
| FRM101_5 | Nguồn |
| FRM101_6 | Chỉ tiêu BCTC |
| FRM101_7 | Mô tả |
| FRM101_8 | Sửa |
| FRM101_9 | Thêm biến |
| FRM101_10 | Lưu |
| FRM101_11 | Hủy |
| FRM101_12 | Số |
| FRM101_13 | Tiền |
| FRM101_14 | % |
| FRM101_15 | Ngày |
| FRM101_16 | BCTC |
| FRM101_17 | Nhập tay |
| FRM101_18 | API |
| FRM101_19 | Xóa biến in-use |

## 14. Cần bổ sung? (review)

| # | Thiếu                  | Mức | Đề xuất               |
|---|------------------------|:---:|-----------------------|
| 1 | **Grid CRUD layout**   | P0  | §4 invented           |
| 2 | Catalog biến seed 510+ | P1  | Migration script (BE) |

## 15. Liên kết

- Parent: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- DATA-02: [MAIN-DATA-02.md](../MAIN-DATA-02/)
