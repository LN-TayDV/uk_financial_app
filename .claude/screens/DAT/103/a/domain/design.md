# DAT-103 — Domain Design

**Screen:** DAT-103 — Ngưỡng stale & cảnh báo thiếu field
**Bounded Context:** Data Governance (Supporting — Monitoring)
**Damodaran Refs:** BC-1 (Data Sources)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `SoNgayStale_BCTC` | Ngưỡng stale BCTC (ngày) — default 45 |
| `SoNgayStale_BANK` | Ngưỡng stale sao kê NH (ngày) — default 7 |
| `SoNgayStale_ARAP` | Ngưỡng stale AR/AP (ngày) — default 30 |
| `EmailCanhBao` | Danh sách email nhận cảnh báo |
| `KenhCanhBao` | Kênh cảnh báo: EMAIL / IN_APP / SMS |

### UC-DAT-301: Configure Stale Thresholds
**Actor:** QTV
**Trigger:** Open DAT-103
**Flow:** Load thresholds → render form → save

### UC-DAT-302: Configure Recipients
**Flow:** Quản lý danh sách email nhận cảnh báo

## Business Rules

| Rule | Constraint | BC |
|------|-----------|-----|
| BR-DAT-301 | BCTC > 45 ngày stale → BLOCK các báo cáo hàng quý | BC-1 |
| BR-DAT-302 | BANK > 7 ngày stale → cảnh báo chỉ đọc CF-01 | BC-1 |
| BR-DAT-303 | AR/AP > 30 ngày stale → cảnh báo AP-01/AR-01 | BC-1 |
| BR-DAT-304 | Required field thiếu > 1 kỳ → cảnh báo DAT-001 | BC-1 |

## API Contract

```typescript
enum KenhCanhBao {
  Email = 1,
  InApp = 2,
  SMS = 3,
}

interface StaleThresholdDTO {
  soNgayStaleBCTC: number;   // default 45
  soNgayStaleBANK: number;   // default 7
  soNgayStaleARAP: number;   // default 30
  emailCanhBao: string[];
  kenhCanhBao: KenhCanhBao[];
  updatedAt: string;
  updatedBy: string;
}

interface UpdateStaleThresholdDTO {
  soNgayStaleBCTC?: number;
  soNgayStaleBANK?: number;
  soNgayStaleARAP?: number;
  emailCanhBao?: string[];
  kenhCanhBao?: KenhCanhBao[];
}
```

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/settings/data/stale-thresholds` | `StaleThresholdDTO` |
| PUT | `/settings/data/stale-thresholds` | `UpdateStaleThresholdDTO` → `StaleThresholdDTO` |