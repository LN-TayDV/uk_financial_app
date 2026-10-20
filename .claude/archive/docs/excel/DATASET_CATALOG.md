# Damodaran Static Dataset Catalog

| Dataset ID | Name | Source | Records | Status |
|---|---|---|---|---|
| damodaran_country_erp | Country Equity Risk Premiums | fcffginzu.xlsx / Country ERP | 192 | EXTRACTED, SOURCE_VALIDATED, STORED, QUERYABLE |
| damodaran_industry_averages | (planned) Global Industry Averages | fcffginzu.xlsx / Global Industry averages | TBD | BLOCKED - not yet implemented |
| damodaran_us_industry_averages | (planned) US Industry Averages | fcffginzu.xlsx / US Industry averages | TBD | BLOCKED - not yet implemented |

## Country ERP details
- Mature market ERP: 0.0423 (Updated January 1, 2026)
- Fields: country, moodys_rating, adj_default_spread, equity_risk_premium, country_risk_premium, corporate_tax_rate
- Artifact: .claude/archive/docs/excel/datasets/damodaran_country_erp.json
- Query service: CountryERPQueryService

## Notes
- UI integration (DAT screen) not yet connected; no evidence of end-to-end UI. Status QUERYABLE only.
- Cell/formula inventory (damodaran_pipeline.py) remains diagnostic only.
