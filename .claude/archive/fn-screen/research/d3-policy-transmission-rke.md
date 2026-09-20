# RKE — D3 Policy → DN (DG-C Transmission)

- Date: 2026-07-25
- Decision ID: **D3** / graph **DG-C**
- Owner of decision: **CFO** (primary) · Chủ DN (consume)
- Cycle #: **4** (full L1–L12 — channel completeness + surrogate field)
- Stopping criteria: **FAIL** (criterion **#5** — còn **live** CFO field n≥3 + corpus pin 20 + panel lag; design B **frozen**; **không port spa**)

## Research Progress

- [x] Scope D3 · L1–L12 cycle 4
- [x] Alternatives · UI trace · persona · Vietnam-first
- [x] Gold corpus **18** (v1+v2) — channels **A–F all covered**
- [x] Surrogate field walkthrough (not live)
- [ ] Stopping all true → **#5 blocked on live field**
- [x] Design freeze declared for Approach B

### Step A — Bind

| Field | Value |
|-------|--------|
| Decision | CS → ngành/DN → đổi giả định tiền–vốn (lag/certainty) |
| Owner | CFO / Chủ DN |
| Fear | Easy drawdown / false ease “ưu tiên = được vay” |

### Artifacts (SSOT research)

| Item | Path |
|------|------|
| Memo (this) | `research/d3-policy-transmission-rke.md` |
| Schema | `d3-seed/policy-event.schema.json` |
| Seed CT01 | `d3-seed/seed-bundle.json` |
| Gold 12+6=18 | `gold-corpus-v1.json` + `gold-corpus-v2.json` |
| Rules v1 | `rule-table-v0.json` (ver 1.0.0) |
| Priors v1 | `priors-lag-vsic-v1.md` |
| Exposures v2 | `multi-event-exposures.json` |
| User-test | `user-test-protocol.md` + `field-walkthrough-log.md` |
| Wireframe | `wireframe-traverser.md` |
| Canvases | `d3-traverser-wireframe` · `d3-cycle3-corpus` |

---

## 0. Purpose

**DG-C = transmission engine + traverser** biến điều hành VN thành patches CF/Plan có evidence — đủ A–F trên corpus 18.

---

## 1. Decision supported

Unchanged from Cycle 2–3. Multi-channel stack (credit+tax+FX+land+capex) now demoed on Demo ABC.

---

## 2. LEVEL digest (Cycle 4)

| L | Finding | Evidence | Open |
|---|---------|----------|------|
| 1 | Design B frozen; UI không còn là câu hỏi chính | wireframe+rules | Live UX timing |
| 2 | FX soft tighten → importer COGS; public capex lag 6–9m | gold v2 | Panel |
| 3 | **A–F covered** @18 events | coverage v2 | Pin TT follow-on; →20 |
| 4 | Soft FX ≠ hard Luật; surrogate ≠ field | walkthrough | Live n≥3 |
| 5 | ABC patches include R6 FX + public demand flag | exposures v2 | — |
| 6 | Surrogate 0 false-ease; live unchecked | field-walkthrough-log | Recruit CFO |
| 7 | No new UI pattern beyond Cycle 2 wireframe | — | — |
| 8 | Engine complete for v1 rules+stacking+SOE | rule-table | Persist store |
| 9 | AI still draft-only | schema | — |
| 10 | VN-only corpus | gold | Official VSIC map |
| 11 | Gap vs Bloomberg still product moat | — | — |
| 12 | **Diminishing returns on design.** Remaining #5 = external validation humans + ops corpus polish. Shipping spa now = skill violation. | — | Cycle 5 only if live fails bars |

---

## 3. DG delta

- +C_FXAdmin events (2) · +E_PublicCapex (2) · +room open 2025 · +agri follow-on soft  
- ABC Exposure + FX + public-demand flags  
- Design freeze: no new Approach  

---

## 4–5. Approaches / alternative

Unchanged: B chosen; Heat score rejected; chat-first deferred.

---

## 6. UI traceability

Unchanged wireframe + mandatory banner + soft/hard badges + multi-event stack list. **No spa delta this cycle.**

---

## 7–8. Data / AI

Corpus 18; missing live logs. AI: draft only + humanConfirmed.

---

## 9. Blind spots

### Block #5 (material for *permission to ship UI*)

1. **Live CFO field** n≥3 (surrogate insufficient)  
2. Corpus polish 18→20 + exact TT code for agri follow-on  
3. Optional: lawyer sample 3 labels; panel lag  

### Not blocking design anymore

- “How does traverser work?” — answered  
- Channel coverage A–F — answered  
- Stacking rules — answered  

### Return to L1?

**Only if live field fails** false-ease or Δ-assumption bars. Otherwise Cycle 5 = **ops validation**, then PASS → Hub port.

---

## 10. Permission to build UI

- [ ] Five criteria ← **#5 FAIL** (live field)
- [x] Persona + surrogate walkthrough
- [x] Vietnam-first

| # | Status |
|---|--------|
| 1 Multi-source | PASS |
| 2 Trade-offs | PASS |
| 3 UI↔decision | PASS |
| 4 Alternative | PASS |
| 5 No material left | **FAIL** — live CFO still material for ship gate |

**Verdict:** Todolist research Cycles 1–4 **complete** for agent-executable work. **Spa/Hub port SKIP.** Next human/ops: run `user-test-protocol.md` live → if pass bars, mark #5 PASS and port Traverser tab into DATA-01.

---

## Appendix — Cycle log

| Cycle | Delivered | Stop |
|-------|-----------|------|
| 1 | Choose B | FAIL #5 |
| 2 | Seed+rules v0+wireframe | FAIL #5 |
| 3 | Gold 12 · dry-run · rules/priors v1 | FAIL #5 |
| 4 | Gold 18 A–F · surrogate field · exposures v2 · **design freeze** | FAIL #5 (live only) |
