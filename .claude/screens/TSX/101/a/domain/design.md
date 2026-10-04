# TSX-101 — Domain Design

**Screen:** TSX-101 — Bộ metric yêu thích & dải kỳ mặc định
**Bounded Context:** Time Series Analytics (Core — Analysis Service)
**Damodaran Refs:** BC-3 (Time Spine)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `DefaultGrain` | Grain mặc định: Q (default), M, Y |
| `DefaultHorizonBack` | Số kỳ lùi mặc định: 8Q, 12Q, 24M, 5Y |
| `FavoriteMetrics[]` | Danh sách metric yêu thích |
| `PresetPacks` | Các gói metric định sẵn (JSON config) |
| `OpenMode` | Mode mở mặc định: RANGE, YTD, QTD, MTD, CAGR |

## Use Cases

### UC-TSX-101: View/Edit Default Settings
**Actor:** CFO, KTT, QTV
**Trigger:** Open TS-101 from TS settings menu
**Flow:** Load settings → render form → save on submit

### UC-TSX-102: Reset to Factory Defaults
**Actor:** QTV
**Trigger:** Click "Khôi phục mặc định"
**Flow:** Reset all fields to system defaults → persist

## Key Calculations / Business Rules

| Rule | Constraint | BC |
|------|-----------|-----|
| Horizon max | Không vượt TSX-102 MaxHistoryMonths/3 | BC-3 |
| Pack name | Unique per user | BC-3 |

## API Contract

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/settings/ts/views` | `TSViewSettingsDTO` |
| PUT | `/settings/ts/views` | `UpdateTSViewSettingsDTO` → `TSViewSettingsDTO` |

```typescript
interface TSViewSettingsDTO {
  userId: string;
  defaultGrain: 'M' | 'Q' | 'Y';
  defaultHorizonBack: number;
  openMode: 'RANGE' | 'YTD' | 'QTD' | 'MTD' | 'CAGR';
  favoriteMetrics: string[];
  presetPacks: PresetPackDTO[];
}
```
