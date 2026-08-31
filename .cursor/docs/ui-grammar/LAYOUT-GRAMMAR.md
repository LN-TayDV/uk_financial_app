# LAYOUT-GRAMMAR

## Axes (mandatory)

```text
ACTION AXIS     = #functions-area / page action strip
FILTER AXIS     = context before data it controls
PRIMARY CONTENT AXIS = table | form | detail workspace
SECONDARY AXIS  = supporting analysis (progressive)
```

Do not place Title@x=20, Filter@x=300, Table@x=50 without shared axis logic.

## Horizontal patterns observed

| Pattern | Geometry idea | When |
|---------|---------------|------|
| `[List][Detail]` | selection fixed-ish · detail flex | High-frequency select↔inspect (MD) |
| `[Search][…]` inside left | search with list | Filter same unit |
| Full-width table | table owns primary | No persistent detail / report |
| Hub buttons | large modes | Exclusive workflow choice |

## Vertical rhythm (task-derived, not dogma)

```text
Global chrome
→ Page actions
→ Context / filter / history
→ Primary content
→ Secondary analysis (optional)
```

DOM order must not override task order.

## Split vs full vs modal

| Need | Layout |
|------|--------|
| Keep selection while editing | Split MD |
| Detail is own workflow | Page navigate |
| Rare sub-task | Modal |
| Compare many rows only | Full-width table |

## SCREEN LAYOUT PLAN (required before code)

```text
SCREEN
├── Page Header / Actions
├── Context / Filter
├── Primary Workspace (Master | Detail OR Table OR Form)
└── Secondary Analysis (optional)
```

Declare: container width · master width · detail width · gap · scroll ownership.
