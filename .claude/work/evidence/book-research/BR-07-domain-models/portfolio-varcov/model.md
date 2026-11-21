# BR-07 Domain Model Trial — Portfolio / Var-Cov / Efficient Frontier

## Evidence Base
- BR-02: Benninga Ch8 pp.197–220, Ch9 pp.221–250, Ch10 pp.251–267 (DIRECTLY_VERIFIED)
- BR-03: BR-03-validation-portfolio-varcov.md (APPLICABLE)
- BR-04: BR-04-impact-portfolio-varcov.md (INFERRED_NEEDS_VERIFICATION)
- BR-05: BR-05-verify-portfolio-varcov.md (VERIFIED_AS_PROPOSAL)

## Tables
### TM-PORT-001 — Holdings/Asset Universe
- grain: 1 row = 1 asset in portfolio/universe context
- keys/fields: asset id, name, weights, returns (history) — status: DERIVED/NOT_VERIFIED tùy field
- time: series context

### TM-PORT-002 — Portfolio Summary/Allocation
- grain: 1 row = 1 portfolio snapshot/as-of
- fields: weights, expected return, variance/std dev — status: DERIVED

## Matrices
### MM-PORT-001 — Covariance Matrix (Σ)
- rows/cols = assets (symmetric)
- cell = Cov(ri,rj), unit consistent (variance units)
- rules: diagonal = variance, symmetry if evidence holds — status: DERIVED (structure VERIFIED, contract details NOT_VERIFIED)
- note: distinguish covariance vs correlation
- examples: nếu minh họa → MOCK, đảm bảo nhất quán

### MM-PORT-002 — Correlation Matrix (ρ) (nếu dùng)
- rows/cols = assets, cell = correlation [-1,1]
- status: NOT_VERIFIED unless explicitly evidenced

## Relationships
Assets ⟷ Weights ⟷ Portfolio; Portfolio ⟷ Frontier points — cardinality mostly unknown without schema evidence

## Data Dictionary highlights
- Portfolio weight vs asset quantity: phân biệt rõ
- Covariance vs correlation: khác đơn vị/ý nghĩa
- GMVP/MVP, efficient frontier points — definitions cần mapping với Finora formulas (#76,#79,#206,#209,#210,#431,#434)

## Lineage
Returns/history → Covariance estimation → Portfolio stats/Frontier → Tables/Matrices/Views — exists_in_impl: unknown

## Evidence Status
Structure APPLICABLE from Benninga; covariance contract/symmetry/PD need verification (INFERRED_NEEDS_VERIFICATION)
