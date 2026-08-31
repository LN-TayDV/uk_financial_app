# FIRDE — D4 Xin / giữ hạn mức (DG-D)

- Date: 2026-07-25  
- Engine: **FIRDE** Next Generation  
- Decision ID: **D4** / **DG-D**  
- Cycle #: **1→2** (spec + seed artifacts)  
- Quality gate: **FAIL** (min axis **5** — still &lt;9; no spa)  
- Stopping (charter): **FAIL** — live CBTD/CFO field, CIC feed, TSBĐ valuation rigor

## Bind

| Field | Value |
|-------|--------|
| Decision | *Xin / giữ / tái cấu trúc hạn mức tại TCTD nào, bao nhiêu, với covenant–TSBĐ–G0 ngành nào — phía CFO và phía cán bộ tín dụng?* |
| Owners | **CFO** (negotiate) · **CBTD / thẩm định** (approve SoI view) · RM (secondary) |
| Fear | Nhầm VB-11 = trần DN; đề xuất HM khi G0 risk_control; hồ sơ thiếu mà vẫn “xin thêm” |
| Frequency | Theo kỳ hạn mức / khi EFN / khi covenant breach / khi CS redirect |

---

## 0. Purpose

**DG-D tồn tại để đồng bộ hai mặt của một quyết định tín dụng: CFO tối ưu nguồn vốn có điều kiện, CBTD đánh giá khả năng trả nợ + TSBĐ + phù hợp chính sách — không phải màn “trần pháp lý NH” trang trí.**

---

## 1. Knowledge → Reasoning (FIRDE chain)

### Commercial platforms (understand, don’t imitate)

| System | Why it exists | Why VN SME differs |
|--------|---------------|--------------------|
| Bloomberg / FactSet | Market credit spreads, filings, ratings for **investors** | SME VN rarely rated; decision is **bank facility**, not bond |
| Moody’s / S&P credit tools | Cash-flow risk models for lenders/investors | Useful analogy for DSCR stress; not hồ sơ pháp lý VN |
| Oracle ELCM / FIS lending | Bank **limits + collateral lifecycle** | Closest structural analog — we need **thin SoI slice**, not core banking |
| Capital IQ | Peers & comps | Peer median bịa = forbidden |

**Synthesis:** Product = **dual-persona facility headroom graph** (CFO ↔ CBTD), fed by G0/D3 + G4/G5 + TSBĐ checklist — not a terminal credit screen.

### Government / VN process

- VB-11 / Luật các TCTD: **tập trung tín dụng phía NH**, không phải trần nợ DN (đã có trên CFO-05).  
- Hồ sơ điển hình: pháp lý · tài chính · phương án · TSBĐ · chứng minh trả nợ (SeaBank/UEH/thesis patterns).  
- Vai trò tách: QHKH đề xuất → Thẩm định back-office → Phê duyệt (thinganhang workflow).  
- G0/D3: ngành ưu tiên vs risk_control đổi **probability of approval**, không đổi VB-11 math.

### Academic

- Relationship vs transactional lending (Saunders middle-market): SME VN = relationship-heavy → product must surface **bank counterparty history**, not only ratios.  
- Basel SME retail treatment = bank capital story; show as **context for CBTD**, never as DN hard cap.

---

## 2. Decision engine answers

| Question | Answer |
|----------|--------|
| Decision | Xin/giữ/cắt HM tại TCTD X; chọn thứ tự đàm phán |
| Who | CFO + CBTD (two viewports, one graph) |
| How often | Event-driven + quarterly review |
| Data | G5 loans, covenants, EFN, Plan G6, G0 exposure, TSBĐ status, other-bank facilities (declare) |
| Uncertainty | Approval odds; collateral valuation; policy stance lag |
| Reduce uncertainty | D3 stack · CERT BCTC · TSBĐ checklist · stress DSCR |
| Recommendations | Rank banks by headroom+relationship; patch forbid drawdown if G0 adverse; dossier gaps |
| Actions | Prepare tờ trình pack · meeting RM · repay bank Y · postpone CAPEX |

---

## 3. Approaches compared

| Approach | Pros | Cons | Keep? |
|----------|------|------|-------|
| **A Current** CFO-05 VB-11 table | Đúng pháp lý tập trung | Không CBTD; không TSBĐ; không G0 | Entry evidence only |
| **B Dual-persona Facility Graph** | Khớp D4; Oracle-like thin; VN hồ sơ | Cần TSBĐ schema | **Chosen** |
| **C Full LOS clone (FIS/Oracle)** | Complete bank workflow | Out of product scope / SoR NH | Reject |
| **D Bloomberg credit screen** | Familiar to investors | Wrong persona | Reject |

### Alternative rejected

Single “probability of approval 0–100” black box — fails explainability & Vietnam dossier reality.

---

## 4. Knowledge Graph delta

```
Enterprise ─has→ FacilityRequest
FacilityRequest ─at→ BankCounterparty
FacilityRequest ─needs→ DossierPack {Legal, FS, Plan, Collateral, CashProof}
FacilityRequest ─constrainedBy→ PolicyExposure (from D3)
FacilityRequest ─stresses→ DSCR|ICR|LiquidityGap (D1/D2)
Loan ─securedBy→ CollateralItem (status, valueBand, legalClear)
BankCounterparty ─has→ Vb11Headroom (bank-side, not DN ceiling)
CFO_View / CBTD_View ─project→ same FacilityRequest
```

---

## 5. Visualization engine (chosen)

