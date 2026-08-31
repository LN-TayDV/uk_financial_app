# Vietnam Dependency Network — Country-in-System Model

> **Status: first-pass qualitative assessment, 2026-07-21 — Hypothesis-tier throughout, not
> project-validated.** Same epistemic posture as `siif-country-risk/README.md`: real, structured,
> honestly labeled — not a finished, data-validated model. Every rating below is directional
> (High/Medium/Low), sourced from broadly-established, widely-reported economic relationships, not
> from this project's own dataset (none exists yet). Treat every cell as a starting hypothesis for a
> future BA/data pass, not a number to build a screen on directly.
>
> **Scope and relationship to SIIF:** `siif-country-risk/` analyzes risk *for a Vietnamese company
> investing abroad* (outbound FDI direction). This document analyzes the *inverse* direction —
> Vietnam itself as a node embedded in a global network, relevant to understanding how global/
> regional shocks propagate **into** Vietnam and affect a company/project operating **inside**
> Vietnam. This fills part of the "Global/Geopolitics/Country" segment gap named in
> `macro-to-investment-readiness-2026-07-21.md` §15 — it is domain content, not methodology, so it
> lives alongside `siif-country-risk/` rather than inside the pure-methodology files.

---

## 1. Why "dependency," not "score"

Per `system-relationship-intelligence/README.md` §15's own governing rule and SIIF's own Giai đoạn 1
self-critique: a single "country score" hides more than it reveals. Vietnam's relationship with each
counterpart below is multi-dimensional (trade ≠ investment ≠ security), and — critically — the same
dependency can be **both** a vulnerability and a source of leverage depending on context (§5). This
document deliberately does not produce a single number.

## 2. Counterparts and dependency dimensions

**Counterparts assessed:** US · China · Japan · EU · Korea · ASEAN · India · Global Financial System
(the last is not a country but a system-level counterpart — USD, global capital markets, SWIFT/
correspondent banking).

**Dependency dimensions:** Trade · Investment (FDI) · Technology · Energy · Financial · Supply Chain
· Market (export-demand concentration) · Security.

## 3. Dependency Matrix (qualitative, directional — see status banner)

| Counterpart | Trade | Investment | Technology | Energy | Financial | Supply Chain | Market | Security |
|---|---|---|---|---|---|---|---|---|
| **China** | **High** — largest source of imports (intermediate goods/raw materials feeding Vietnam's export-processing model) | Medium — significant and growing FDI, not historically the largest source | Medium — mixed; some tech/equipment sourcing, but Vietnam also positions as a "China+1" alternative rather than a technology dependent | Medium — some energy-sector equipment/coal trade | Low-Medium — limited direct financial-system integration vs. trade integration | **High** — deep upstream supply-chain integration (Vietnam's export manufacturing frequently depends on Chinese intermediate inputs) | Medium — significant but not dominant as a final-demand export market | Medium-High — proximity + South China Sea /territorial-dispute dimension (see §6) |
| **US** | **High** — largest single export destination (amplified by "China+1"/trade-diversion manufacturing relocation post-2018) | Low-Medium — smaller direct FDI stock than Japan/Korea historically, but strategically significant and growing | Low-Medium — indirect (US-headquartered firms' supply chains), not a major direct technology-transfer relationship | Low | Medium — USD is the dominant invoicing/reserve currency for Vietnam's trade, creating indirect financial exposure (see §6, Fed-rate chain) | Medium — as an end-market, shapes what gets manufactured, not upstream input supply | **High** — single largest concentration of final export demand | Medium — deepening strategic partnership, not a security-dependency in the alliance sense |
| **Japan** | Medium | **High** — historically one of the top 2-3 FDI sources into Vietnam, plus a major ODA provider | Medium-High — real technology transfer via manufacturing FDI (electronics, autos, machinery) | Low-Medium | Low-Medium | Medium — Japanese FDI firms are themselves supply-chain anchors in Vietnam | Medium | Low |
| **Korea** | Medium-High | **High** — major FDI source; a small number of large Korean conglomerates (electronics manufacturing) represent an outsized share of Vietnam's export value — this concentration is itself a vulnerability, not just a dependency magnitude | Medium-High — electronics manufacturing technology transfer | Low | Low-Medium | **High** for the electronics sector specifically — single-firm/single-sector concentration risk | Medium-High (largely re-exported as part of global electronics supply chains, so overlaps with US/EU end-market exposure) | Low |
| **EU** | Medium — significant export market, supported by the EVFTA trade agreement | Low-Medium | Low-Medium | Low | Low | Low-Medium | Medium | Low |
| **ASEAN** | Medium — regional trade integration, intra-bloc supply chains | Low-Medium | Low | Low | Low | Medium — regional component sourcing | Low-Medium | Medium — regional security architecture, South China Sea multilateral dimension |
| **India** | Low-Medium — growing but not yet large in absolute terms | Low | Low | Low | Low | Low | Low | Low — emerging strategic-partnership dimension, not yet deep |
| **Global Financial System** | N/A (system-level, not bilateral) | High — Vietnam's growth model depends on continued FDI inflow from *multiple* sources simultaneously, making it sensitive to global risk-appetite cycles, not just one counterpart | N/A | N/A | **High** — USD invoicing/reserve exposure, Fed-rate sensitivity (directly reuses `README.md` §5's Fed Rate worked example), correspondent-banking/SWIFT access dependency | N/A | N/A | Low-Medium — indirect, via alliance/multilateral-institution channels |

