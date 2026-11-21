# Strategic Design

SOURCE: Learning Domain-Driven Design (Vlad Khononov, O'Reilly 2022)
Ch1 p3-19 · Ch11 p169-172

## CONCEPT: Business Domain
- A company's main area of activity — the service it provides to clients.
- A company can operate in MULTIPLE business domains (Amazon = retail + cloud; Uber = rideshare + food delivery + bikes).
- Companies may CHANGE their business domains often (Nokia: wood → rubber → telecom → mobile).

## CONCEPT: Subdomain
- A fine-grained area of business activity. All subdomains together form the business domain.
- A subdomain is a set of interrelated, coherent use cases (same actor, same entities, closely related data).
- Subdomains must INTERACT to achieve the company's goals. No single subdomain alone makes a profitable company.

## Three types of subdomains — DECISION RULE

| Type | Competitive Advantage | Complexity | Volatility | Implementation | Problem |
|---|---|---|---|---|---|
| **Core** | YES | High | High | In-house | Interesting |
| **Generic** | No | High | Low | Buy/adopt | Solved |
| **Supporting** | No | Low | Low | In-house/outsource | Obvious |

SOURCE: Ch1 printed p11, Table 1-1

### Core Subdomain — DECISION RULE
- CONCEPT: What the company does DIFFERENTLY from competitors.
- WHY: It is the company's strategy for differentiation and profitability.
- PROBLEM: How do I identify what my company uniquely does?
- INPUT: Company strategy, competitive landscape, "secret sauce".
- DECISION: A subdomain is Core if it provides competitive advantage. It may be technical OR non-technical (jewelry design, manual fraud analysis).
- OUTPUT: Core subdomain identified.
- TRADE-OFF: Core subdomains are complex and volatile — high engineering investment, high risk if wrong.
- COMMON MISTAKE: Assuming competitive advantage must be technical. It can be design, talent, process.
- WHEN TO USE: When identifying where to invest engineering effort.
- WHEN NOT TO USE: For commodity functions everyone does the same way.
- VALIDATION: Ask "Could someone pay for this subdomain as a standalone product?" If yes → likely Core.
- SOURCE: Ch1 p4-10

### Generic Subdomain — DECISION RULE
- CONCEPT: Business activities ALL companies perform the SAME way.
- WHY: No innovation needed; battle-tested implementations exist.
- DECISION: Buy or adopt an off-the-shelf / open-source solution.
- TRADE-OFF: Lower cost, less differentiation, vendor lock-in.
- COMMON MISTAKE: Building a generic subdomain in-house when a solution exists.
- WHEN NOT TO USE: When the problem IS your competitive advantage.
- VALIDATION: Ask "Would using the same solution as my competitors impact my business?" If no → Generic.
- SOURCE: Ch1 p5, p9-10

### Supporting Subdomain — DECISION RULE
- CONCEPT: Supports the business but provides NO competitive advantage.
- WHY: The company must implement it, but it is simple (CRUD/ETL) and infrequently changing.
- DECISION: Implement in-house or outsource. Do NOT assign most-senior talent. Do NOT use elaborate patterns.
- TRADE-OFF: Cheap to build, easy to cut corners, good training ground for junior talent.
- COMMON MISTAKE: Treating a supporting subdomain as Core and over-engineering it.
- VALIDATION: Ask "Does the business logic resemble CRUD/ETL, or complex algorithms/rules/invariants?" CRUD → Supporting.
- SOURCE: Ch1 p6, p10

## Subdomain type evolution — DECISION RULE
- SOURCE: Ch11 p169-172
- Core → Generic: Competitor solves it better/cheaper (BuyIT delivery algorithm → DeliverIT).
- Generic → Core: Company invests in-house (Amazon infrastructure → AWS).
- Supporting → Generic: Open-source solution becomes available.
- Supporting → Core: Complexity grows and enhances profitability.
- Core → Supporting: Complexity is not justified; cut to minimum.
- Generic → Supporting: External solution abandoned for in-house.
- SIGNAL: "Pain" when evolving the model = subdomain type may be changing.

## Subdomain boundary identification — METHOD
- SOURCE: Ch1 printed p11-13
- Start from company departments/org units (coarse-grained).
- Drill down: a "customer service department" may contain help desk (generic), shift management (supporting), routing algorithm (core).
- STOP rule: subdomains = sets of coherent use cases (same actor, same entities, same data).
- For Core: distill as much as possible. For Supporting/Generic: stop when no new design insight emerges.
- FOCUS ON ESSENTIALS: ignore business functions not related to software.

## Domain Expert — CONCEPT
- SOURCE: Ch1 p17; Ch2 p22
- Subject matter experts who know the intricacies of the business.
- NOT analysts, NOT engineers. They are the origin of all business knowledge.
- Rule of thumb: they are the people coming up with requirements OR the end users.