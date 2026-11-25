# Production Migration Plan v2 — All Spec Screens → Production

**Repo:** `C:\Users\PC\Documents\AI_project\uk_financial_app` (Finora)
**Mode:** Plan only. No read-only boundaries remain; all spec screens must be promoted to `uk.fn/fn.web/view/` production following the P1→P13 chain. BE (`uk.core`, `uk.fn/fn.ctx`) is now editable when spec requires.

## 1. Objective
Migrate every screen defined under `.claude/screens/{CTX}/{NNN}/a/SPEC.md` (+ entity/domain design) into production view artifacts `{screenId}.a.vm.ts`, `index.vue`, `{screenId}.a.vm.test.ts`, with BE endpoints/services added where spec requires (no MOCK/UNVERIFIED upgrades).

## 2. Inventory source of truth
- `.claude/screens/{CTX}/{NNN}/a/SPEC.md` (read per screen before any edit)
- `.claude/screens/{CTX}/{NNN}/a/entity/design.md`, `domain/design.md`, `domain/usecase/*.md`
- `.claude/screens/{CTX}/{NNN}/a/i18n/*.json`, HTML mock
- `SCREEN_DISPOSITION_MATRIX.md`, `REGISTRY.md`

## 3. Migration pipeline per screen (apply s4→s5→s7→s10→s11→s12→s13)
1. Read SPEC.md + entity/domain design + usecases for that screen.
2. s4: domain → business concept → entity research → entity model → data → calculation → analytics → API → screen mapping.
3. s5: domain design (bounded context, entity/VO/enum, relationships, rules, use cases, DTOs).
4. s7: screen design (SPEC + HTML mock).
5. BE: implement/extend endpoints in `uk.fn/fn.ctx` and `uk.core` as spec requires; add pytest.
6. s10: UI layer (Vue component/store/controller/i18n) in `uk.fn/fn.web/view/{ctx}/{nnn}/a/`.
7. s11: i18n bundle vi/en.
8. s12: review/audit §36A/§36B/§36D.
9. s13: evidence audit (reject fabrication).
10. Run `vue-tsc -p ts-config-view.json` → 0 errors for that screen.
11. Run vitest per-screen + BE pytest.
12. `node build/cli/uk.cjs sync` → verify codegen count.
13. Submit diff; await promotion approval per batch.

## 4. Batches (by context, smallest first)
Batch A: HOM 001, UID 002, SET 003/004, SYS 105/106
Batch B: CAS 102, TAX 002, ORD 002a/b, FRM 102
Batch C: SEC 003, ANL 002, PFL 003/004
Batch D: DAT 201/202, remaining CAS/SEC/PFL variants

Each batch: complete all pipeline steps + validation before next batch.

## 5. Validation gates
- Type-check clean per batch.
- BE pytest no new failures vs baseline (317 passed / 12 pre-existing).
- FE vitest PASS per screen.
- Sync output "N types, N screens" increasing correctly.
- U1–U17 + Q1–Q9 compliance.
- Evidence report per batch in `.claude/work/evidence/`.

## 6. Risks
- BE changes may break existing tests; run pytest after each batch.
- Mock data must not be upgraded to VERIFIED without real endpoint.
- programs.json absent; register new screens in Python `ProgramsManager` as needed.

## 7. Open questions
1. Confirm batch order / which contexts to prioritize first.
2. Confirm BE edit scope allowed (user stated yes).

## 10. Immediate next action
Start Batch A (HOM 001) + Batch K1 (portfolio books) in parallel: read SPEC/domain design, extract book text, then implement pipeline. Switch to implementation-capable agent.

## 9. Knowledge ingestion track (all PDF books → domain)
No financial/domain knowledge may be wasted. Every book in `.claude/knowledge/books/pdf-raw/` must be extracted and mapped to domain.

### Sources (16 PDFs)
Active Portfolio Management; Advances in Financial Machine Learning; Algorithmic Trading (Chan); Analysis of Financial Time Series; Financial Analysis with Excel; Financial Modeling (5th); Financial Modeling; Modern Portfolio; Portfolio Optimization; Spreadsheet Modeling in Corporate Finance; Theory and Practice; Trading Exchanges; WACC/valuation etc.; Vietnamese finance textbook (Bodie/Kane/Marcus); Domain-Driven Design; Excel eBook.

### Pipeline per book
1. Extract text (pdf → txt) into `.claude/knowledge/books/txt-extract/` (reuse existing pipeline).
2. Chunk & tag by topic (portfolio, valuation, time-series, accounting, corporate finance, ML, microstructure, DDD).
3. Map concepts to bounded contexts / entities / formulas / metrics (s4/s5).
4. Add evidence references (book + page/chapter) to SPEC/domain design; no fabrication.
5. Create domain artifacts (entity/VO/enum/service/DTO) for any missing concept.
6. Update `CONCEPT_CATALOG`, `DOMAIN_MAP`, `RELATIONSHIP_GRAPH` if present.
7. Cross-check with existing Damodaran extraction (`s3`).

### Batches
- Batch K1: Portfolio theory books (Modern Portfolio, Portfolio Optimization, Active Portfolio Management).
- Batch K2: Valuation/corporate finance (Financial Modeling x2, Spreadsheet Modeling, Vietnamese textbook).
- Batch K3: Time-series/ML (Analysis of Financial Time Series x2, Advances in ML, Algorithmic Trading).
- Batch K4: Microstructure (Trading Exchanges).
- Batch K5: DDD + Excel tooling (Domain-Driven Design, Excel eBook, Financial Analysis with Excel).

### Gate
- Every book has txt-extract + concept map.
- Every extracted concept either mapped to an existing screen/domain or recorded in backlog (no silent drop).
- Evidence audit (s13) confirms references.