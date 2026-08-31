# TABLE-CHART-GRAMMAR

Do not stack by dashboard habit.

## Patterns to evaluate

```text
TABLE→CHART | CHART→TABLE | TABLE|CHART | CHART|DETAIL | TABLE→CHART→DETAIL
```

## Decision inputs

Data relationship · reading order · user task · visual priority · interaction dependency · same time axis? · same entity scope?

| If | Then |
|----|------|
| TABLE = source of truth, CHART = interpretation | TABLE primary, CHART supporting (often below or progressive) |
| CHART = primary decision, TABLE = evidence | CHART above/beside, TABLE supporting |
| No analytical relationship | REMOVE chart |

## Forbidden

Chart beside table “because dashboards do that”.
