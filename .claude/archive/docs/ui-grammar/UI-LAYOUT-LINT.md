# UI-LAYOUT-LINT

Run on every screen after implement (Phase 11).

| ID | Check | Fail if |
|----|-------|---------|
| LAYOUT-001 | Too many primary actions | ≥3 equal-weight primaries |
| LAYOUT-002 | Excessive empty space | Large region no semantic purpose |
| LAYOUT-003 | Unbalanced columns | Vanity split / dead middle column |
| LAYOUT-004 | Table too small for need | Primary table cramped while void elsewhere |
| LAYOUT-005 | Detail too narrow / empty giant | MD ratio wrong or blank hero detail |
| LAYOUT-006 | Filter disconnected from data | Filter not on FILTER AXIS / not near result |
| LAYOUT-007 | Chart no analytical relationship | Chart fails CHART-GRAMMAR |
| LAYOUT-008 | Toolbar overloaded | Utility/destructive competing with primary |
| LAYOUT-009 | Inconsistent alignment axis | Zigzag unrelated x-origins |
| LAYOUT-010 | Improper master-detail ratio | selection ≳ detail when detail is work |
| LAYOUT-011 | Information hierarchy unclear | 5s first-view fail |
| LAYOUT-012 | Secondary dominates primary | L6–L8 > L2–L4 space |
| LAYOUT-013 | Unnecessary card nesting | Cards without interaction/semantic need (**UI-LAYOUT-002**; never wrap Table\|Detail) |
| LAYOUT-014 | Unnecessary scrolling | Scroll wrong region / whole page for tiny content |
| LAYOUT-015 | Positioned by available space | No task/relationship rationale |
| LAYOUT-016 | Equal-width table columns | Columns %/flex equal without semantic need (**UI-TBL-002**) |
| LAYOUT-017 | Reading-order / collage fail | 3s purpose fail or eye-hunt for action (**UI-FLOW-001**) |
| LAYOUT-018 | Mixed semantic roles flat | INPUT+KPI+ALERT+RESULT same plane (**UI-IA-002**) |
| LAYOUT-019 | Function Area scatter / no gap / support wedged | Buttons not in `.fn-actions` main|support row (**UI-ACT-003**) |
| LAYOUT-020 | Warning reshaped by page/global CSS | Page overrides Warning structure; in-page `#operation-info`; misaligned icon/close; height clip (**UI-MSG-002**) |

## Output

```text
SCREEN: …
LAYOUT-00x FAIL — evidence
…
PASS if zero FAIL (or documented exception with UK+task reason)
```
