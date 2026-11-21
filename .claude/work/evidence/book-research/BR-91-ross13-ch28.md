# BR-91-ross13-ch28 — Ross, Westerfield, Jaffe: Corporate Finance 13th Ed — Chapter 28: Credit and Inventory Management

**Source:** CF_ROSS13.txt — Ross, Westerfield, Jaffe, 13th Ed.
**Extraction:** Chapter 28 spans lines ~72135–73976 (pages ~853–879; PART VII Short-Term Finance)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-91-ross13-ch28-001 — Accounts Receivable and Terms of the Sale

| Field | Value |
|-------|-------|
| evidence_id | BR-91-ross13-ch28-001 |
| book | CF_ROSS13.txt — Ross, Westerfield, Jaffe, 13th Ed. |
| chapter | 28 |
| section | 28.1 Accounts Receivable and Credit Policy; 28.2 Terms of the Sale |
| page | ~853–857 |
| content_supported | **Receivables identity:** Accounts receivable = Average daily sales × ACP (average collection period) (Eq 28.1). **Terms of sale (3 elements):** (1) credit period, (2) cash discount & discount period, (3) credit instrument. Notation "2/10, net 60" = 2% discount if paid in 10 days, else full amount in 60 days. **Credit period** usually 30–120 days; net credit period vs cash discount period. **Invoice date** conventions: ROG (receipt of goods), EOM (end of month), MOM, seasonal dating. **Length of credit period** driven by buyer's inventory & operating cycle (buyer's operating cycle = upper bound), perishability/collateral value, consumer demand, cost/profitability/standardization, credit risk, account size, competition, customer type. **Cash discounts** speed collection; cost of forgoing: e.g., 2/10 net 30 → 20 days' credit at $20/$980 = 2.0408%/20-day → EAR = 1.020408^18.25 − 1 = **44.59%** (Eq: very expensive financing). **Credit instruments:** open account (invoice), promissory note, commercial draft (sight draft / time draft → trade acceptance; banker's acceptance if bank accepts), conditional sales contract. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | FIN-002 (receivables/credit), FIN-005 (terms of sale), CFN-002 (NPV of credit) |
| linked_test | none-yet |
| source_file | `BR-91-ross13-ch28.md` |

---

## BR-91-ross13-ch28-002 — Credit Policy Analysis, Optimal Policy, and Credit Analysis

| Field | Value |
|-------|-------|
| evidence_id | BR-91-ross13-ch28-002 |
| book | CF_ROSS13.txt — Ross, Westerfield, Jaffe, 13th Ed. |
| chapter | 28 |
| section | 28.3 Analyzing Credit Policy; 28.4 Optimal Credit Policy; 28.5 Credit Analysis; 28.6 Collection Policy |
| page | ~857–865 |
| content_supported | **28.3 Five credit-policy factors:** revenue effects, cost effects, cost of debt, probability of nonpayment, cash discount. **NPV of switching (Locust Software):** cash flow old = (P−v)Q; new = (P−v)Q′; incremental = (P−v)(Q′−Q); PV = [(P−v)(Q′−Q)]/R (Eq 28.4); cost of switching = PQ + v(Q′−Q) (Eq 28.5); NPV = −[PQ+v(Q′−Q)] + [(P−v)(Q′−Q)]/R (Eq 28.6). Locust: P=$49, v=$20, Q=100, Q′=110, R=2%/mo → NPV = −$5,100 + $290/.02 = **$9,400**. Break-even ΔQ = PQ/[(P−v)/R − v] = 3.43 units (Eq 28.7). **28.4 Optimal credit policy:** minimize total credit cost curve = carrying costs (required return on receivables + bad-debt losses + management costs) + opportunity costs (lost profit from refused credit) (Fig 28.1). Credit function organized via factor, credit insurance, or **captive finance company** (e.g., Ford Motor Credit). **28.5 Credit analysis:** one-time sale NPV = −v + (1−π)P/(1+R) (Eq 28.8; Locust π=20% → $18.43; break-even π=58.4%); repeat business NPV = −v + (1−π)(P−v)/R (Eq 28.9; even 90% default → $125). Five Cs of credit: Character, Capacity, Capital, Collateral, Conditions; credit scoring. **28.6 Collection policy:** monitor ACP & aging schedule; collection sequence (delinquency letter → phone → agency → legal). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | FIN-002 (credit policy NPV), CFN-002 (NPV), FRM-002 (default risk), FIN-005 (credit analysis) |
| linked_test | none-yet |
| source_file | `BR-91-ross13-ch28.md` |

---

## BR-91-ross13-ch28-003 — Inventory Management: Types, Costs, ABC, and EOQ

| Field | Value |
|-------|-------|
| evidence_id | BR-91-ross13-ch28-003 |
| book | CF_ROSS13.txt — Ross, Westerfield, Jaffe, 13th Ed. |
| chapter | 28 |
| section | 28.7 Inventory Management; 28.8 Inventory Management Techniques |
| page | ~865–875 |
| content_supported | **28.7 Inventory types:** raw materials, work-in-progress, finished goods (one firm's raw material is another's finished good); liquidity differs (commodity raw materials liquid; WIP ≈ scrap value); **dependent (derived) demand** for components vs **independent demand** for finished goods. **Inventory costs:** carrying costs (storage/tracking, insurance/taxes, obsolescence/deterioration/theft, opportunity cost of capital — roughly 20%–40% of inventory value/yr) vs shortage/restocking costs (order/setup + safety-reserve opportunity losses). Goal: minimize sum. **28.8 Techniques:** (1) **ABC approach** — A items ≈10% of count but >50% of value (monitor closely, low levels); C items (nuts/bolts) cheap, large quantities; B in between. (2) **EOQ model** — carrying = (Q/2)×CC (Eq 28.10); restocking = F×(T/Q) (Eq 28.11); total = (Q/2)CC + F(T/Q) (Eq 28.12); optimum where carrying = restocking → **Q\* = √(2T×F/CC)** (Eq 28.15). Eyssell: T=46,800, F=$50, CC=$.75 → EOQ = 2,498 units. (3) Extensions: **safety stocks** (min inventory level) and **reorder points** (order before zero for delivery lag). (4) **Derived-demand:** MRP (materials requirements planning) and **JIT** (just-in-time; Japanese keiretsu; kanban "card" signal). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | FIN-005 (inventory/EOQ), FIN-002 (operating cycle), ORD-001 (operations) |
| linked_test | none-yet |
| source_file | `BR-91-ross13-ch28.md` |

---

## Chapter Summary

Chapter 28 covers credit and inventory management: the receivables identity and terms of sale — credit period, cash discounts (forgoing 2/10 net 30 costs ~44.59% EAR), and credit instruments (28.1–28.2); credit-policy NPV analysis (Locust Software, break-even), the optimal credit policy (total credit cost curve), credit analysis (one-time vs repeat business, five Cs), and collection policy (aging schedule) (28.3–28.6); and inventory management — types (raw materials/WIP/finished), carrying vs shortage costs, the ABC approach, the EOQ model (Q* = √(2TF/CC)), safety stocks/reorder points, and MRP/JIT (28.7–28.8). Examples: Locust Software, Eyssell Corporation, Ford Motor Credit, Dell, Toyota.

**Related evidence:** BR-84-ross13-ch27 (cash management); BR-83-ross13-ch26 (short-term finance/cash cycle); BR-86-cfinv5-ch20 (M&A); BR-92-ross13-ch29 (mergers & acquisitions)