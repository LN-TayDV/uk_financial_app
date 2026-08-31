# Theory Library — Economic, Political Economy & Competitiveness Schools

> Referenced from [README.md](README.md). This catalogs theoretical lenses a domain doc can cite
> to ground a causal claim (README §5/§9) — it does **not** rank schools as right/wrong. Per the
> Knowledge Conflict Framework in
> [evidence-and-validation-framework.md](evidence-and-validation-framework.md) §4, competing schools
> are expected to coexist; a domain doc should name *which* lens it's using and why that lens fits
> the scope, not assert one school as universally correct.

---

## 1. Economic Theory Library

| School | Core concepts | Main assumptions | Strengths | Weaknesses | Typical application here | Variables it explains well | Variables it doesn't explain |
|---|---|---|---|---|---|---|---|
| **Classical** | Say's Law, self-correcting markets, long-run neutrality of money | Flexible prices/wages, rational agents, full information | Clean long-run equilibrium logic | Poor fit for short-run/sticky-price dynamics | Long-run growth framing for `financial-screens` valuation horizons | Long-run price levels, resource allocation | Short-run unemployment, sticky-price shocks |
| **Keynesian** | Aggregate demand, sticky wages/prices, liquidity preference | Prices sticky short-run, demand shortfalls possible | Explains recessions/demand shocks well | Weak on supply-side/long-run growth | Interpreting a macro-layer chain's short-run transmission lag (README §5/§9) | Short-run output gaps, unemployment | Long-run productivity growth |
| **Monetarism** | Money supply drives nominal variables, velocity roughly stable | Stable money-demand function | Simple, strong empirical link money↔inflation historically | Velocity instability post-2008 weakened the core claim | Grounding a policy-rate → money-supply link in a future macro-layer chain | Inflation, nominal GDP | Real-sector structural change |
| **New Classical** | Rational expectations, policy ineffectiveness (anticipated) | Agents form expectations using all available info | Explains why anticipated policy has muted real effects | Assumes information/rationality often absent in practice | Explaining why a well-telegraphed Fed move has smaller-than-naive market impact | Anticipated-policy non-effects | Behavioral/informational frictions |
| **New Keynesian** | Micro-founded sticky prices, monopolistic competition | Price rigidity has a rational (menu-cost) micro-basis | Bridges Keynesian short-run with rational micro-foundations | Complex, calibration-heavy | Standard modern central-bank modeling lens — likely default for a macro-layer doc | Short-run policy transmission with micro grounding | Structural/institutional variation across countries |
| **Austrian School** | Malinvestment, business cycle from credit expansion, subjective value | Credit expansion distorts capital allocation | Strong narrative for boom-bust/credit-cycle chains | Largely non-quantitative, hard to test empirically | Framing SIIF's capital-flow reversal chains (Chain 1) qualitatively | Credit-driven boom-bust narratives | Precise quantitative prediction |
| **Institutional Economics** | Institutions shape economic outcomes, transaction costs | Institutions are not neutral/frictionless | Explains why identical shocks produce different outcomes across countries (SIIF Chain 2 directly) | Less precise on magnitude/timing | **Primary lens for SIIF's Chain 2** ("thể chế là bộ điều tiết") | Cross-country divergence under similar shocks | Pure market-price dynamics |
| **New Institutional Economics** | Property rights, transaction costs, contract enforcement | Enforcement costs are real and vary | Explains investment-climate variation directly relevant to FDI decisions | Overlaps heavily with plain Institutional Economics | Grounding SIIF Taxonomy G (legal/investment protection) | Property-rights-sensitive investment behavior | Macro aggregate dynamics |
| **Development Economics** | Poverty traps, structural transformation, dual economies | Developing economies have structurally different dynamics than developed | Fits SIIF's outbound-FDI-to-frontier/emerging-market framing | Fragmented sub-theories, no single unified model | Framing country-risk taxonomy for EM/frontier destinations | Structural transformation, poverty dynamics | Advanced-economy fine-tuning questions |
| **Political Economy** | Power, distribution, state-market interaction | Economic outcomes are politically contested, not neutral | Directly explains policy choice, not just policy effect | Can be under-quantified without discipline | **Primary lens for the Political Economy Theory Library** (§2 below) | Why a policy was chosen | Pure efficiency-only predictions |
| **Public Choice** | Politicians/bureaucrats as self-interested rational actors | Political actors respond to incentives like economic actors | Explains rent-seeking, regulatory capture (relevant to SIIF Taxonomy C institutions) | Can over-cynically reduce all policy to self-interest | Explaining why an institutionally-weak state's policy responses diverge from stated goals | Regulatory capture, rent-seeking | Genuine public-interest-driven policy |
| **Behavioral Economics** | Bounded rationality, heuristics, biases | Agents systematically deviate from full rationality | Explains investor overreaction, herding (relevant to capital-flow reversal chains) | Harder to build clean predictive models from | Explaining sharper-than-fundamentals capital flight in SIIF Chain 1 | Investor over/under-reaction | Long-run equilibrium behavior |
| **Complexity Economics** | Emergent behavior, non-equilibrium dynamics, networks | Economy is a complex adaptive system, not a system that clears to equilibrium | Fits Network Analysis / Agent-Based Modeling (quant framework file) naturally | Hard to derive clean testable predictions | Framing multi-actor systemic contagion (banking-system stress spreading) | Systemic/contagion dynamics | Simple bivariate causal claims |
| **Evolutionary Economics** | Path dependency, selection, innovation diffusion | Firms/institutions evolve via variation-selection, not optimization | Explains persistence of "inefficient" institutions over time | Weak on short-run prediction | Explaining SIIF's "historical dependency" edge type in practice | Long-run institutional persistence | Short-run market-clearing questions |
| **Innovation Economics** | R&D, technology diffusion, absorptive capacity | Innovation is a distinct driver of growth, not just capital/labor | Grounds a future "Technology Flow" edge / Innovation Capacity national-system component | Data-hungry, hard to measure in frontier markets | Framing national competitiveness §3's innovation-capacity component | Productivity growth from technology | Short-run financial dynamics |
| **Growth Theory** (Solow, endogenous growth) | Capital accumulation, technology, human capital as growth drivers | Diminishing returns to capital (Solow) or not (endogenous) | Standard long-run growth decomposition | Doesn't explain short/medium-run volatility | Long-run country-competitiveness comparison | Long-run GDP growth drivers | Business-cycle-frequency dynamics |
| **Trade Theory** (Ricardo → Heckscher-Ohlin → New Trade Theory) | Comparative advantage, factor endowments, increasing returns | Varies by vintage — from perfect competition to imperfect competition/scale economies | Explains trade-network edges (README §9), supply-chain exposure | Classical versions weak on intra-industry trade, geography | Grounding SIIF's Trade Network / Supply Chain relationship types | Trade patterns, comparative specialization | Firm-level capital-structure decisions |
| **Industrial Organization** | Market structure, competitive strategy, entry/exit | Firm behavior depends on market structure (concentration, barriers) | Bridges macro/national theory down to Enterprise-layer entities (README §8) | Primarily micro — doesn't scale to national system modeling directly | Connecting Industry-layer entities to Enterprise-layer decisions | Firm competitive behavior, industry structure | National-level macro aggregates |