**Honest caveat repeated from the status banner:** the High/Medium/Low ratings above are directional
judgments grounded in widely-reported, broadly-known economic relationships (export concentration,
FDI source rankings, supply-chain structure) — they are **not** sourced from a specific dataset with
stated vintage/methodology, and several cells (marked Low-Medium or Medium with less certainty) would
benefit from an actual trade/FDI data pull before being relied on for a real decision. Per
`evidence-and-validation-framework.md` §3, this entire matrix sits at **Hypothesis tier**, not higher.

## 4. Dependency → Vulnerability → Shock → Transmission → Impact (worked chains)

Using the causal template (`README.md` §5), for the three highest-magnitude dependencies identified
above:

> **China supply-chain dependency → manufacturing cost shock**
> **Input:** China trade/supply policy shift (export restriction, tariff, or a China-side economic
> slowdown reducing input availability/raising input prices)
> **Driver:** Vietnam's upstream reliance on Chinese intermediate goods for export manufacturing
> **Transmission:** Input availability/cost shock → Vietnamese manufacturers' input cost ↑ or
> lead-time ↑ → margin compression or delayed shipment
> **Intermediate variables:** Sector-specific China-input intensity (electronics > textiles > others,
> directionally — not precisely quantified here), substitution availability (ASEAN alternative
> suppliers)
> **Lag effect:** Weeks-to-1-quarter for direct input-cost pass-through; longer for
> supply-chain-relocation responses
> **Output:** Manufacturing-sector margin/cash-flow impact → feeds directly into `README.md`'s
> existing geopolitical-tension→margin-compression worked example (§5)
> **Decision impact:** Same as that example — `MAIN-CFO-03` project cash-flow screens, supply-chain
> concentration as an input to Risk (§8 Ontology `Risk` entity kind)

> **US export-market concentration → demand shock**
> **Input:** US trade policy shift or US demand slowdown (recession, tariff escalation)
> **Driver:** Vietnam's export-revenue concentration in the US market (§3, "High" Market rating)
> **Transmission:** US final demand ↓ or tariff ↑ → Vietnam export volume/price to the US ↓ →
> export-sector revenue ↓
> **Intermediate variables:** Sector-level US-export concentration, substitutability of the US market
> (can volume redirect to EU/other markets, and how fast?)
> **Lag effect:** Order-book effects can show within 1-2 quarters; structural relocation of
> production (if tariffs are the driver) plays out over multiple years
> **Output:** Export-sector revenue ↓ → feeds the existing GDP-growth chain (§5) in reverse, and the
> Global-Recession scenario worked example (§18)
> **Decision impact:** Revenue-assumption inputs to `MAIN-CFO-01`/`MAIN-CFO-04` for any
> export-exposed company/project

> **Global Financial System (USD/Fed) → financing cost shock**
> This is the **same chain already documented** as `README.md` §5's Fed Rate worked example (Fed
> policy rate → bond yield → capital flow reallocation → exchange rate pressure → ... → WACC → NPV)
> — cited here rather than duplicated, to show how the Dependency Matrix's "Global Financial System /
> Financial: High" cell connects directly to content that already exists. This is the clearest
> illustration in this document of §15's "reuse before you invent" principle actually working.

## 5. Dependency is not only risk — leverage and opportunity

Per the source request's explicit instruction not to treat dependency as risk-only:

- **China supply-chain dependency** also positions Vietnam as a credible "China+1" manufacturing
  relocation destination — the same integration that creates input-cost vulnerability (§4) is also
  the mechanism attracting relocating FDI (§3's Korea/Japan "High" Investment ratings partly reflect
  exactly this dynamic).
- **US market concentration** gives Vietnam real bargaining leverage in trade negotiations
  (market-access asymmetry cuts both ways — the US also values Vietnam as a trade-diversification
  partner away from China).
- **Korea/Japan FDI concentration**, while a vulnerability if either country's firms retrench, also
  represents a genuine competitive-advantage channel (§16's National Competitiveness pathway step) —
  real technology transfer and export-capacity building that a less-FDI-dependent economy wouldn't
  have access to.

This section is intentionally short — the point is structural (dependency has two faces), not to
exhaustively catalog every opportunity, which would need the same data rigor as §3's risk ratings.

## 6. What would raise this above Hypothesis tier

Per `evidence-and-validation-framework.md` §3's transition criteria: this document needs (a) an
actual trade/FDI/supply-chain dataset with stated source and vintage (currently absent — this is a
documentation-only pass), (b) at least one worked case study per major dependency (SIIF-style, e.g.
how did Vietnam's economy actually respond to the 2018-2019 US-China trade war escalation — a real,
analyzable historical episode this document did not have scope to research in depth), and (c) 
sector-level granularity where §3 currently states economy-wide directional ratings. None of this is
scheduled — per `README.md` §15, whether to invest in that data/research pass is a `product/10` scope
decision, not something this document commits to on its own.

**Second, independent (still Hypothesis-tier) source available (added 2026-07):**
`vietnam-blog-hypothesis-registry-2026-07.md` §6 (Chain 4/8) independently arrived at the same
directional read on China trade-dependency and debt-trap-financing risk as §3's "High" China ratings
above — corroborating, not proof (per §4's own "dependency is not only risk" framing, and per that
document's own honest finding that this class of source resolves correctly only ~⅓ of the time on
high-conviction causal claims). Treat as a second data point for whoever eventually does the real
data pass in (a)-(c) above, not as raising this document's tier on its own.
