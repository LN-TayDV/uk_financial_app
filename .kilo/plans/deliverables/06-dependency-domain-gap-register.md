# Dependency & Domain Gap Register

## Domain gaps (living)

| Gap | Domain | Screens | Impact | Resolution |
|-----|--------|---------|--------|------------|
| GAP-001 | Tax (91/2014/TT-BTC) | TAX-001/002, ACC-002/c | Policy docs not downloaded | Download P0 |
| GAP-002 | VAS Compliance | GOV-001, CAS-003 | VAS framework unverified | Download QĐ 149/2001, TT 200/2014 |
| GAP-003 | Cash Flow VAS 03 | CAS-003 | Format unverified | Verify format |
| GAP-004 | WACC Cost of Capital | CFN-001, FRM | QĐ 206/2003 unverified | Download |
| GAP-005 | Portfolio Theory ↔ Valuation | PFL, CFN, ANL | Cross-context links unverified | Verify |
| GAP-006 (M-01) | Order Semantics | ORD-001/002 | design intent distinct from runtime ffr | CLOSED — documented |

## SoT alignments (WP6)

- D-01: CAS owns cash metrics; ACC = movement/breach view
- D-04: FRM owns formula config; CFN references catalog
- M-06: CFN split deferred to P5
- M-13: re-derive ALGO↔SPEC first
- M-03: AUTH-001 provisioning
- M-02: SYS-107 removed
- M-01: ORD semantics closed as design intent
- DAT merge: 200–202 → 001/002
- GOV-002: expand thin spec
- TSX: shared matrix primitive (P3)

Rule: no gap silently closed; resolution/evidence/risk documented.
Location: `.claude/work/evidence/DOMAIN_GAP_REGISTER.md`.
