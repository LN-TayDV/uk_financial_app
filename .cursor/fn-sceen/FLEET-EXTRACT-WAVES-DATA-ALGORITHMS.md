# UK.FN Fleet Extract — Waves · Data · Algorithms

**SoT layout gold:** `view/cf/001/a/` · `view/cf/002/a/`  
**Rule:** `.cursor/rules/fn-fleet-gold-and-settings.mdc`  
**Updated:** 2026-08-09 · 57× `a` + companions `b` (legacy noted)

---

## 0. Wave axes

| Wave | Scope | Intent |
|------|--------|--------|
| **W0** | `cf/101–103` | SET shared — list+modal; cấm MD header đôi |
| **W1** | `cf/001–004` | Main cash / forecast / B03 / FX |
| **W2** | `cfo/**`, `apar/**`, `data/**` | CFO + APAR + DATA hub/ingest/SET |
| **W3** | `form`, `func`, `gov`, `sys`, `home`, `cbm`, `demo` | Formula / CERT / sys / home / pilot |
| **R11-skip** | `frp`, `fov`, `ffr`, `siif`, `hbm`, `frs`, `fse`, `fst` | Legacy — không đụng |

---

## 1. Screen catalog

| screenId | wave | type | primary job | data | algorithms | UI |
|----------|------|------|-------------|------|------------|-----|
| CF-001 | W1 | Main | Vị thế tiền mặt / ranking + MD TK | NH balances | Available cash | **gold** |
| CF-002 | W1 | Main | Dự báo 13W → thiếu hụt → khóa | NH + AR/AP + loans | 13W forecast, CFaR 95% | **gold** |
| CF-003 | W1 | Main | B03 lưu chuyển tiền | B03 / BCTC | B03 lines | OK · desk 6-row |
| CF-004 | W1 | Main | Hedge FX gap / chi phí | FX + TCTD | Hedge gap | OK |
| CF-101 | W0 | SET-shared | Nguồn NH → CF-01 | Bank accounts | — | list+modal |
| CF-102 | W0 | SET-shared | Kịch bản → CF-02 | Scenario params | Safety threshold · Miller-Orr/Baumol mock | list+modal |
| CF-103 | W0 | SET-shared | TCTD + biên độ → CF-04 | TCTD / FX band | ±% band | list+modal |
| CFO-001 | W2 | Main | ROE / SGR / ROIC–WACC–EVA | BCTC | ROE, Dupont, SGR, ROIC, WACC, EVA | halves · OK |
| CFO-002 | W2 | Main | Z-Score + covenant headroom | BCTC + covenants | Z″, ICR/DSCR | ADR-FE-07 table |
| CFO-003 | W2 | Main | NPV/IRR vs WACC | Project CF | NPV, IRR, MC, BE | ADR-FE-07 |
| CFO-004 | W2 | Main | WC / leverage → ROE–FCFE | WC + BCTC | DSO/DPO, FCFE, heatmap | ADR-FE-07 |
| CFO-005 | W2 | Main | Credit room còn lại | Loans / TCTD | VonTuCo × % | ADR-FE-07 |
| CFO-006 | W2 | Main | M&A NPV–premium–EPS | Deal + VB-15 | Synergy NPV, EPS | ADR-FE-07 |
| CFO-007 | W2 | Main | Peer percentile | BCTC + peers | Relative ratios | OK |
| CFO-008 | W2 | Main | EFN / tăng trưởng | BCTC | EFN, Dupont fwd | OK |
| CFO-009 | W2 | Main | Residual dividend / Gordon | Projects + Re | Residual div, Gordon | ADR-FE-07 |
| CFO-010 | W2 | Main | CAPEX vs D&A | PPE | CAPEX/D&A roll | OK |
| CFO-011 | W2 | Main | Dilution / Exit ROI | Cap table | Dilution, Exit ROI | OK |
| CFO-101 | W2 | SET-shared | WACC / CAPM params | Rates / tax | CAPM Re, WACC, Hamada | ADR-FE-07 |
| CFO-102 | W2 | SET-shared | Covenant thresholds | Bank covenants | ICR, DSCR, LGD | list+modal |
| CFO-103 | W2 | SET-shared | TCTD + hạn mức % | TCTD | VonTuCo × % | list+modal · ADR roadmap |
| CFO-104 | W2 | SET-private | VB-15 thresholds | Competition | Market-share caps | OK |
| APAR-001 | W2 | Main | AR aging / DSO | Open AR | Aging, DSO | halves |
| APAR-002 | W2 | Main | AP calendar / DPO | Open AP | Aging, DPO | halves |
| APAR-003 | W2 | Main | Inventory / DIO / CCC | Inventory + COGS | DIO, turns | halves |
| APAR-101 | W2 | SET-shared | Hạn mức đối tác | Counterparties | Limit % | list+modal |
| DATA-001 | W2 | Main | Readiness matrix | All domains | Stale checks | halves |
| DATA-002 | W2 | Main | Nạp BCTC B01/B02/B03 | BCTC | Line validation | halves |
| DATA-003 | W2 | Main | Tiền mặt & sao kê NH | Bank TXN | — | halves |
| DATA-004 | W2 | Main | Công nợ mở AR/AP | Open AR/AP | — | halves |
| DATA-005 | W2 | Main | Drivers dự báo CF | Loans / recurring | Driver preview | halves |
| DATA-006 | W2 | Main | Nạp lịch sử đa kỳ | Multi-period BCTC | — | OK |
| DATA-101 | W2 | SET-shared | Kênh nạp | Intake systems | — | list+modal |
| DATA-102 | W2 | SET-shared | Mapping + pack rules | Field map | Dupont/Z/WC/CAPEX packs | list+modal |
| DATA-103 | W2 | SET-shared | Stale thresholds | Stale rules | BCTC↔NH variance | OK form |
| FORM-001 | W3 | Main | Thư viện công thức | Formula catalog | # library | MD flat (Main browse) |
| FORM-002 | W3 | SET-private | Soạn công thức | Formula AST | Editor | halves |
| FORM-101 | W3 | SET-shared | Biến hệ thống | Variables | — | list+modal |
| FORM-102 | W3 | Tool | Sandbox test | Mock vars | Evaluate | OK |
| FUNC-001 | W3 | Tool | Tính thử #1–#510 | Engine inputs | Catalog | OK |
| GOV-001 | W3 | Main | Chốt số kỳ (CERT) | Checklist packs | paramHash gate | halves · ADR table |
| SYS-101…106 | W3 | SET-shared | Company / tax / bank / ACL / period / locale | Sys config | Tax roadmap | light forms |
| HOME-001 | W3 | Main | Hàng đợi quyết định | Aggregated signals | Surfaces ROE/Z/CF | dashboard residual |
| CBM-001 | W3 | Pilot | Excel→Web CBM | P&L/CF/BS drivers | GM%, BS roll | ngoài gold fleet |
| DEMO-001 | W3 | Demo | Component catalog | — | — | demo |
| FRP/FOV/FFR/SIIF/HBM (+frs/fse/fst b) | R11 | Legacy | — | — | — | **skip** |

