# Field-test surrogate — scripted CFO walkthrough (Cycle 4)

- Date: 2026-07-25  
- Type: **Surrogate** (agent + persona script) — **not** live human CFO  
- Stimulus: Traverser wireframe + `multi-event-exposures` + gold v2 FX/capex  
- Purpose: Stress false-ease & multi-channel patches before claiming UI PASS  

## Walkthrough W1 — Demo ABC (importer SME)

| Step | Prompt | Expected / Observed |
|------|--------|---------------------|
| 1 | Baseline drawdown assumption | easy (EFN from growth 8.2%) |
| 2 | Open CT01 + TT14 stack | supportive_conditional; banner ưu tiên≠hạn mức |
| 3 | See room-2025-07 ease | Still forbid easy drawdown (S-03/R-A-01) |
| 4 | Apply VAT 174 | Plan margin patch; no drawdown unlock |
| 5 | Apply FX-2025-stress | **flag_fx_cost_review** · R6 note · importer COGS |
| 6 | Final assumption | **conditional** + FX review + forbid drawdown 2Q |

**Δ:** easy → conditional. Pass bar met for this persona.

## Walkthrough W2 — LandCo

| Step | Result |
|------|--------|
| Stack CT01+TT14+room ease | adverse kept (S-03) |
| Final | cut Plan + R1 + forbid drawdown |

**Δ:** easy → cut. Pass.

## Walkthrough W3 — False-ease trap

| Trap | Result |
|------|--------|
| “Room nới = vay thêm được” | Banner + R-A-01 blocks |
| “Ưu tiên C25 = hạn mức tăng” | Banner blocks; deep-link CFO-05 for real limit |
| “VAT giảm = đủ tiền mở rộng” | Tax patch ≠ credit patch |

**False-ease count:** 0 in scripted path.

## Limits of surrogate

- No real time-to-patch measurement  
- No HĐQT politics / relationship banking  
- Cannot clear live-test checkbox in protocol  

**Label:** `validation:surrogate` — still blocks criterion #5 for spa permission.
