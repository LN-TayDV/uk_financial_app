# DAT-101 — Kết nối nguồn & lịch nạp

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Setting                                          |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Cài đặt → Kết nối                |
| **Persona chính** | QTV, KTT                                         |
| **Priority MVP**  | P1                                               |
| **Độ chín**       | C                                                |

---

## 1. Mục đích (1–2 câu)

Cấu hình kênh nạp dữ liệu (file/API), lịch nhắc và owner nhận cảnh báo thiếu/stale.

## 2. User story

> Là **QTV**, tôi muốn **định nghĩa kênh import và lịch nhắc KTT**, để **dữ liệu được nạp đúng hạn mà không phụ thuộc
nhớ tay**.

## 3. Điều kiện vào / Deep-link

| Từ                 | Điều kiện    | Đến tiếp |
|--------------------|--------------|----------|
| SET-SYS menu       | Cài đặt DATA | DAT-101  |
| Triển khai lần đầu | Sau SYS-05   | DAT-101  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Form cấu hình kết nối ────────────────────────────────────────────────────────┐
│ Kênh nạp * | Lịch nhắc (cron) | Owner KTT * | Hệ thống nguồn cho phép *          │
│ [Lưu] [Hủy] [Kiểm tra kết nối API]                                               │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented** (parent chỉ có field list).*

## 5. Trường & control

| Mã                     | Nhãn VN             | Kiểu        | BB | Nguồn / Ghi chú          |
|------------------------|---------------------|-------------|:--:|--------------------------|
| `KenhNap`              | Kênh nạp            | Dropdown    | ✓  | File / API / Email inbox |
| `LichNhac`             | Lịch nhắc nạp       | Cron text   |    | Gợi ý hàng quý           |
| `OwnerKTT`             | Người nhận cảnh báo | User picker | ✓  |                          |
| `AllowedSourceSystems` | Hệ thống nguồn      | Multi       | ✓  | MISA, Excel…             |

## 6. Table · Chart · Đa kỳ

N/A — màn Setting.

## 7. API / DTO

| Method  | Resource                                | DTO                                         |
|---------|-----------------------------------------|---------------------------------------------|
| GET     | `/settings/data/intake`                 | → `SourceConnectionDTO`                     |
| PUT     | `/settings/data/intake`                 | `UpdateSourceConnectionDTO` → `SourceConnectionDTO` |
| POST    | `/settings/data/intake/test-connection` | `TestConnectionDTO` → `{ ok: boolean; message?: string }` |
| GET     | `/settings/data/intake/load-history`    | → `LoadRunDTO[]`                             |

### 7.1 Request DTO

```typescript
interface UpdateSourceConnectionDTO {
    sourceSystem: string;
    displayName: string;
    frequency: 'MANUAL' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'CUSTOM';
    cronExpression?: string;
    enabled: boolean;
    ownerKTT?: string;
    allowedSourceSystems: string[];
}

interface TestConnectionDTO {
    sourceSystem: string;
}
```

### 7.2 Result DTO

```typescript
interface SourceConnectionDTO {
    id: string;
    sourceSystem: string;
    displayName: string;
    status: 'ACTIVE' | 'DISABLED' | 'ERROR';
    frequency: 'MANUAL' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'CUSTOM';
    cronExpression?: string;
    lastSuccessAt?: string;
    lastErrorAt?: string;
    ownerKTT?: string;
    allowedSourceSystems: string[];
    updatedAt: string;
}

interface LoadRunDTO {
    id: string;
    sourceSystem: string;
    status: 'ACTIVE' | 'DISABLED' | 'ERROR';
    startedAt: string;
    completedAt?: string;
    rowsProcessed: number;
    errors: string[];
}
```

### 7.3 Enums

| Enum             | Values                                                                |
|------------------|-----------------------------------------------------------------------|
| `SourceSystem`   | `BCTCInternal`, `BankFeed`, `ARAPInternal`, `ExcelImport`, `ApiPartner` |
| `ChannelStatus`  | `ACTIVE` (Hoạt động), `DISABLED` (Tắt), `ERROR` (Lỗi)              |
| `LoadFrequency`  | `MANUAL` (Thủ công), `DAILY` (Hàng ngày), `WEEKLY` (Hàng tuần), `MONTHLY` (Hàng tháng), `CUSTOM` (Tùy chỉnh) |

## 8. Hành động

| Nút                      | Kết quả        | Quyền    |
|--------------------------|----------------|----------|
| **Lưu**                  | Persist config | QTV, KTT |
| **Hủy**                  | Discard        | QTV      |
| **Kiểm tra kết nối API** | Test stub      | QTV      |

## 9. Quy tắc & validation

1. OwnerKTT bắt buộc khi bật LichNhac.
2. Ít nhất 1 AllowedSourceSystems.

## 9. API / dữ liệu

| Method  | Resource                                |
|---------|-----------------------------------------|
| GET/PUT | `/settings/data/intake`                 |
| POST    | `/settings/data/intake/test-connection` |

## 10. Empty / Error / Stale

| State         | Copy VN                                           |
|---------------|---------------------------------------------------|
| Chưa cấu hình | *"Chưa thiết lập kênh nạp — dùng mặc định File."* |
| API lỗi       | *"Không kết nối được — kiểm tra token."*          |

## 11. UAT tối thiểu

| ID               | Given       | When | Then               |
|------------------|-------------|------|--------------------|
| UAT-SETDATA01-01 | Form hợp lệ | Lưu  | Reload giữ giá trị |
| UAT-SETDATA01-02 | Thiếu Owner | Lưu  | Validation lỗi     |

## 12. Cần bổ sung? (review)

| # | Thiếu                    | Mức | Đề xuất     |
|---|--------------------------|:---:|-------------|
| 1 | **Layout CRUD đầy đủ**   | P0  | §4 invented |
| 2 | Email inbox channel spec | P1  | product/14  |

## 13. I18N Keys

| Key | Label |
|---|---|
| DAT101_1 | Kênh nạp |
| DAT101_2 | Lịch nhắc nạp |
| DAT101_3 | Người nhận cảnh báo |
| DAT101_4 | Hệ thống nguồn |
| DAT101_5 | Lưu |
| DAT101_6 | Hủy |
| DAT101_7 | Kiểm tra kết nối |
| DAT101_8 | File |
| DAT101_9 | API |
| DAT101_10 | Email inbox |
| DAT101_11 | Hoạt động |
| DAT101_12 | Tắt |
| DAT101_13 | Lỗi |
| DAT101_14 | Chưa cấu hình |
| DAT101_15 | API lỗi |

## 14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- Integrations: [../ba-prototype/product/14-integrations.md](../../ba-prototype/product/14-integrations.md)