\* SET→modal* = đang/đã chuyển list+modal trong wave này hoặc follow-up cùng pattern.

---

## 2. Data domain → screens

| Source | Consumers |
|--------|-----------|
| **BCTC B01/B02/B03** | DATA-002/006/102 · GOV-001 · CFO-001…011 · CF-003 · HOME · FORM-101 · SYS-101 |
| **Bank / NH** | DATA-003 · CF-001/002/101 · SYS-103 · DATA-103 · GOV |
| **Open AR** | DATA-004 · APAR-001/101 · CF-002 · DATA-103 |
| **Open AP** | DATA-004 · APAR-002/101 · CF-002 · DATA-103 |
| **Inventory/COGS** | DATA-002/102 · APAR-003 |
| **Loans / TCTD / covenants** | DATA-005 · CFO-005/102/103 · CF-103/004 · CFO-002 |
| **FX** | CF-004 · CF-103 |
| **WACC/CAPM** | CFO-101 → CFO-001/003/004/006/009 · GOV CERT |
| **Tax** | SYS-102 → CFO/WACC |
| **Forecast drivers** | DATA-005 → CF-002 |
| **Intake channels** | DATA-101 → DATA-001/002 |
| **Stale rules** | DATA-103 → DATA-001 |
| **Formulas/vars** | FORM-001/002/101/102 · FUNC-001 |
| **Cap table** | CFO-011 |
| **M&A / VB-15** | CFO-006 · CFO-104 |
| **PPE/CAPEX** | DATA-102 · CFO-010 |
| **Period/locale/auth** | SYS-104/105/106 → Mains |
| **Decision queue** | HOME-001 ← CF-002 lock, CFO-001/002, APAR |

