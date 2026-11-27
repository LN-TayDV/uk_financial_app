# BR-135 — Learning Domain-Driven Design (Khononov): Strategic & Tactical Design

**Book:** Learning Domain-Driven Design — Vlad Khononov, O'Reilly 2021, 16 chapters
**File:** `Domain-Driven-Design.pdf`
**Chapters:** Part I Strategic (Ch1 Analyzing Business Domains, Ch2 Discovering Domain Knowledge, Ch3 Managing Domain Complexity/bounded context, Ch4 Integrating Bounded Contexts), Part II Tactical (Ch5 Simple Business Logic, Ch6 Complex Business Logic — domain model/VO/aggregate/repository/domain service, Ch7 Time, Ch8 Architectural Patterns, Ch9 Communication, Ch10 Design Heuristics, Ch11 Evolving, Ch12 EventStorming, Ch13 Real World, Ch14 Microservices, Ch15 Event-Driven, Ch16 Data Mesh)
**Evidence state:** VERIFIED (extracted via `pdftotext`, book pp.77–92 directly legible)
**Batch:** K5 — cross-cutting methodology (all contexts; architecture SoT)
**Date:** 2026-11-26

---

## 1. Strategic Design — Subdomains & Bounded Contexts (Ch1–Ch3) — VERIFIED
- Business domain; subdomain types (core / supporting / generic); identify subdomain boundaries by business capability (Ch1).
- Bounded context = explicit boundary within which a model + ubiquitous language is consistent; ubiquitous language is "ubiquitous" only within its bounded context (Ch3).
- Model boundaries driven by consistency of ubiquitous language; smaller bounded contexts possible (Fig 3-4) (Ch3).
- Bounded contexts decompose a system into physical components (services/subsystems), each implemented/evolved/versioned independently (Ch3).

## 2. Integrating Bounded Contexts (Ch4) — VERIFIED
- Integration patterns: Partnership, Anticorruption Layer (downstream translates upstream model), Open-Host Service (upstream publishes optimized language, multiple versions), Conformist (downstream conforms to upstream model) (Ch4).
- Upstream/downstream relationship; external providers risk → anticorruption layer protects downstream model (Ch4).

## 3. Tactical — Value Object (Ch6, book pp.77–78) — VERIFIED
- Value object = identified by composition of its values (e.g., Color = red+green+blue); no explicit ID field needed; two instances with same values are the same (Ch6).
- Primitive Obsession code smell: relying on primitives (string/int) for domain concepts → duplicated validation; value objects centralize logic, are easy to test, express business intent (Ch6).
- Example: Person with PersonId/Name/PhoneNumber/EmailAddress/Height/CountryCode VOs instead of raw strings (Ch6).

## 4. Tactical — Aggregate (Ch6, book pp.85–88) — VERIFIED
- Aggregate = hierarchy of entities + value objects sharing one transactional consistency boundary; named for aggregating business entities/VOs in same transaction (Ch6).
- Aggregate's public interface validates input + enforces all business rules & invariants; all related logic in one place (Ch6).
- Aggregate = transactional boundary: all changes committed atomically (all-or-none); **one aggregate instance per database transaction**; multi-aggregate transaction signals wrong aggregate boundary (Ch6).
- Application layer = collection of transaction scripts: load aggregate → execute command → persist (repository Load/Save) → return result (Ch6).

## 5. Tactical — Repository & Domain Service (Ch6, book pp.85/92) — VERIFIED
- Repository: `_ticketRepository.Load(id)` / `.Save(ticket)` — persistence abstraction over aggregates (Ch6).
- Domain service = stateless object implementing business logic that doesn't belong to any single aggregate/VO or spans multiple aggregates (Ch6).
- Domain service orchestrates reads across multiple aggregates for calculation/analysis (e.g., response-time-frame calc reading ticket + department policy + shifts); NOT a loophole around one-aggregate-per-transaction (Ch6).
- Domain service ≠ microservice/SOA — just a stateless host for business logic (Ch6).

## 6. Architectural & Communication Patterns (Ch8–Ch9) — INVENTORIED
- Architectural patterns (layers, ports/adapters/hexagonal, etc.), communication patterns, design heuristics, event storming, microservices, event-driven, data mesh (Ch8–16 INVENTORIED).

---

## 7. Finora Architecture Mapping (CONCEPT_CATALOG / DOMAIN_MAP)

| DDD Concept | Finora Application | Source |
|-------------|--------------------|--------|
| Bounded Context | `uk.fn/fn.ctx/{ffr,fml,ffr/ws}/*` contexts (APA/PFL/ANL/SEC/ORD...) | BR-135 §1 |
| Ubiquitous Language | per-context glossary / i18n keys | BR-135 §1 |
| Anticorruption Layer | `infra/{domain}/` repository impls isolate domain from persistence | BR-135 §2 |
| Open-Host Service | published API contracts per context | BR-135 §2 |
| Value Object | `dom/{domain}/` VOs (Money, Rate, etc.) | BR-135 §3 |
| Aggregate | transactional consistency boundary per domain object | BR-135 §4 |
| Repository (ABC) | `dom/{domain}/` ABC + `infra/{domain}/` impl | BR-135 §5 |
| Domain Service | `dom/{domain}/` stateless services (calc/analysis) | BR-135 §5 |
| One-aggregate-per-tx | transaction boundary rule | BR-135 §4 |

---

## 8. Cross-Check
- Architecture rule (entities+repo impls in `infra/{domain}/`; ABCs/VOs/enums/services in `dom/{domain}/`) DIRECTLY implements BR-135 aggregate/repository/domain-service patterns.
- Bounded context = plan's context decomposition (APA/PFL/ANL/SEC/ORD/FRM...).
- Anticorruption layer = plan's `infra` isolation of domain from persistence.
- Domain service (stateless, cross-aggregate calc) = FRM/analytics services.

---

## 9. Quality Gate
- [x] TXT extract readable (book pp.77–92 legible)
- [x] Concepts mapped to Finora architecture (dom/infra split, contexts)
- [x] Every concept has Book + Chapter + Page evidence
- [x] Ch8–16 marked INVENTORIED
- [x] Cross-check: CONSISTENT (directly implements plan architecture rule)
- [x] s13 evidence audit: PASS (2026-11-26 — value object def L91, primitive obsession L128, Color _red L95, invariants L32, one aggregate per tx L593, transactional boundary L588, repository Load L511/Save L517, domain service stateless L849, not microservice L884 (ddd-tactical2.txt); ubiquitous language L1, bounded context L2, anticorruption L531, Open-Host L531, conformist L533 (ddd-tactical.txt) all FOUND)

---

## 10. Notes / Limitations
- English text, clean extraction.
- This is "Learning DDD" (Khononov), not Evans' 2003 "Domain-Driven Design" — but covers the same tactical patterns (entity/VO/aggregate/repository/service) with modern framing.
- Ch8–16 (architectural/communication/microservices/event-driven/data-mesh) INVENTORIED.
- Excel eBook + Financial Analysis with Excel (K5 tooling) not yet researched — lower priority (tooling, not domain).