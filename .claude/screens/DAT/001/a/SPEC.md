# DAT-001 — Trung tâm & Ma trận sẵn sàng dữ liệu

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Main                                             |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Trung tâm sẵn sàng               |
| **Persona chính** | KTT, CFO (xem), QTV                              |
| **Priority MVP**  | P0                                               |
| **Độ chín**       | A                                                |

---

## 1. Mục đích (1–2 câu)

Một màn trả lời: *"Kỳ này đã đủ dữ liệu để quyết định pack X chưa?"* — ma trận pack × nguồn và việc cần làm.

## 2. User story

> Là **KTT**, tôi muốn **xem ma trận sẵn sàng theo kỳ và dải lịch sử**, để **biết cần nạp gì trước khi CFO phân tích
hoặc chốt số**.

## 3. Điều kiện vào / Deep-link

| Từ                | Điều kiện                | Đến tiếp               |
|-------------------|--------------------------|------------------------|
| HOME banner stale | Click                    | DATA-01 highlight pack |
| CFO thiếu BCTC    | Redirect soft            | DATA-01 pack Dupont    |
| Deep-link         | `?pack=Dupont&periodId=` | Highlight ô ma trận    |
| Tab Lịch sử       | —                        | Spine đa kỳ            |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Kỳ / Dải: [2026-Q2 ▼] hoặc [2023-Q1→2026-Q2]  TT133  CERT: … ─────────────────┐
│ Tab: [Kỳ hiện tại] [Lịch sử đa kỳ]                                              │
│ Sẵn sàng: 6/8 pack Đủ · Lịch sử BCTC: 18/20 quý · 2 lỗ kỳ                       │
├─ Ma trận Pack × Nguồn ─────────────────────────┬─ Việc cần làm ────────────────┤
│ Dupont    BCTC✓  Kỳtrước⚠                      │ • Nạp BCTC kỳ trước           │
│ TS RANGE  Lỗ 2024-Q3 ✗                         │ • [DATA-06] nạp bulk lịch sử  │
│ CF-02     NH✓ AR✓ AP✓ Vay✗                     │ • [DATA-05] lịch vay          │
├─ [BCTC] [NH] [AR/AP] [Drivers] [Nạp lịch sử] [Chốt số kỳ] [Tải mẫu] ───────────┤
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                   | Nhãn VN                             | Kiểu     | BB | Nguồn / Ghi chú |
|----------------------|-------------------------------------|----------|:--:|-----------------|
| `KyPhanTich`         | Kỳ phân tích                        | Dropdown | ✓  | SET-SYS-05      |
| `TuKy` / `DenKy`     | Dải (tab Lịch sử)                   | Period   |    | Spine           |
| `BangSanSang`        | Ma trận pack×source                 | Grid     | ✓  | §2 parent       |
| `TyLeSanSang`        | % pack Đủ                           | Số       |    | readonly        |
| `DanhSachViecThieu`  | Việc cần làm                        | List     |    | Deep-link       |
| `CertificationBadge` | Nháp / Đã chốt                      | Badge    |    | GOV             |
| `TrangThaiO`         | Đủ / Thiếu / Stale / Lỗi / Thiếu kỳ | Badge    |    | Per cell        |
| `TabLichSu`          | Lịch sử đa kỳ                       | Tab      |    | periodId × BCTC |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                                          |
|-----------------------|--------------------------------------------------|
| AnalysisMode mặc định | SINGLE (kỳ hiện tại) + tab RANGE spine           |
| Grain · Horizon       | Q/M/Y · theo SET-TS-02                           |
| Bảng                  | Tab Lịch sử: periodId \| BCTC \| AR/AP \| % pack |
| Chart                 | N/A (có thể spark % đủ — P1)                     |
| series_id             | N/A                                              |
| TC-01…05              | Có trên tab Lịch sử — lỗ kỳ                      |

## 7. API / DTO

| Method | Resource                                   | DTO                              |
|--------|---------------------------------------------|----------------------------------|
| GET    | `/data/readiness/matrix?periodId=`         | → `ReadinessMatrixDTO`           |
| GET    | `/data/readiness/history?from=&to=&grain=` | → `ReadinessHistoryDTO[]`        |
| POST   | `/data/readiness/refresh`                   | `RefreshCommand`                 |
| POST   | `/data/publish-draft?periodId=`            | `PublishDraftCommand` → `PublishResult` |

### 7.1 Request DTO

```typescript
interface ReadinessMatrixQuery {
    periodId: string;
}

interface ReadinessHistoryQuery {
    from?: string;
    to?: string;
    grain?: 'Q' | 'M' | 'Y';
}

interface RefreshCommand {
    periodId: string;
}

interface PublishDraftCommand {
    periodId: string;
}
```

### 7.2 Result DTO

