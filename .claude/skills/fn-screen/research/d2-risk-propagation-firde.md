# FIRDE — D2 Sức khỏe & chỗ gãy / Risk Propagation (DG-B)

- Date: 2026-07-25  
- Engine: **FIRDE**  
- Decision ID: **D2** / **DG-B**  
- Cycle #: **1**  
- Quality gate: **FAIL** (min **5** &lt; 9; **no spa**)  

## Bind

| Field | Value |
|-------|--------|
| Decision | *Đèn rủi ro nào đang sáng, **lan** sang đâu, việc nào làm trước — không gộp một điểm tổng?* |
| Owner | CFO (primary) · Chủ DN (consume worst-first) |
| Fear | Bỏ sót lan truyền (AR → thanh khoản → covenant → xin HM); tin một score |
| Frequency | Daily glance · weekly deep |

## 0. Purpose

**DG-B hiển thị đồ thị lan truyền rủi ro (Radar lamps ↔ drivers ↔ decisions D1/D3/D4/D5) để xếp việc — không phải dashboard KPI hay điểm tổng.**

## 1. Knowledge

| Source | Learn | VN adapt |
|--------|-------|----------|
| Contagion / network risk (academic) | Shocks travel along balance-sheet & counterparty edges | Edges = AR customer, bank, policy channel, FX |
| Risk radar UX (ops risk) | Worst-first lamps | Keep R1–R8; each lamp needs inbound edges |
| Bloomberg risk | Market Greeks / VaR | Reject as sole SME model |
| OpenBB / OSS | Modular risk factors | Factor = our Radar family |
| Existing spa | HOME Radar worst-first | **Missing propagation edges** between lamps |
| D1/D3/D4/D5 seeds | Concrete edges already exist | Materialize as PropagationGraph |

### Disagreements

- Single Z-score / composite risk: **forbidden** (spine).  
- Monte Carlo early: defer (model risk) until CERT + drivers stable.

## 2. Decision engine

| Q | A |
|---|---|
| Decision | Priority actions from worst path |
| Data | Pulse series, Radar states, AR conc, covenants, G0, facility, KTE |
| Uncertainty | Lag of policy; AR collect |
| Recs | Top path “R7→R5→R1” + action |
| Actions | Deep-link D1/D3/D4/D5 viewports |

## 3. Approaches

| Approach | Keep? |
|----------|-------|
| A Isolated lamps (current HOME) | Entry |
| **B Propagation Graph** (lamps + edges + path highlight) | **Chosen** |
| C One heatmap score | Reject |
| D Full Bayesian network | Defer |

## 4. KG / Propagation model

```
RadarLamp(Ri) ←drivenBy— Driver
Driver ←from— Evidence (G0–G6)
RadarLamp -[:PROPAGATES {lagWeeks, strength}]-> RadarLamp
RadarLamp -[:TRIGGERS]-> DecisionNode (D1..D5)
Path = ordered lamps by severity × centrality
```

### Seed edge types (v0)

| From | To | Strength | Example |
|------|-----|----------|---------|
| R7 Policy | R5 Credit | high | CT01 → forbid drawdown |
| R5 Credit | R1 Liquidity | high | No HM → W+3 gap |
| R4 Conc. (AR) | R1 Liquidity | high | MegaBuild AR slip |
| R4 Conc. | R2 Distress | mid | Z″ pressure |
| R6 FX | R3 Rate/cost | mid | Importer COGS |
| R1 Liquidity | R8 Portfolio | mid | Force KTE Trim |
| R2 Distress | R5 Credit | mid | Covenant → bank talk |

## 5. Visualization

| Question | Viz |
|----------|-----|
| What is worst path? | **Directed network** (lamps) + path stroke |
| Why this lamp? | Side panel drivers table |
| What next? | Action chips → D1/D3/D4/D5 |
| Reject | Gauge composite · unordered icon row without edges |

Layout: worst path top (F) → graph → driver explain → actions.

## 6. Rules

1. Never show composite 0–100.  
2. Every red/amber lamp needs ≥1 inbound Driver with evidenceId.  
3. If R7 active forbid_drawdown → edge to R5 forced; D1 cover-drawdown ineligible.  
4. Path rank = f(severity, fan-out, decision impact).  
5. Unmapped lamp → “needs evidence” not green.

## 7. Quality C1

| Axis | Score |
|------|------:|
| Financial correctness | 7 |
| Decision support | 7 |
| Research depth | 7 |
| Knowledge integration | 8 |
| Visualization | 6 |
| UX | 5 |
| IA | 7 |
| AI | 5 |
| Vietnam adaptation | 8 |
| Innovation | 7 |
| Scalability | 6 |
| Maintainability | 6 |
| Explainability | 8 |
| Evidence | 7 |
| **min / mean** | **5 / 6.7** |

## 8. Artifacts

- [`d2-seed/propagation.schema.json`](./d2-seed/propagation.schema.json)  
- [`d2-seed/seed-propagation-abc.json`](./d2-seed/seed-propagation-abc.json)  
- [`d2-seed/wireframe-propagation.md`](./d2-seed/wireframe-propagation.md)  
- Canvas `d2-risk-propagation.canvas.tsx`  

**No spa.** Cycle 2: surrogate CEO “name the worst path in 30s”; bind live Radar states from HOME.
