# ANL-001 — Entity Design

## Entities

### portfolio_analytics (view/aggregate)

| Column        | Type          | Description    |
|---------------|---------------|----------------|
| portfolio_id  | UUID          | FK → portfolio |
| total_return  | DECIMAL(8,4)  | %              |
| ytd_return    | DECIMAL(8,4)  | %              |
| year_1_return | DECIMAL(8,4)  | %              |
| year_3_return | DECIMAL(8,4)  | %              |
| alpha         | DECIMAL(8,4)  | %              |
| beta          | DECIMAL(8,4)  |                |
| sharpe_ratio  | DECIMAL(8,4)  |                |
| treynor_ratio | DECIMAL(8,4)  | Excess return / beta [CC-ANL-001-01, BR-02-elton9-Treynor-001] |
| max_drawdown  | DECIMAL(8,4)  | %              |
| volatility    | DECIMAL(8,4)  | %              |
| var_95        | DECIMAL(18,2) | VaR 95%        |
| calculated_at | TIMESTAMP     |                |

### sector_allocation

| Column            | Type          | Constraints    |
|-------------------|---------------|----------------|
| id                | UUID          | PK             |
| portfolio_id      | UUID          | FK → portfolio |
| sector_id         | UUID          | FK → sector    |
| value             | DECIMAL(18,2) |                |
| percentage        | DECIMAL(5,2)  |                |
| target_percentage | DECIMAL(5,2)  |                |
| updated_at        | TIMESTAMP     |                |

### security_allocation

| Column            | Type          | Constraints    |
|-------------------|---------------|----------------|
| id                | UUID          | PK             |
| portfolio_id      | UUID          | FK → portfolio |
| security_id       | UUID          | FK → security  |
| value             | DECIMAL(18,2) |                |
| percentage        | DECIMAL(5,2)  |                |
| target_percentage | DECIMAL(5,2)  |                |
| updated_at        | TIMESTAMP     |                |

## Relationships

```
portfolio (1) ─── (n) sector_allocation
portfolio (1) ─── (n) security_allocation
portfolio (1) ─── (1) portfolio_analytics
```
