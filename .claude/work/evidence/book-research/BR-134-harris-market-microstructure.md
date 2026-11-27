# BR-134 — Harris, Trading & Exchanges: Market Microstructure (Orders, Structures, Index Markets)

**Book:** Trading and Exchanges: Market Microstructure for Practitioners — Larry Harris, Oxford (Practitioners Draft Copy), 113 PDF pp
**File:** `Trading-Exchanges-Market-Microstructure-Practitioners Draft Copy.pdf`
**Chapters covered:** Ch1 Market Microstructure (overview), Ch2 Orders & Order Properties, Ch3/6 Market Structures & Order-driven Markets (precedence rules), Ch23 Index & Portfolio Markets
**Evidence state:** VERIFIED (extracted via `pdftotext`, content directly legible)
**Batch:** K4 — priority for SEC, TSX, ORD
**Date:** 2026-11-26

---

## 1. Market Microstructure Definition (Ch1) — VERIFIED
- Market microstructure = branch of financial economics investigating trading & organization of markets; grew in importance since Oct 1987 crash (Ch1).
- Quote-driven systems: dealers arrange most trades with customers; order-driven systems: trades arranged by order precedence rules matching buyers/sellers + trade pricing rules (Ch2).
- Order routing systems send orders customer→broker→dealer→market→market; also report fills (Ch2).

## 2. Order Types & Properties (Ch2) — VERIFIED
- Limit orders, market orders, stop orders; displayed limit orders; limit order book (Ch2).
- Decimal pricing: prices integer multiples of 0.01 (vs former sixteenths); traders consider clustering of limit-order prices (Ch2).
- Call market auctions: many continuous order-driven exchanges open with call auction; governments sell bonds via call auctions; pari-mutuel betting = call market auction (Ch2).

## 3. Order-Driven Markets & Precedence Rules (Ch6) — VERIFIED
- Order-driven markets: oral auctions, single-price auctions, continuous electronic auctions, crossing networks; almost all major world exchanges are order-driven (Ch6).
- Order precedence rules (Ch6.1.1): primary = **price priority** (best bid/offer precedence; cannot accept inferior price); secondary varies — futures use **time precedence** (first to improve best bid/offer); US stock exchanges use **public order precedence** then time precedence (Ch6.1.1.1–2).
- Time precedence rewards aggressive price improvement → encourages price competition; "leapfrog" (Ch6.1.1.2).
- Tick size effect: too small weakens time precedence (less price competition); too large discourages price improvement (expense) (Ch6).

## 4. Brokers vs Dealers (Ch2) — VERIFIED
- Brokers = agents arranging trades for clients (commissions); dealers = trade with clients (principal); brokers search for best displayed limit price (Ch2).

## 5. Index & Portfolio Markets (Ch23) — VERIFIED
- Index trading = major 20th-century innovation; nominal $ value of equity-index trading > underlying securities (Ch23).
- Index products: index futures, index options, index funds (replicate price indexes); let speculators bet on index risk or hedge firm-specific risk (Ch23).
- Index products generally LEAD changes in cash index ("tail that wags the dog") (Ch23).
- Price indexes computation & index-fund management (Ch23.1).

## 6. Market Quality & Regulation Questions (Ch1) — VERIFIED
- Market quality dimensions: liquidity, transaction costs, volatility, informative prices, trader profits (Ch1).
- Open regulatory questions: central limit order book? quote- vs order-driven? floor vs screen? market linkage speed? trading hours? who sees the limit order book? who owns market data? (Ch1).

---

## 7. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| QuoteDrivenVsOrderDriven | Structure | SEC/TSX | BR-134 §1, Ch2 |
| LimitOrder / MarketOrder / StopOrder | Order type | ORD | BR-134 §2, Ch2 |
| LimitOrderBook / Display | Data structure | SEC/TSX | BR-134 §2, Ch2 |
| PricePriority / TimePrecedence / PublicOrderPrecedence | Rule | ORD/SEC | BR-134 §3, Ch6.1.1 |
| TickSize effect on competition | Parameter | SEC/ORD | BR-134 §3, Ch6 |
| CallAuction / ContinuousAuction | Mechanism | SEC/TSX | BR-134 §2–3 |
| IndexProduct / IndexFund | Instrument | SEC/PFL | BR-134 §5, Ch23 |
| MarketQuality (liquidity/cost/vol/info) | Metric | SEC/ANL | BR-134 §6, Ch1 |

---

## 8. Cross-Check
- Price/time precedence CONSISTENT with BR-132 pairs-trading execution & BR-124 futures order handling.
- Index products/funds CONSISTENT with BR-120 mutual funds/ETFs & BR-129 global index investing.
- Tick size / spread CONSISTENT with BR-110 transaction costs & BR-133 high-frequency volatility.
- Order-driven vs quote-driven CONSISTENT with ORD design-intent (plan M-01) & SEC price charts SoT.

---

## 9. Quality Gate
- [x] TXT extract readable (Harris draft content legible)
- [x] Concepts mapped to bounded context + screen (SEC/TSX/ORD)
- [x] Every concept has Book + Chapter evidence
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — quote-driven L23, order-driven L24, precedence rules L25, limit order L59, price priority L174, time precedence L173, public order precedence L173, call market L64, tick L231, decimal L42, Brokers are agents L263, market quality L37, limit order book L669 (harris-orders.txt); stop orders L585 (harris-toc.txt); Index products L42, tail that wags L59, index funds L46, Price Indexes L47 (harris-spreads.txt) all FOUND)

---

## 10. Notes / Limitations
- This is an abridged "Practitioners Draft Copy" (113 PDF pp), not the full 350pp published book; bid/ask-spread decomposition (full Ch10) & informed-trader (Ch7) chapters not in draft — INVENTORIED for full edition.
- English text, clean extraction.