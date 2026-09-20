# FIRDE memo — CBM R2–R11 research close (UI still blocked)

## Verdict

Research pipeline R2–R11 artifacts written under `docs/cbm-research/`.  
**UI rebuild remains BLOCKED** — Validation L3–L5 incomplete; chart PORT_REQUIRED = 14.

## Key numbers

| Metric | Value |
|--------|------:|
| Formula families (shape cluster) | 14,459 |
| STAFF_CWS formulas / families | 16,867 / 7,823 |
| Assumptions registry | 180 (18 true live after reclass) |
| Chartsheets / wave10 packs | 21 / 11 |
| Chart PORT_REQUIRED | 14 |

## Critical correction

Six pilot “USER_INPUT” cells are Excel **formulas** → class **E**. Do not expose as SET drivers.

## Next (engine, not UI chrome)

1. B10 Level-3 statement parity suite  
2. B07 STAFF engine (FULL ENGINE + AGGREGATED UI)  
3. B01–B06 chart series extract + Level-5 parity  
4. Remap setInput away from the 6 calculated cells  

Excel SoT stays immutable.
