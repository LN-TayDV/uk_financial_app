# MODEL_COVERAGE_MATRIX — post close-gate

| Excel Domain | Engine | UI | Validation | Status |
|--------------|--------|----|------------|--------|
| FIN statements (pilot DAG) | 40 metrics | cbm/001 | L3 PASS | COVERED |
| KPIs / valuation | valuation+ratio metrics | cbm/005 | L4 PASS | COVERED |
| Charts (*_CHARTDAT) | wave11 19 packs + DAG cells | desks | L5 PASS | COVERED |
| Staff (Exec DAG + aggregates) | STAFF_CWS subset in pilot | cbm/006 AGGREGATED | chain to P&L | PARTIALLY_COVERED |
| Live SET drivers | 18 | cbm/101 | semantic E excluded | COVERED |
| Teaching appendices | — | — | — | NOT_APPLICABLE |

FULL ENGINE for all 75k cells is not claimed; material outputs validated via formula-family DAG (pilot).
