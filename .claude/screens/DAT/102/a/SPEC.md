# DAT-102 — Mapping chỉ tiêu & quy tắc validate

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Setting                                          |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Cài đặt → Mapping                |
| **Persona chính** | QTV, KTT                                         |
| **Priority MVP**  | P1                                               |
| **Độ chín**       | C                                                |

---

## 1. Mục đích (1–2 câu)

Ánh xạ mã nội bộ ↔ cột file / mã dòng BCTC theo thông tư; quy tắc field bắt buộc theo pack phân tích.

## 2. User story

> Là **KTT**, tôi muốn **map cột Excel sang chỉ tiêu DT, LNST…**, để **import BCTC tự validate đúng pack Dupont/Z**.

## 3. Điều kiện vào / Deep-link

| Từ                     | Điều kiện      | Đến tiếp |
|------------------------|----------------|----------|
| Đổi SET-SYS-01 TT      | Cảnh báo remap | DAT-102  |
| DATA-02 import lỗi map | —              | DAT-102  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ CheDoKeToan: TT99 (readonly từ SYS-01) ────────────────────────────────────────┐
│ Tab: [Bảng map BCTC] [Pack field rules]                                          │
│ Grid map: Mã nội bộ | Nhãn | Cột file | Mã dòng TT | Bắt buộc pack                │
│ [Import map] [Lưu] [Hủy]  ☑ Cho phép tính WC từ CA−CL                            │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented**.*

## 5. Trường & control

| Mã                     | Nhãn VN          | Kiểu     | BB | Nguồn / Ghi chú  |
|------------------------|------------------|----------|:--:|------------------|
| `BangMapBCTC`          | Bảng map BCTC    | Grid     | ✓  | Theo CheDoKeToan |
| `MaNoiBo`              | Mã nội bộ        | Text     | ✓  | DT, LNST…        |
| `CotFile`              | Cột file         | Text     | ✓  |                  |
| `MaDongTT`             | Mã dòng thông tư | Text     |    |                  |
| `PackFieldRules`       | Field theo pack  | Grid     | ✓  | Copy ma trận §2  |
| `ChoPhepTinhWCTuCA_CL` | Tính WC từ CA−CL | Checkbox |    | Auto WC          |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. API / DTO

| Method  | Resource                         | DTO                                          |
|---------|----------------------------------|----------------------------------------------|
| GET     | `/settings/data/mapping?regime=` | `MappingQuery` → `MappingRowDTO[]`           |
| PUT     | `/settings/data/mapping?regime=` | `UpdateMappingRequest` → `MappingRowDTO[]`   |
| GET     | `/settings/data/pack-rules`      | `PackRulesQuery` → `PackFieldRulesDTO`       |
| POST    | `/data/bctc/validate`           | `ValidationRequest` → `ValidationResultDTO`   |

### 7.1 Request DTO

```typescript
interface MappingQuery {
    regime: 'TT99' | 'TT200' | 'TT133';
}

interface PackRulesQuery {
    // no params
}

interface UpdateMappingRequest {
    rows: MappingRowDTO[];
}

interface ValidationRequest {
    fileContent: string;
    thongTu: 'TT99' | 'TT200' | 'TT133';
}
```

### 7.2 Result DTO

```typescript
interface MappingRowDTO {
    maNoiBo: string;
    cotFile: string;
    maDongTT: string;
    nhanVN: string;
    packBatBuoc: string[];
    choPhepTinhWCTuCA_CL: boolean;
    status: 'DRAFT' | 'ACTIVE' | 'DEPRECATED';
}

interface PackFieldRulesDTO {
    thongTu: 'TT99' | 'TT200' | 'TT133';
    rules: {
        packId: string;
        requiredFields: string[];
        optionalFields: string[];
    }[];
}

interface ValidationResultDTO {
    valid: boolean;
    rowCount: number;
    errors: {
        row: number;
        field: string;
        errorCode: string;
        message: string;
    }[];
    rules: string[];
}
```

### 7.3 Enums

| Enum           | Values                                               |
|----------------|------------------------------------------------------|
| `ThongTu`      | `TT99`, `TT200`, `TT133`                            |
| `MappingStatus`| `DRAFT` (Nháp), `ACTIVE` (Hoạt động), `DEPRECATED` (Hủy) |
| `ValidationRule`| `REQUIRED`, `TYPE_NUMBER`, `NON_NEGATIVE`, `SUM_MATCH`, `DATE_ISO`, `ENUM_VALUE`, `POSITIVE_ONLY` |

## 8. Hành động

| Nút            | Kết quả             | Quyền    |
|----------------|---------------------|----------|
| **Lưu**        | Persist mapping     | QTV, KTT |
| **Hủy**        | Discard             | QTV      |
| **Import map** | Upload map template | QTV      |

## 9. Quy tắc & validation

1. Mã nội bộ unique per TT.
2. Pack rules sync với ma trận DATA-01 §2.
3. Đổi TT → không xóa map cũ tự động.

## 9. API / dữ liệu

| Method  | Resource                         |
|---------|----------------------------------|
| GET/PUT | `/settings/data/mapping?regime=` |
| GET     | `/settings/data/pack-rules`      |

## 10. Empty / Error / Stale

| State        | Copy VN                                      |
|--------------|----------------------------------------------|
| Chưa map     | *"Chưa có mapping — import có thể lỗi cột."* |
| Xung đột cột | *"Hai mã trùng cột file."*                   |

## 11. UAT tối thiểu

| ID               | Given          | When           | Then            |
|------------------|----------------|----------------|-----------------|
| UAT-SETDATA02-01 | Map DT → col_A | Import BCTC    | Giá trị DT đúng |
| UAT-SETDATA02-02 | Bật WC auto    | Thiếu WC field | Tính từ CA−CL   |

## 12. Cần bổ sung? (review)

| # | Thiếu                          | Mức | Đề xuất      |
|---|--------------------------------|:---:|--------------|
| 1 | Template map theo TT200/133/99 | P0  | mock samples |
| 2 | **Wire grid edit inline**      | P0  | §4 invented  |

## 13. I18N Keys

| Key | Label |
|---|---|
| DAT102_1 | Chế độ kế toán |
| DAT102_2 | Bảng map BCTC |
| DAT102_3 | Quy tắc trường pack |
| DAT102_4 | Mã nội bộ |
| DAT102_5 | Nhãn |
| DAT102_6 | Cột file |
| DAT102_7 | Mã dòng TT |
| DAT102_8 | Bắt buộc pack |
|DAT102_9|Nhập map|
| DAT102_10 | Lưu |
| DAT102_11 | Hủy |
| DAT102_12 | Tính WC từ CA−CL |
| DAT102_13 | Chưa map |
| DAT102_14 | Xung đột cột |
| DAT102_15 | Chưa có dữ liệu |

## 14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- SYS-01: [SET-SYS-01.md](../SET-SYS-01/)
- Schema: [../ba-prototype/mock/IMPORT-SCHEMAS.md](../../ba-prototype/mock/IMPORT-SCHEMAS.md)
