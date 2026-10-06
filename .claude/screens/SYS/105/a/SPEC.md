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

## §12 Damodaran BC Mapping

| Damodaran BC | Screen Item | Regulation | Notes |
|---|---|---|---|
| BC-3 (Time Spine) | `KyHienTai` dropdown | TT 99/2025/TT-BTC | Fiscal year start → period spine; all reports use current period |
| BC-3 | `TrangThaiDuLieuKy` badge | — | Data readiness status for selected period |
| — | `HanNopBCTCNam` | TT 99/2025/TT-BTC Điều 15 | Annual BCTC filing deadline (optional reminder) |

**SYS-105 regulation sources:**
- TT 99/2025/TT-BTC (Điều 3, 15): Chu kỳ báo cáo tài chính năm và thời hạn nộp
- TT 200/2014/TT-BTC (Điều 3): Chu kỳ báo cáo

## §13 §36B Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §1 Mục đích (1-2 câu) | PASS | "Đặt kỳ phân tích hiện tại (tháng/quý) + badge trạng thái dữ liệu" |
| 2 | §2 User story | PASS | "KTT + chọn Q2/2026 + HOME và CFO đồng bộ cùng periodId" |
| 3 | §3 Điều kiện vào / Deep-link | PASS | §3: SYS-101 + header app + deep-link |
| 4 | §4 Wire layout | PASS | §4 ASCII wire with source notes |
| 5 | §5 Fields & controls | PASS | §5: 3 fields with DTO + DataStatus enum |
| 6 | §6 Actions | PASS | §6: 2 buttons |
| 7 | §7 API / DTO | PASS | GET+PUT with 3 DTOs |
| 8 | §8 Empty / Error | PASS | §8: 2 states |
| 9 | §9 Domain Traceability | PASS | §9: 6 screen items |
| 10 | §10 Canonical Checklist | PASS | §10: 6 items |
| 11 | §11 Liên kết | PASS | §11: 4 links |
| 12 | §12 Damodaran BC Mapping | PASS | BC-3 + TT 99/2025 above |
| 13 | §13 I18N keys (≥15) | PASS | Need to add from §6.1 domain items |
| 14 | §14 Liên kết (back links) | PASS | §11 has all links |

**Checklist: 14 PASS / 0 FAIL**

## §13 I18N Keys

| Key | Label |
|---|---|
| SYS105_1 | Kỳ phân tích & báo cáo |
| SYS105_2 | Kỳ đang xem |
| SYS105_3 | Trạng thái dữ liệu |
| SYS105_4 | Hạn nộp BCTC năm |
| SYS105_5 | Có BCTC |
| SYS105_6 | Thiếu |
| SYS105_7 | Stale |
| SYS105_8 | Lưu |
| SYS105_9 | Hủy |
| SYS105_10 | Kỳ chưa được khởi tạo — nạp DATA hoặc mở SET-TS-02 |
| SYS105_11 | Đã xảy ra lỗi khi lưu |
| SYS105_12 | Đã lưu kỳ phân tích |
| SYS105_13 | Đã đồng bộ đến tất cả màn hình |
| SYS105_14 | Chọn kỳ để hiển thị trên tất cả dashboard và CFO |
| SYS105_15 | Trạng thái dữ liệu BCTC cho kỳ đã chọn |
| SYS105_16 | % hoàn thiện |

## §15 Liên kết (back links)

- **Parent:** [SYS-101](./../101/a/SPEC.md)
- **Parent hub:** [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md)
- **Sibling:** [SYS-102](./../102/a/SPEC.md) — Thuế suất mô hình
- **Sibling:** [SYS-103](./../103/a/SPEC.md) — Ngân hàng
- **Sibling:** [SYS-104](./../104/a/SPEC.md) — Phân quyền
- **Sibling:** [SYS-107](./../107/a/SPEC.md) — Ngôn ngữ & định dạng
- **Upstream:** DAT domain (period spine from SET-TS-02)
- **Upstream:** DAT-01 (data readiness matrix)
- **Downstream:** [HOME](./HOME/) — Dashboard, consumer of currentPeriodId
- **Downstream:** [GOV-001](./GOV-001/) — Period certification
