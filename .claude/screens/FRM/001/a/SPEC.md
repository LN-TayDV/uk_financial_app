# FRM-001 — Thư viện Công thức

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Main                                                     |
| **Phân hệ**       | FORM                                                     |
| **Parent**        | [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md) |
| **Menu**          | Công thức → Thư viện                                     |
| **Persona chính** | CFO, KTT, QTV                                            |
| **Priority MVP**  | P0                                                       |
| **Độ chín**       | A                                                        |

---

## 1. Mục đích (1–2 câu)

Tra cứu 510+ công thức tài chính theo nhóm Ross — xem chi tiết, tính thử, lộ trình phụ thuộc.

## 2. User story

> Là **CFO**, tôi muốn **tìm công thức #30 ROE và tính thử với số BCTC**, để **hiểu và kiểm chứng kết quả trên màn
Dupont**.

## 3. Điều kiện vào / Deep-link

| Từ         | Điều kiện       | Đến tiếp         |
|------------|-----------------|------------------|
| UI-EXPLAIN | Mở FORM #n      | FORM-01 chi tiết |
| Menu       | —               | FORM-01          |
| Deep-link  | `?formulaId=30` | Panel #30        |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Tab: [Danh mục] [BCTC & Ross] [Rủi ro & vốn] … [Lộ trình] ──────────────────────┐
│ [Tìm kiếm #___] [Lọc trạng thái ▼]                                               │
├─ Grid: # | Tên (VN) | Nhóm | Trạng thái | Phiên bản | [Xem][Tính] ──────────────┤
├─ Panel chi tiết (chọn dòng): Biểu thức | Mô tả | Biến đầu vào | Ví dụ số ────────┤
└─ [Nhân bản] [Đóng băng] (QTV) ───────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã             | Nhãn VN      | Kiểu  | BB | Nguồn / Ghi chú     |
|----------------|--------------|-------|:--:|---------------------|
| `BoLocNhom`    | Nhóm         | Tab   |    | 5 phase             |
| `TuKhoa`       | Tìm kiếm     | Text  |    | Tên hoặc #          |
| `MaCongThuc`   | Mã           | Text  | ✓  | #1–#510             |
| `TenCongThuc`  | Tên          | Text  | ✓  | Tiếng Việt          |
| `NhomCongThuc` | Nhóm         | Text  |    |                     |
| `TrangThai`    | Trạng thái   | Badge |    | Hoạt động/Đóng băng |
| `PhienBan`     | Phiên bản    | Text  |    | v1.0                |
| `CongThucToan` | Biểu thức    | LaTeX |    | Panel               |
| `BienDauVao`   | Biến đầu vào | List  |    | SET-FORM-01         |
| `ViDuSo`       | Ví dụ số     | Số    |    |                     |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                    |
|-----------------------|----------------------------|
| AnalysisMode mặc định | N/A — catalog              |
| Grain · Horizon       | N/A                        |
| Bảng                  | Grid công thức             |
| Chart                 | Lộ trình phụ thuộc (graph) |
| series_id             | N/A                        |
| TC-01…05              | N/A                        |

## 7. API / DTO

| Method | Resource                              | DTO                                    |
|--------|---------------------------------------|----------------------------------------|
| GET    | `/formulas?group=&q=&status=`        | `FormulaQuery` → `FormulaCatalogDTO`    |
| GET    | `/formulas/{id}`                      | → `FormulaDTO`                         |
| POST   | `/formulas/{id}/evaluate`             | `{ variables: Record<string,number> }` → `{ result: number }` |
| GET    | `/formulas/{id}/dependency-graph`     | → `DependencyGraphDTO`                 |

### 7.1 Request DTO

```typescript
interface FormulaQuery {
    group?: string;
    q?: string;
    status?: 'ACTIVE' | 'DRAFT' | 'DEPRECATED';
    theLoai?: 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';
}
```

### 7.2 Result DTO

```typescript
interface FormulaDTO {
    maCongThuc: string;
    tenCongThuc: string;
    theLoai: 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';
    bieuThuc: string;
    bienSo: string[];
    moTa: string;
    phienBan: string;
    trangThai: 'ACTIVE' | 'DRAFT' | 'DEPRECATED';
    damodaranRef?: string;
    createdAt: string;
    updatedAt: string;
}

interface FormulaCatalogDTO {
    formulas: FormulaDTO[];
    theLoaiOptions: ('RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM')[];
}

interface DependencyGraphDTO {
    formulaId: string;
    dependencies: string[];
}
```

### 7.3 Command DTO

```typescript
interface CreateFormulaCommand {
    tenCongThuc: string;
    theLoai: 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';
    bieuThuc: string;
    bienSo: string[];
    moTa: string;
}

interface UpdateFormulaCommand {
    tenCongThuc?: string;
    theLoai?: 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';
    bieuThuc?: string;
    bienSo?: string[];
    moTa?: string;
}

interface DeprecateCommand {
    maCongThuc: string;
}
```

### 7.4 Enums

| Enum          | Values                                          |
|---------------|-------------------------------------------------|
| `TheLoai`     | `RATIO` (Tỷ lệ), `GROWTH` (Tăng trưởng), `LEVERAGE` (Đòn bẩy), `CASH_FLOW` (Dòng tiền), `CUSTOM` (Tùy chỉnh) |
| `FormulaStatus`| `ACTIVE` (Hoạt động), `DRAFT` (Nháp), `DEPRECATED` (Đóng băng) |

## 8. Hành động

| Nút              | Kết quả         | Quyền      |
|------------------|-----------------|------------|
| **Tính thử**     | Modal nhập biến | CFO+       |
| **Xem lộ trình** | Sơ đồ phụ thuộc | Tất cả Xem |
| **Nhân bản**     | → FORM-02       | QTV        |
| **Đóng băng**    | Không sửa       | QTV        |

## 9. Quy tắc & validation

1. Chỉ công thức Hoạt động hiện trên CFO bind.
2. Tính thử dùng biến SET-FORM-01 hoặc nhập tay.
3. Đóng băng → không xóa/sửa.

## 10. Empty / Error / Stale

| State             | Copy VN                            |
|-------------------|------------------------------------|
| Không kết quả tìm | *"Không tìm thấy công thức."*      |
| Đóng băng         | Badge *Đóng băng* — không nhân bản |

## 12. UAT tối thiểu

| ID            | Given              | When  | Then                |
|---------------|--------------------|-------|---------------------|
| UAT-FORM01-01 | Tìm #30            | Mở    | Panel Dupont ROE    |
| UAT-FORM01-02 | Tính thử LNST, DT… | Modal | Kết quả khớp CFO-01 |
| UAT-FORM01-03 | Lộ trình #30       | Xem   | Graph phụ thuộc     |

## 13. I18N Keys

| Key | Label |
|---|---|
| FRM001_1 | Thư viện Công thức |
| FRM001_2 | Danh mục |
| FRM001_3 | BCTC & Ross |
| FRM001_4 | Rủi ro & vốn |
| FRM001_5 | Lộ trình |
| FRM001_6 | Tìm kiếm |
| FRM001_7 | Lọc trạng thái |
| FRM001_8 | Mã |
| FRM001_9 | Tên |
| FRM001_10 | Nhóm |
| FRM001_11 | Trạng thái |
| FRM001_12 | Phiên bản |
| FRM001_13 | Xem |
| FRM001_14 | Tính |
| FRM001_15 | Biểu thức |
| FRM001_16 | Mô tả |
| FRM001_17 | Biến đầu vào |
| FRM001_18 | Ví dụ số |
| FRM001_19 | Nhân bản |
| FRM001_20 | Đóng băng |
| FRM001_21 | Không kết quả tìm |
| FRM001_22 | Hoạt động |
| FRM001_23 | Đóng băng |

## 14. Cần bổ sung? (review)

| # | Thiếu                        | Mức | Đề xuất    |
|---|------------------------------|:---:|------------|
| 1 | Catalog 510 load performance | P1  | Pagination |

## 15. Liên kết

- Parent: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- SET-FORM-01: [SET-FORM-01.md](../SET-FORM-01/)
- CFO: [MAIN-CFO-01.md](../MAIN-CFO-01/)
