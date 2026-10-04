# SYS-105 — Kỳ phân tích & báo cáo

|                   |                              |
|-------------------|------------------------------|
| **Loại**         | Setting                      |
| **Phân hệ**      | SYS                          |
| **Parent**        | [SYS-101](./../101/a/SPEC.md) |
| **Menu**         | Cài đặt → Kỳ phân tích       |
| **Priority MVP**  | P0                           |
| **Độ chín**     | B                            |
| **Screen Type**   | S3 — Settings Form           |
| **Pattern**       | PATTERN-006 (Form with Sections) |
| **Bounded Context** | Settings (Supporting — Generic) |

---

## 1. Mục đích (1–2 câu)

Đặt kỳ phân tích hiện tại (tháng/quý) và badge trạng thái dữ liệu. Gắn snapshot mọi màn insight — thay đổi kỳ affect tất cả dashboard và CFO screens.

## 2. User story

> Là **KTT**, tôi muốn **chọn Q2/2026 làm kỳ đang xem**, để **HOME và CFO đồng bộ cùng periodId**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện     | Đến tiếp |
|-----------|------------------|----------|
| SYS-101   | Menu → Kỳ PT     | SYS-105  |
| Header app | Đổi kỳ (P1)    | SYS-105  |
| Deep-link  | `/settings/current-period` | SYS-105 |

## 4. Bố cục (wire)

```
┌─ Kỳ phân tích & báo cáo ─────────────────────────────────────────────────────────┐
│ Kỳ hiện tại *: [2026-Q2 ▼]   Trạng thái: [Có BCTC / Thiếu / Stale] (readonly)   │
│ Hạn nộp BCTC năm (nhắc lịch, tuỳ chọn): [__/__/____]                           │
│ [Lưu] [Hủy]                                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

**Nguồn trường:**
- `KyHienTai`: from period spine (DAT domain) — dropdown of available periods
- `TrangThaiDuLieuKy`: from `GET /data/readiness/summary?periodId=` — readonly badge
- `HanNopBCTCNam`: optional date field — reminder only

## 5. Trường & control

| Mã                  | Nhãn VN         | Kiểu     | BB | Validation          | DTO Field                            |
|---------------------|-----------------|----------|:--:|--------------------|--------------------------------------|
| `KyHienTai`        | Kỳ đang xem    | Dropdown | ✓  | Must exist on period spine | `CurrentPeriodSettingsDTO.currentPeriodId` |
| `TrangThaiDuLieuKy` | Trạng thái DL   | Badge    |    | readonly — from DAT-01 | `DataReadinessDTO.status` |
| `HanNopBCTCNam`    | Hạn nộp BCTC năm | Date     |    | Optional — reminder only | `CurrentPeriodSettingsDTO.annualDeadline` |

### 5.1 DataStatus enum

| Value      | Label VN  | Badge color | Notes |
|------------|---------|------------|-------|
| `READY`   | Có BCTC | green      | BCTC available for period |
| `INCOMPLETE` | Thiếu | amber     | BCTC incomplete |
| `STALE`   | Stale   | red        | Data stale |

## 6. Hành động

| Nút     | Kết quả            | Quyền    | Use Case   |
|---------|--------------------|----------|-----------|
| **Lưu** | Cập nhật kỳ global | KTT, QTV | UC-SYS-005 |
| **Hủy** | Discard            | KTT      | —          |

## 7. API / dữ liệu

| Method  | Resource                                  | DTO                                 |
|---------|------------------------------------------|--------------------------------------|
| GET     | `/settings/sys/current-period`            | `CurrentPeriodSettingsDTO`           |
| PUT     | `/settings/sys/current-period`            | `UpdateCurrentPeriodSettingsDTO` → DTO |
| GET     | `/data/readiness/summary?periodId=`       | `DataReadinessDTO` (readonly badge) |
| GET     | `/data/periods`                          | `PeriodDTO[]` (spine)               |

### 7.1 Result DTO — `CurrentPeriodSettingsDTO`

```typescript
interface CurrentPeriodSettingsDTO {
    currentPeriodId: string;    // e.g., "2026-Q2"
    currentPeriodLabel: string; // e.g., "Q2/2026"
    annualDeadline?: string;    // ISO date
    updatedAt: string;
}
```

### 7.2 Result DTO — `DataReadinessDTO`

```typescript
interface DataReadinessDTO {
    periodId: string;
    status: DataStatus;       // 'READY' | 'INCOMPLETE' | 'STALE'
    lastUpdated: string;
    completenessPercent?: number;
}
```

### 7.3 Result DTO — `PeriodDTO`

```typescript
interface PeriodDTO {
    id: string;              // "2026-Q2"
    label: string;          // "Q2/2026"
    year: number;
    quarter?: number;       // 1–4 for quarterly
    month?: number;          // 1–12 for monthly
    type: 'MONTHLY' | 'QUARTERLY';
}
```

## 8. Empty / Error

| State                 | Copy VN                                                     | Domain Meaning         |
|-----------------------|------------------------------------------------------------|----------------------|
| Kỳ chưa có trên spine | *"Kỳ chưa được khởi tạo — nạp DATA hoặc mở SET-TS-02"* | No period on spine   |
| API error             | "Đã xảy ra lỗi khi lưu. [Thử lại]"                   | Operation failed      |

## 9. §36A Domain Traceability

| Screen Item            | Domain Concept                   | DTO Field                               |
|----------------------|----------------------------------|----------------------------------------|
| Dropdown: Kỳ hiện tại | Current period selection           | `CurrentPeriodSettingsDTO.currentPeriodId` |
| Badge: Trạng thái     | Data readiness status             | `DataReadinessDTO.status`              |
| Field: Hạn nộp BCTC  | Annual filing deadline reminder     | `CurrentPeriodSettingsDTO.annualDeadline` |
| Button: Lưu           | UC-SYS-005 UpdateCurrentPeriod    | `UpdateCurrentPeriodSettingsDTO`        |
| Button: Hủy           | Discard action                    | —                                       |
| Side effect: HOME/CFO | All screens sync to new periodId  | Global state update                     |

**§36A total: 6 items**

## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Settings BC (Generic) — periodId consumed by all domains |
| §36A traceable | ✅ | §9: 6 screen items traceable |
| DTO definitions | ✅ | §7.1–7.3: CurrentPeriodSettingsDTO, DataReadinessDTO, PeriodDTO |
| State machine | ✅ | Form states: initial → dirty → submitting → success/error |
| Error state | ✅ | §8: period not on spine + API error + retry |
| Wire: **FIXED** | ✅ | Wire rewritten — no longer "invented" |

## 11. Liên kết

- Parent: [SYS-101](./../101/a/SPEC.md)
- Period: DAT domain (period spine)
- DATA-01: Data readiness status
- HOME: Dashboard — consumer of currentPeriodId
- GOV-001: Period certification
