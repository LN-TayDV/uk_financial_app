# UC-DAT-001: ViewDataSources

> **Screen**: DAT-001
> **Bounded Context**: Data Governance — Data Readiness
> **Actor**: KTT, CFO, QTV
> **Trigger**: Open DAT-001 screen

## Use Case Description

The actor views the data readiness center showing a matrix of analysis packs (Dupont, Z-Score, CF, TS RANGE, APAR) versus data sources (BCTC, NH, AR, AP, Vay) with status indicators for each cell. Each cell displays a CertificationBadge with a TrangThaiO value of Đủ (green), Thiếu (red), Stale (yellow), Lỗi (red !), or Thiếu kỳ (gray —) indicating data availability and freshness for that pack-source combination.

## Precondition

SYS configured; period selected from SET-SYS-05.

## Postcondition

Readiness matrix displayed with color-coded status per pack x source combination.

## Flow

### Main Flow
1. Actor opens DAT-001 screen.
2. System loads all analysis packs (Dupont, Z-Score, CF, TS RANGE, APAR) and all data sources (BCTC, NH, AR, AP, Vay).
3. System evaluates TrangThaiO for each pack-source cell by checking data availability, freshness, and certification status.
4. System renders the readiness matrix with CertificationBadge color indicators for each cell.
5. System displays DanhSachViecThieu listing any missing data requirements.

### Alternative Flows
- **AF-1**: No period selected → System shows "Thiếu kỳ" (gray —) for all cells with a prompt to select period from SET-SYS-05.
- **AF-2**: SYS not configured → System displays configuration required banner and disables matrix rendering.

### Exception Flows
- **EF-1**: Damodaran BC-1 source unavailable → System marks BC-1 cells as Lỗi (red !) and logs error detail.

## Domain Events Emitted

| Event | When |
|---|---|
| DataReadinessViewed | Screen opened and matrix rendered |
| CertificationBadgeUpdated | TrangThaiO status changes for any cell |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-DAT-002 | ConfigureSource extends this — config changes cell status |
| UC-DAT-003 | ImportData extends this — import updates cell to Đủ |
| UC-DAT-007 | ViewImportHistory provides drill-down from cell errors |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-DAT-001 | TrangThaiO must be one of: Đủ, Thiếu, Stale, Lỗi, Thiếu kỳ |
| BR-DAT-002 | Stale status applies when data age exceeds configured threshold (see UC-DAT-011) |
| BR-DAT-003 | Lỗi status overrides all other statuses regardless of data presence |
| BR-DAT-004 | Each cell must display KyPhanTich label for the selected analysis period |

## Notes

Damodaran BC-1 is a special data source for cross-border valuation adjustments. Its status cell is highlighted separately in the matrix.
