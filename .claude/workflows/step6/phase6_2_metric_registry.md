# Phase 6.2 — Financial Metric Registry

This document contains the Financial Metric Registry created from the Damodaran Excel extraction and Step-1 to Step-5 artifacts.

## Metric Registry Overview

| Metric ID | Canonical Name | Unit | Data Frequency | Measured Entity | Verification Status |
|-----------|----------------|------|----------------|-----------------|---------------------|
| MTX-RISK-001 | Risk-Free Rate (Rf) | PERCENT | ON_DEMAND | MARKET | VERIFIED |
| MTX-RISK-002 | Equity Risk Premium (ERP) | PERCENT | ON_DEMAND | MARKET | VERIFIED |
| MTX-RISK-003 | Beta (β) | RATIO | ON_DEMAND | SECURITY | VERIFIED |
| MTX-RISK-004 | Cost of Equity (Ke) | PERCENT | ON_DEMAND | COMPANY | VERIFIED |
| MTX-RISK-005 | Pre-Tax Cost of Debt (Kd) | PERCENT | ON_DEMAND | COMPANY | VERIFIED |
| MTX-RISK-006 | Weighted Average Cost of Capital (WACC) | PERCENT | ON_DEMAND | COMPANY | VERIFIED |

## Detailed Metric Definitions

See the JSON file `phase6_2_metric_registry.json` for complete metric records including definitions, aliases, calculation methods, references, usage constraints, related metrics, and evidence.

## Evidence Sources

All metrics are traceable to Damodaran Excel workbooks and related extraction artifacts:
- wacccalc.json (from wacccalc.xls)
- capstru.json (from capstru.xlsx)
- risk.json (from risk.xls)
- reference_data_damodaran.json (for country risk premiums and industry betas)

## Verification Summary

All six metrics have been verified against source documents and have verification status VERIFIED.

## Next Steps

Proceed to Phase 6.3: Historical Data Domain.