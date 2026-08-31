# D3 priors v1 — calibrated from gold-corpus-v1 + literature

- Date: 2026-07-25  
- Replaces: `priors-lag-vsic.md` draft as **engine default** (still not panel-empiric)  
- Basis: 12 gold events · VN credit-channel short-run · state-ownership moderator · dry-run UX

## 1. Lag modes (months) — v1

| Channel | priority_support | risk_control | neutral | Confidence |
|---------|------------------|--------------|---------|------------|
| A CreditRoom harden/redirect | 3 | **2** | 3 | med — corpus TT06/TT14/CT01 |
| A CreditRoom ease (system room) | **2** | 2 | 2 | med — room-2025-07; still forbid easy drawdown |
| A CreditRoom ease (rule reverse TT10) | **1** | 1 | 2 | high — TT06→TT10 pair |
| B Rate | 4 | 4 | 4 | low |
| C FXAdmin | **1** | **0–1** | 1 | med — gold v2 FX 2024/25 (importer) |
| D Tax (VAT cut) | **1** | 1 | 1 | high — NĐ 72/180/174 |
| E PublicCapex | **9** | — | 9 | med — Luật ĐTCông + QĐ1508 |
| F LicenseLand | **6** | 6 | 6 | med — Luật Đất đai |

**Engine rule:** use table mode; if event carries explicit `lagMonths` on industry edge, prefer event.

## 2. Direction stacking (multi-event)

Observed from corpus:

1. **Soft precedes hard** (756/TTg → TT10): when soft ease within 14 days of hard ease same channel → merge window; keep highest certainty on edge.  
2. **Tighten then ease** (TT06 → TT10): supersede patches; archive old Exposure with `status:superseded`.  
3. **System ease + risk_control** (room-2025-07 + CT01/TT14): **do not** lift `forbid_easy_new_drawdown` for risk_watch VSIC.  
4. **Tax ease + credit redirect**: apply both patches; tax does not authorize drawdown.

## 3. SOE modifier v1 (active soft)

| Ownership | lagAdj | magnitudeAdj | Apply when |
|-----------|--------|--------------|------------|
| private | 0 | 0 | default |
| soePct ≥ 50% | +1 mo on A/B adverse | dampen adverse band one step (medium→low) | channel A or B |
| soePct ≥ 50% | 0 | dampen support one step | channel A ease — SOE may already have access |

Badge UI: `SOE transmission may differ` — still human confirm for board actions.

## 4. VSIC ↔ bucket v1 (unchanged heuristic + corpus hits)

| Bucket | VSIC confirmed in corpus | Stance default |
|--------|--------------------------|----------------|
| priority_sme_sxkd | C25, C10, A01, A03 | priority_support under CT01/TT14/ND156 |
| risk_watch | L68, F41 | risk_control under CT01/TT06/TT14 |
| tax_sensitive | C25 (VAT 8% path) | support on D_Tax; L68 often excluded → neutral |
| land_sensitive | L68, F41, C25 (factory land) | F_LicenseLand mixed/long lag |

Unmapped VSIC → no Exposure.

## 5. Missing for v2 / ops

- Expand corpus 18 → 20+ (pin exact TT follow-on NĐ156)  
- Live CFO field (surrogate done Cycle 4)  
- Bank/SME panel lag regression  
- Official NHNN sector code list if published  
