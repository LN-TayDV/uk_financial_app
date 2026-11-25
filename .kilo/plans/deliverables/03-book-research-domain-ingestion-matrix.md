# Book Research & Domain Ingestion Matrix

Books: 16 PDFs across K1–K5. Evidence: `.claude/work/evidence/book-research/` (100+ BR docs).

## Batch plan

| Batch | Books | Target Contexts | Status |
|-------|-------|-----------------|--------|
| K1 | Modern Portfolio, Portfolio Optimization, Active Portfolio Mgmt | PFL, ANL | DONE |
| K2 | Financial Modeling (5th), Financial Modeling, Spreadsheet Modeling, Bodie/Kane/Marcus (VI) | CFN, ACC, CAS, DAT | 2 weeks |
| K3 | Analysis of Financial Time Series (2), Advances in ML, Algorithmic Trading (Chan) | TSX, FRM, ANL, SEC, ORD | 2 weeks |
| K4 | Trading Exchanges (Microstructure) | SEC, TSX, ORD | 1 week |
| K5 | DDD, Excel eBook, Financial Analysis with Excel | FRM, DAT, cross-cutting | 1 week |

## Pipeline per book

1. PDF→TXT in `.claude/knowledge/books/txt-extract/`
2. Chunk & tag by topic
3. Map concepts → BC/Entity/VO/Enum/Formula/Metric/Rule
4. Evidence refs (Book+Chapter+Page)
5. Create/update domain artifacts
6. Update CONCEPT_CATALOG, DOMAIN_MAP, RELATIONSHIP_GRAPH
7. Cross-check Damodaran s3 artifacts
8. Evidence audit s13

## Quality gates per book

- TXT extract exists & readable
- Concept map ≥90% chapters
- Every concept has Book+Chapter+Page evidence
- No concept silently dropped
- Cross-check CONFLICT/CONSISTENT documented
- s13 PASS
