# DAT-101 — Domain Design

**Screen:** DAT-101 — Kết nối nguồn & lịch nạp
**Bounded Context:** Data Integration (Supporting — Adapter Layer)
**Damodaran Refs:** BC-1 (Data Sources)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `KenhNap` | Kênh nạp dữ liệu |
| `LichNap` | Lịch tự động nạp (cron) |
| `AllowedSourceSystems` | Hệ thống nguồn cho phép |
| `SourceSystem` | Hệ thống gốc: BCTC_INTERNAL, BANK_FEED, AR_AP, EXCEL, API_PARTNER |
| `ChannelStatus` | Trạng thái kênh: ACTIVE / DISABLED / ERROR |
| `LastSuccessAt` | Lần nạp thành công cuối |

## Use Cases

### UC-DAT-101: Configure Source Connection
**Actor:** KTT, QTV
**Trigger:** Open DAT-101 from menu
**Flow:** Load current sources → render form → save config

### UC-DAT-102: Schedule Periodic Load
**Trigger:** User chọn cron + source
**Flow:** Schedule job → server registers cron → returns jobId

### UC-DAT-103: View Load History
**Flow:** `GET /data/integration/history?source=&from=&to=`

## Business Rules

| Rule | Constraint | BC |
|------|-----------|-----|
| BR-DAT-101 | Cron phải ngoài giờ làm việc (≥18h hoặc ≤6h) | BC-1 |
| BR-DAT-102 | Nạp thủ công cần lý do (audit log) | BC-1 |
| BR-DAT-103 | Tắt kênh nếu lỗi > 3 lần liên tiếp → thông báo QTV | BC-1 |

## API Contract

```typescript
enum SourceSystem {
  BCTCInternal = 1,    // BCTC nội bộ (Excel/manual)
  BankFeed = 2,        // Open Banking API
  ARAPInternal = 3,    // AR/AP kế toán nội bộ
  ExcelImport = 4,     // Excel bulk
  ApiPartner = 5,      // Đối tác API
}

enum ChannelStatus {
  Active = 1,
  Disabled = 2,
  Error = 3,
}

enum LoadFrequency {
  Manual = 1,
  Daily = 2,
  Weekly = 3,
  Monthly = 4,
  CustomCron = 5,
}

interface SourceConnectionDTO {
  id: string;
  sourceSystem: SourceSystem;
  displayName: string;
  status: ChannelStatus;
  lastSuccessAt: string | null;
  lastErrorAt: string | null;
  frequency: LoadFrequency;
  cronExpression?: string;
  updatedAt: string;
}

interface UpdateSourceConnectionDTO {
  sourceSystem: SourceSystem;
  displayName: string;
  frequency: LoadFrequency;
  cronExpression?: string;
  enabled: boolean;
}
```

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/data/integration/sources` | `SourceConnectionDTO[]` |
| PUT | `/data/integration/sources/{id}` | `UpdateSourceConnectionDTO` → `SourceConnectionDTO` |
| POST | `/data/integration/sources/{id}/run-now` | → `LoadRunResult` |
| GET | `/data/integration/history` | `LoadRunDTO[]` |