| Question | Best viz | Reject |
|----------|----------|--------|
| Đáo hạn / trả nợ theo thời gian | **Debt ladder** (bar by maturity bucket) | Pie of debt |
| Headroom vs đề xuất HM | **Bullet / range bar** per bank | Gauge vanity |
| TSBĐ coverage | **Stacked bar** collateral vs exposure | Heatmap without units |
| G0 → approval friction | **Small chain** (Policy→stance→flag) | Sankey decorative |
| Hồ sơ đủ chưa | **Checklist table** progressive disclosure | Radar of “completeness score” alone |
| Multi-bank exposure | **Table + sparkline utilization** | Network force layout v0 |

Layout: CBTD = F-pattern dossier→cash→collateral→policy; CFO = Z-pattern need→bank rank→action.

---

## 6. Risk intelligence (D4 slice)

| Risk | Leading | Lagging | Mitigation viz |
|------|---------|---------|----------------|
| Refinancing | Maturity wall 2Q | Rollover fail | Debt ladder |
| Collateral | Legal clear delay | Force sale haircut | Checklist + valueBand |
| Policy | D3 risk_control | HM cut | Chain flag |
| Concentration | Top bank % | Covenant breach | Bank share bars |
| Accounting | CERT stale | Restatement | CERT badge |

---

## 7. Workflow (pre-UI)

1. Trigger: EFN / covenant / G0 redirect / maturity  
2. Build FacilityRequest (amount, tenor, purpose)  
3. Auto-attach D3 exposures + Radar R5  
4. Dossier gap list  
5. Rank BankCounterparties (headroom VB-11 bank-side · relationship · pricing soft)  
6. Stress DSCR under no-new-drawdown if G0 forbids easy  
7. Dual output: CFO negotiation card · CBTD thẩm định pack (SoI)  

---

## 8. Quality score (after Cycle 1 design)

| Axis | Score | Gap to 9 |
|------|------:|----------|
| Financial correctness | 7 | TSBĐ valuation rules |
| Decision support | 7 | Spec only |
| Research depth | 8 | Need CIC/other-bank primary source |
| Knowledge integration | 7 | Wire D3 edges in demo |
| Visualization quality | 6 | Spec; not built |
| UX quality | 5 | No dual viewport yet |
| Information architecture | 7 | Dual persona clear in spec |
| AI integration | 4 | Draft tờ trình later |
| Vietnam adaptation | 8 | VB-11 + hồ sơ + G0 |
| Innovation | 7 | Dual graph vs terminal |
| Scalability | 6 | — |
| Maintainability | 6 | — |
| Explainability | 7 | because on each rank |
| Evidence quality | 7 | Multi-source; no field |
| **min / mean** | **4 / 6.6** | FAIL ≥9 gate |

---

## 9. Self-critique

- Assumption: CBTD will use SoI tool outside core LOS — may only use as **borrower-shared pack**.  
- Missing: real TSBĐ samples; CIC API; bank policy PDFs.  
- World-class closer analog = Oracle ELCM thin read-model, not Bloomberg.  
- Restart research if live CBTD rejects dossier checklist shape.

---

## 10. Permission to implement UI

- [ ] Quality all ≥9  
- [ ] Charter stop conditions  
- [ ] Vietnam-first ✓  
- [ ] ≥1 alternative ✓  

**Verdict:** Spec + KG + viz choices only. **No spa.**  

### Cycle 2 artifacts (done)

| Artifact | Path |
|----------|------|
| Schema | [`d4-seed/facility-request.schema.json`](./d4-seed/facility-request.schema.json) |
| Seed ABC×4 banks | [`d4-seed/seed-facility-abc.json`](./d4-seed/seed-facility-abc.json) |
| Wireframe | [`d4-seed/wireframe-dual-persona.md`](./d4-seed/wireframe-dual-persona.md) |
| D3 bind | `policyConstraints` ← pe-ct01 / tt14 / fx-stress; status `blocked_by_policy` |

### Re-score after seed (still FAIL ≥9)

| Axis | Was | Now |
|------|----:|----:|
| Decision support | 7 | 8 |
| Knowledge integration | 7 | 8 |
| Visualization quality | 6 | 7 |
| UX quality | 5 | **5** |
| AI integration | 4 | **5** |
| Evidence quality | 7 | 7 |
| **min** | 4 | **5** |

### Cycle 3 artifacts (done)

| Artifact | Path |
|----------|------|
| CIC schema | [`d4-seed/cic-snapshot.schema.json`](./d4-seed/cic-snapshot.schema.json) |
| CIC seed + G5 gap | [`d4-seed/cic-seed-abc.json`](./d4-seed/cic-seed-abc.json) — VPBank 11.5B undeclared |
| Field surrogate | [`d4-seed/field-surrogate-cbtd.md`](./d4-seed/field-surrogate-cbtd.md) |
| Canvas | `canvases/d4-facility-dual-persona.canvas.tsx` |

**Rules added:** stale&gt;90d block negotiate; undeclared facility → dossier partial; never invent CIC score; consent required.

### Re-score C3

| Axis | C2 | C3 |
|------|---:|---:|
| Research depth | 8 | **8** |
| Evidence quality | 7 | **8** |
| Knowledge integration | 8 | **8** |
| Explainability | 7 | **8** |
| UX | 5 | **6** |
| AI | 5 | 5 |
| **min** | 5 | **5** |

Still FAIL ≥9. Live CBTD/CFO + real CIC pull = Cycle 4 ops. **No spa.**