```typescript
interface ReadinessMatrixDTO {
    periodId: string;
    packs: PackReadinessDTO[];
    overallReadyPct: number;
    certificationStatus: 'DRAFT' | 'CERTIFIED';
    todoList: TodoItemDTO[];
}

interface PackReadinessDTO {
    packId: string;
    label: string;
    sources: SourceReadinessDTO[];
    overallStatus: 'READY' | 'WARNING' | 'MISSING' | 'ERROR';
}

interface SourceReadinessDTO {
    sourceId: string;
    status: 'OK' | 'STALE' | 'MISSING' | 'ERROR';
    asOf?: string;
    errorCount?: number;
    deepLink?: string;
}

interface ReadinessHistoryDTO {
    periodId: string;
    bctc: boolean;
    arAp: boolean;
    nh: boolean;
    pctReady: number;
}

interface TodoItemDTO {
    action: string;
    deepLink?: string;
    priority: 'HIGH' | 'MEDIUM' | 'LOW';
}

interface PublishResult {
    success: boolean;
    certificationId?: string;
}
```

### 7.3 Enums

| Enum                 | Values                                        |
|----------------------|-----------------------------------------------|
| `CertificationStatus` | `DRAFT` (Nháp), `CERTIFIED` (Đã chốt)       |
| `PackStatus`         | `READY` (Đủ), `WARNING` (Cảnh báo), `MISSING` (Thiếu), `ERROR` (Lỗi) |
| `SourceStatus`       | `OK` (Tốt), `STALE` (Stale), `MISSING` (Thiếu), `ERROR` (Lỗi) |

## 8. Hành động

| Nút                   | Kết quả            | Quyền        |
|-----------------------|--------------------|--------------|
| **Làm mới ma trận**   | Re-validate        | KTT, QTV     |
| **Nạp / mở nguồn…**   | → DATA-02/03/04/05 | KTT, QTV     |
| **Nạp lịch sử**       | → MAIN-DATA-06     | KTT, QTV     |
| **Publish nháp tổng** | Gắn kỳ — chưa CERT | KTT          |
| **Chốt số kỳ**        | → MAIN-GOV-01      | KTT (khi Đủ) |
| **Tải bộ mẫu**        | Link mock/samples  | Tất cả       |

## 9. Quy tắc & validation

1. Pack có ô bắt buộc Thiếu/Lỗi → Chốt disable + tooltip.
2. Stale vẫn chốt được nhưng modal xác nhận.
3. CFO mở Dupont khi Thiếu BCTC → redirect soft về DATA-01.
4. Thiếu ≥1 kỳ trong dải → banner link DATA-06.

## 9. API / dữ liệu

| Method | Resource                                   |
|--------|--------------------------------------------|
| GET    | `/data/readiness/matrix?periodId=`         |
| GET    | `/data/readiness/history?from=&to=&grain=` |
| POST   | `/data/readiness/refresh`                  |
| POST   | `/data/publish-draft?periodId=`            |

## 10. Empty / Error / Stale

| State             | Copy VN                                      |
|-------------------|----------------------------------------------|
| Chưa cấu hình SYS | *"Chưa thiết lập kỳ và thông tư. [Cài đặt]"* |
| 0/8 pack Đủ       | *"Chưa có dữ liệu kỳ này. Bắt đầu từ BCTC."* |
| Stale ô           | Badge *Stale* + màu vàng                     |

## 11. UAT tối thiểu

| ID            | Given                 | When        | Then                                    |
|---------------|-----------------------|-------------|-----------------------------------------|
| UAT-DATA01-01 | BCTC Q2 đủ Dupont     | Mở ma trận  | Ô Dupont BCTC = Đủ                      |
| UAT-DATA01-02 | Thiếu NH cho CF-01    | Xem CF pack | Ô NH = Thiếu; việc cần làm link DATA-03 |
| UAT-DATA01-03 | Lỗ 2024-Q3 trên spine | Tab Lịch sử | Hiện Thiếu kỳ                           |
| UAT-DATA01-04 | Pack đủ               | Chốt số kỳ  | Navigate GOV-01                         |

## 12. Cần bổ sung? (review)

| # | Thiếu                                 | Mức | Đề xuất         |
|---|---------------------------------------|:---:|-----------------|
| 1 | Spark chart % sẵn sàng theo thời gian | P1  | Optional widget |

## 13. I18N Keys

| Key | Label |
|---|---|
| DAT001_1 | Kỳ phân tích |
| DAT001_2 | Dải (tab Lịch sử) |
| DAT001_3 | Ma trận pack×source |
| DAT001_4 | % pack Đủ |
| DAT001_5 | Việc cần làm |
| DAT001_6 | Nháp / Đã chốt |
|DAT001_7|Đủ / Thiếu / Lỗi thời / Lỗi / Thiếu kỳ|
| DAT001_8 | Lịch sử đa kỳ |
| DAT001_9 | Làm mới ma trận |
| DAT001_10 | Nạp / mở nguồn |
| DAT001_11 | Nạp lịch sử |
| DAT001_12 | Publish nháp tổng |
| DAT001_13 | Chốt số kỳ |
| DAT001_14 | Tải bộ mẫu |
| DAT001_15 | Chưa cấu hình SYS |
| DAT001_16 | Chưa có dữ liệu kỳ này |
|DAT001_17|Lỗi thời ô|
| DAT001_18 | Kỳ hiện tại |

## 14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- GOV: [08-quan-tri-so-lieu-va-giai-thich.md](../../08-quan-tri-so-lieu-va-giai-thich.md)
- Schema: [../ba-prototype/mock/IMPORT-SCHEMAS.md](../../ba-prototype/mock/IMPORT-SCHEMAS.md)