## 2. Political Economy Theory

*Descriptive, not evaluative — per the source instruction, this section explains how each concept
accounts for phenomena without ranking political systems as better/worse.*

| Concept | What it explains | How it connects to existing repo content |
|---|---|---|
| **Institutions** | Why identical shocks produce different national outcomes | Direct grounding for SIIF Chain 2; SIIF Taxonomy C (institutional quality, WGI subset) |
| **State Capacity** | Whether a government can actually implement a chosen policy, independent of intent | Explains gap between announced policy and observed outcome in weak-capacity states |
| **Governance** | Quality of public-sector decision processes | Overlaps with Institutions; SIIF already uses WGI indicators here |
| **Property Rights** | Investment security, expropriation risk | Direct grounding for SIIF Taxonomy G (legal/investment protection) |
| **Rent Seeking** | Why resources get diverted to non-productive influence-seeking | Explains why some institutionally-weak states show persistent inefficiency despite resource wealth |
| **Elite Competition** | Political instability driven by intra-elite conflict, not just state-vs-society | Relevant to SIIF's political-risk layer beyond simple regime-type coding |
| **Political Stability** | Baseline continuity of governing arrangements | Already a WGI-family indicator SIIF references |
| **Regulatory Quality** | Predictability/consistency of the rules businesses face | Already a WGI-family indicator SIIF references |
| **Democracy / Authoritarian Systems** | Two structurally different feedback mechanisms between citizens and policy | Explains *why* Chain 2's institutional-response-style divergence (Malaysia vs. Argentina/Venezuela examples) occurs — regime type shapes which corrective mechanisms are available |
| **Bureaucratic Capacity** | Whether implementation agencies can execute complex policy reliably | Related to but distinct from State Capacity — capacity can vary agency-by-agency within one state |

## 3. National Competitiveness Theory

| Theory | Core claim | Application here |
|---|---|---|
| **Michael Porter (Diamond Model / Competitive Advantage of Nations)** | National competitiveness emerges from factor conditions, demand conditions, related industries, firm strategy/rivalry | Standard reference frame for README §10's National System Model industry/enterprise components |
| **Resource-Based View (RBV)** | Firm advantage comes from valuable, rare, inimitable internal resources | Enterprise-layer entity framing (README §8) for competitive-advantage questions |
| **Dynamic Capabilities** | Advantage comes from the ability to reconfigure resources as conditions change, not a static resource stock | Relevant to how a firm/country adapts *after* a shock (README §5's "Output" step), not just initial-condition advantage |
| **Global Value Chain (GVC)** | Production is fragmented across countries; position in the chain (not just presence) determines value capture | Grounds Supply Chain edge type (README §9) and cross-border FDI framing for SIIF |
| **National Innovation System** | Innovation capacity depends on the interaction of firms, universities, government, not firms alone | Grounds README §10's Innovation Capacity / Education System components |
| **Competitive Dynamics** | Firm strategy is shaped by rival firms' moves, not just static market structure | Enterprise-layer, most relevant once a Portfolio/Investment-Decision layer doc exists |
| **Industrial Cluster Theory** | Geographic concentration of related firms/institutions raises productivity | Relevant to Industry-layer entity framing, largely unused in the repo today |
| **Comparative Advantage** (classical trade) | Countries specialize per relative (not absolute) efficiency | Baseline trade-theory grounding, see Trade Theory row in §1 |
| **Competitive Advantage** (Porter, firm-level) | Cost or differentiation advantage sustained through strategic positioning | Distinguishes firm-level (this) from country-level (Diamond Model) — don't conflate the two when grounding a claim |
| **Strategic Trade Theory** | Under imperfect competition, government intervention (subsidies, protection) can shift rents toward domestic firms | Relevant lens for Industrial Policy layer in README §1's domain stack, currently undocumented |

---

## How to use this file

When a domain doc (SIIF or a future one) grounds a causal claim, it can cite one or more rows here
as the theoretical lens, consistent with README §9's Evidence Level property. **Citing a theory is
not the same as validating a claim** — see
[evidence-and-validation-framework.md](evidence-and-validation-framework.md) for how a cited theory,
plus assumptions and evidence, combine into an honest confidence label.