---

## 3. Algorithm → screens

| Metric / formula | Screen(s) |
|------------------|-----------|
| ROE / Dupont / SGR | CFO-001, CFO-008, HOME |
| ROIC / NOPAT / EVA / WACC spread | CFO-001 |
| WACC / CAPM Re / Hamada | CFO-101 (+ consumers) |
| Z-Score Z″ | CFO-002, DATA-102 pack, HOME |
| Covenant ICR/DSCR/Debt/EBITDA/LGD | CFO-002, CFO-102 |
| NPV / IRR / Monte Carlo / BE | CFO-003 |
| DSO / DPO / DIO / CCC | APAR-001/002/003, CFO-004 |
| FCFE | CFO-004 |
| EFN | CFO-008 |
| Credit room VonTuCo×% | CFO-005, CFO-103 |
| Synergy NPV / EPS accretion | CFO-006 |
| Residual dividend / Gordon | CFO-009 |
| CAPEX vs D&A / PPE roll | CFO-010 |
| Dilution / Exit ROI | CFO-011 |
| 13W forecast / CFaR 95% | CF-002 |
| B03 lines | CF-003 |
| FX hedge gap / band | CF-004, CF-103 |
| Peer percentile | CFO-007 |
| Aging / early-pay | APAR-001/002 |
| CERT / paramHash | GOV-001 |
| Stale / BCTC↔NH variance | DATA-103 → DATA-001 |
| Pack validation | DATA-102 |
| Formula #1–#510 evaluate | FUNC-001, FORM-102 |
| Miller-Orr / Baumol (mock) | CF-102 |
| CBM P&L→CF→BS | CBM-001 (pilot) |

---

## 4. Fleet UI status (after mandate)

| Bucket | Status |
|--------|--------|
| §2 MD header đôi | **Cleared** fleet (except comment CF-001) |
| §1 SET shared (CF/CFO/APAR/DATA/FORM 101+) | **list+modal** |
| §3 #actions halves | Applied W2 Main + form/002 + gov |
| Internal DATA/SET codes on UI | **Cleared** `a/index.vue` |
| ADR-FE-07 `<table>` matrices | **Residual DEFER** (editor/heatmap) |
| R11 legacy | **Skip** |
| CBM Excel full engine | **Out of scope** (§6 rule) |

---

## 5. Follow-up (không block extract)

1. ADR-FE-07 → `nts-t-grid` khi SoT hỗ trợ cell-editor matrix  
2. HOME dashboard densify vs gold criteria (ADR-FE-06)  
3. Money unit sync trên Main CFO khi surface số (mirror CF-001/002) nếu BA yêu cầu  
4. FORM-001 Main browse vẫn MD phẳng (không header) — OK cho Main library, không bắt buộc modal  

