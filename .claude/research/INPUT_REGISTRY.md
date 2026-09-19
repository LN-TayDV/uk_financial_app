# INPUT_REGISTRY — CBM (research R2)

> Excel SoT immutable. Built from `assumptions.bundle.json` (wave9) + fresh workbook verification context.
> Pure INPUT rows in prior `02-input-registry.md`: **167**. Bundle assumptions: **180** (live=24, frozen=149, excluded=7).

## Classification key (A–I)

| Code | Meaning | Editable on web? |
|------|---------|------------------|
| A | FIXED_SYSTEM_VALUE | No (or admin-only) |
| B | DEFAULT_ASSUMPTION | Override + reset to Excel default |
| C | USER_INPUT | Yes |
| D | IMPORTED_DATA | Via import/API |
| E | CALCULATED_VALUE | **Never** as input |
| F | INTERMEDIATE_CALCULATION | Engine-only (optional reveal) |
| G | KPI_OUTPUT | Read-only |
| H | CHART_SOURCE | Read-only series |
| I | REFERENCE_ONLY | N/A / teaching |

## Semantic rule

If Excel cell starts with `=` → **E/F/G/H**, never C.
This registry lists **non-formula numeric drivers** (assumption layer).
Calculated / chart layers are covered in FORMULA_REGISTRY + CHART matrix.

## Registry

| ID | Name | Sheet | Range | Value | Default | Class | Type | Unit | Time | Editable | Validation | Deps | Web Target |
|----|------|-------|-------|------:|--------:|-------|------|------|------|----------|------------|------|------------|
| INP-0083 | % Smart Homes | `REV-SALES-FCAST_CWS` | `C7` | 0.05 | 0.05 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002 + cbm/101 |
| INP-0084 | Yearly Target | `REV-SALES-FCAST_CWS` | `C9` | 0.02786 | 0.02786 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002 + cbm/101 |
| INP-0085 | Target Mkt | `REV-SALES-FCAST_CWS` | `C19` | 150000.0 | 150000.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002 + cbm/101 |
| inp_fcast_capacity | Công suất bán (forecast) | `REV-SALES-FCAST_CWS` | `B10` | 50.0 | 50.0 | **C** USER_INPUT | number | units | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/002 + cbm/101 |
| inp_mix_m10 | Mix M10 | `REV-SALES-FCAST_CWS` | `L35` | 0.25 | 0.25 | **C** USER_INPUT | number | fraction | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/002 + cbm/101 |
| inp_mix_m11 | Mix M11 | `REV-SALES-FCAST_CWS` | `M35` | 0.25 | 0.25 | **C** USER_INPUT | number | fraction | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/002 + cbm/101 |
| inp_mix_m12 | Mix M12 | `REV-SALES-FCAST_CWS` | `N35` | 0.5 | 0.5 | **C** USER_INPUT | number | fraction | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/002 + cbm/101 |
| INP-0106 | % Accepting Service | `COGS-PRICE-MARGIN_CWS` | `C20` | 0.25 | 0.25 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002 + cbm/101 |
| INP-0107 | % Accepting Service | `COGS-PRICE-MARGIN_CWS` | `C41` | 0.4 | 0.4 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002 + cbm/101 |
| INP-0108 | % Accepting Service | `COGS-PRICE-MARGIN_CWS` | `C62` | 0.6 | 0.6 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002 + cbm/101 |
| INP-0109 | % Accepting Service | `COGS-PRICE-MARGIN_CWS` | `C83` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002 + cbm/101 |
| INP-0110 | % Accepting Service | `COGS-PRICE-MARGIN_CWS` | `C104` | 0.9 | 0.9 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002 + cbm/101 |
| INP-0111 | Legal | `OPEX-M_CWS` | `D28` | 0.025 | 0.025 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0112 | Cost per Sq. Ft. | `OPEX _CWS ` | `B42` | 4.0 | 4.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| inp_opex_patent_m1 | Patent Protection M1 (OPEX) | `OPEX-M_CWS` | `F31` | 20000.0 | 20000.0 | **C** USER_INPUT | number | USD | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| inp_opex_rent_m12 | Thuê văn phòng M12 (OPEX) | `OPEX-M_CWS` | `Q6` | 3400.0 | 3400.0 | **C** USER_INPUT | number | USD | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| inp_ap_delta_m12 | Δ AP M12 | `COGS-INVENTORY_CWS` | `O70` | 36750.0 | 36750.0 | **C** USER_INPUT | number | USD | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/004 + cbm/101 |
| inp_ar_delta_m12 | Δ AR M12 | `REV-AR_CWS` | `O20` | 25470.0 | 25470.0 | **C** USER_INPUT | number | USD | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/004 + cbm/101 |
| inp_inv_delta_m12 | Δ Inventory M12 | `COGS-INVENTORY_CWS` | `O43` | 39750.0 | 39750.0 | **C** USER_INPUT | number | USD | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/004 + cbm/101 |
| inp_capex_m1 | CAPEX M1 (YR1) | `CAPEX _CWS ` | `F40` | 53500.0 | 53500.0 | **C** USER_INPUT | number | USD | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/004 + cbm/101 |
| INP-0113 | Bonus Plans | `STAFF_CWS` | `G204` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0114 | Bonus Plans | `STAFF_CWS` | `G242` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0115 | Bonus Plans | `STAFF_CWS` | `G251` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0116 | Bonus Plans | `STAFF_CWS` | `G260` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0117 | Bonus Plans | `STAFF_CWS` | `G269` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0118 | Sales Commissions | `STAFF_CWS` | `G316` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0119 | Sales Commissions | `STAFF_CWS` | `G352` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0120 | Bonus Plans | `STAFF_CWS` | `G390` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0121 | Bonus Plans | `STAFF_CWS` | `G399` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0122 | Bonus Plans | `STAFF_CWS` | `G417` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0123 | Bonus Plans | `STAFF_CWS` | `G426` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0124 | Bonus Plans | `STAFF_CWS` | `G435` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0125 | Bonus Plans | `STAFF_CWS` | `G453` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0126 | Bonus Plans | `STAFF_CWS` | `G480` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0127 | Tax and Burden Basis | `STAFF_CWS` | `G499` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0128 | Bonus Plans | `STAFF_CWS` | `G507` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0129 | Bonus Plans | `STAFF_CWS` | `G516` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0130 | Bonus Plans | `STAFF_CWS` | `G525` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0131 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `C30` | 0.6 | 0.6 | **C** USER_INPUT | number | fraction | row-template ×6 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0132 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `F34` | 0.9 | 0.9 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×2 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0133 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `E38` | 0.9 | 0.9 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×3 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0134 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `C42` | 0.6 | 0.6 | **C** USER_INPUT | number | fraction | row-template ×6 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0135 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `E46` | 1.0 | 1.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×3 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0136 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `E56` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×3 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0137 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `D60` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0138 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `D64` | 1.0 | 1.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0139 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `F68` | 0.6 | 0.6 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×2 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0140 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `D78` | 0.7 | 0.7 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0141 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `E82` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×3 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0142 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `C86` | 0.6 | 0.6 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×5 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0143 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `C90` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×5 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0144 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `D94` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0145 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `C98` | 1.0 | 1.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×5 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0146 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `E109` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×3 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0147 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `C113` | 1.0 | 1.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×5 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0148 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `D117` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0149 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `C121` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×5 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0150 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `D125` | 0.9 | 0.9 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0151 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `E129` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×3 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0152 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `C133` | 0.7 | 0.7 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×5 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0153 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `D137` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0154 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `B141` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×6 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0155 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `C145` | 0.9 | 0.9 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×5 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0156 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `C149` | 0.9 | 0.9 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×5 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0157 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `B153` | 0.9 | 0.9 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×6 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0158 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `D157` | 0.7 | 0.7 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0159 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `D161` | 0.7 | 0.7 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0160 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `C165` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×5 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0161 | Salary Adjustment Factor | `STAFFPLAN_CWS` | `C169` | 0.8 | 0.8 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×5 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0162 | FICA | `STAFFPLAN_CWS` | `B177` | 0.062 | 0.062 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×6 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0163 | MEDICARE | `STAFFPLAN_CWS` | `B178` | 0.0145 | 0.0145 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×6 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0164 | WORKMANS  COMPENSATION | `STAFFPLAN_CWS` | `B179` | 0.0055 | 0.0055 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×6 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0165 | SUI -STATE UNEMPLOYMENT INSURANCE | `STAFFPLAN_CWS` | `B180` | 0.031 | 0.031 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×6 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0166 | FUI - FEDERAL UNEMPLOYMENT INSURANCE | `STAFFPLAN_CWS` | `B181` | 0.008 | 0.008 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×6 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0167 | 401 K BURDEN | `STAFFPLAN_CWS` | `B182` | 0.03 | 0.03 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×6 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| inp_staff_ceo_annual | CEO annual salary | `STAFF_CWS` | `B10` | 175000.0 | 175000.0 | **C** USER_INPUT | number | USD | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| inp_staff_ceo_fte_m12 | CEO FTE M12 | `STAFF_CWS` | `S10` | 1.0 | 1.0 | **C** USER_INPUT | number | FTE | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| inp_staff_tech_m12 | STAFF TechOps salary M12 | `STAFF_CWS` | `S533` | 51879.125 | 51879.125 | **C** USER_INPUT | number | USD | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0035 | Software & Licenses | `DEV_CWS` | `D6` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0036 | Maintenance Agreements | `DEV_CWS` | `E8` | 500.0 | 500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×60 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0037 | Computer Supplies | `DEV_CWS` | `F12` | 250.0 | 250.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×59 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0038 | Hosting Services | `DEV_CWS` | `P20` | 2500.0 | 2500.0 | **C** USER_INPUT | number | USD | row-template ×60 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0039 | High Speed Internet | `DEV_CWS` | `E21` | 90.0 | 90.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×60 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0040 | Connectivity Hardware | `DEV_CWS` | `E22` | 1000.0 | 1000.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×3 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0041 | Maintenance Agreements | `DEV_CWS` | `K23` | 250.0 | 250.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×54 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0042 | Software Lease | `DEV_CWS` | `K24` | 150.0 | 150.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×54 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0043 | Media and Training Materials | `DEV_CWS` | `K26` | 500.0 | 500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×54 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0044 | Computer Supplies | `DEV_CWS` | `D27` | 250.0 | 250.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0045 | Software & Licenses | `DEV_CWS` | `E34` | 5500.0 | 5500.0 | **C** USER_INPUT | number | USD | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0046 | Hardware | `DEV_CWS` | `E35` | 500.0 | 500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×3 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0047 | Maintenance Agreements | `DEV_CWS` | `E36` | 450.0 | 450.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×60 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0048 | Software Lease | `DEV_CWS` | `E37` | 500.0 | 500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×60 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0049 | Computer Supplies | `DEV_CWS` | `D40` | 250.0 | 250.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0050 | Hardware Lease | `DEV_CWS` | `E52` | 400.0 | 400.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×60 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0051 | Media and Training Materials | `DEV_CWS` | `D53` | 250.0 | 250.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0052 | Computer Supplies | `DEV_CWS` | `E54` | 100.0 | 100.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×60 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0053 | Software & Licenses | `DEV_CWS` | `G61` | 1000.0 | 1000.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×3 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0054 | Hardware | `DEV_CWS` | `D62` | 1000.0 | 1000.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×6 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0055 | Computer Supplies | `DEV_CWS` | `D68` | 50.0 | 50.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0056 | LAN Server | `DEV_CWS` | `E80` | 3500.0 | 3500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×2 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0057 | Internet - Connectivity Equipment | `DEV_CWS` | `E81` | 2500.0 | 2500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0058 | Biz Ops Application Server | `DEV_CWS` | `W82` | 3500.0 | 3500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0059 | Database Server | `DEV_CWS` | `F85` | 3500.0 | 3500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0060 | Application Server | `DEV_CWS` | `F86` | 3500.0 | 3500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0061 | Web Server | `DEV_CWS` | `F87` | 3500.0 | 3500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0062 | Development Server | `DEV_CWS` | `E90` | 3500.0 | 3500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0063 | Development DB Server | `DEV_CWS` | `E91` | 3500.0 | 3500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0064 | Test Equipment | `DEV_CWS` | `E95` | 10000.0 | 10000.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×3 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/003 + cbm/101 |
| INP-0065 | Web Site Development | `COSM_CWS` | `C6` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0066 | Web Site Hosting | `COSM_CWS` | `D7` | 250.0 | 250.0 | **C** USER_INPUT | number | USD | row-template ×60 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0067 | Internet Marketing | `COSM_CWS` | `P8` | 1000.0 | 1000.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×48 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0068 | Online  Meeting  Support | `COSM_CWS` | `C9` | 250.0 | 250.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0069 | Marketing Collaterals | `COSM_CWS` | `F10` | 2500.0 | 2500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×58 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0070 | Advertising | `COSM_CWS` | `V11` | 1500.0 | 1500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×42 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0071 | Entertainment | `COSM_CWS` | `C12` | 690.0 | 690.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×29 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0072 | Membership/Affiliations | `COSM_CWS` | `D13` | 35.0 | 35.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×60 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0073 | Trade Shows | `COSM_CWS` | `M14` | 12500.0 | 12500.0 | **C** USER_INPUT | number | USD | row-template ×9 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0074 | Specialty Events | `COSM_CWS` | `I16` | 2500.0 | 2500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×5 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0075 | Subscriptions & Dues | `COSM_CWS` | `D17` | 15.0 | 15.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×60 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0076 | Entertainment | `COSM_CWS` | `K23` | 500.0 | 500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×53 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0077 | Membership/Affiliations | `COSM_CWS` | `D24` | 150.0 | 150.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×60 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0078 | Subscriptions & Dues | `COSM_CWS` | `D29` | 15.0 | 15.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×60 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0079 | Online CRM Support System | `COSM_CWS` | `G34` | 250.0 | 250.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×57 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0080 | CRM Software and System | `COSM_CWS` | `P36` | 8500.0 | 8500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0081 | VOIP Phone System | `COSM_CWS` | `G46` | 10000.0 | 10000.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0082 | Marketing Web Server | `COSM_CWS` | `D47` | 3500.0 | 3500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/002/003 + cbm/101 |
| INP-0086 | Business/Marketing | `COSM-TRIPCALC_CWS` | `C4` | 3.0 | 3.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×2 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0087 | Airfare | `COSM-TRIPCALC_CWS` | `D5` | 650.0 | 650.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0088 | Technical/Consulting | `COSM-TRIPCALC_CWS` | `C11` | 2.0 | 2.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×2 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0089 | Airfare | `COSM-TRIPCALC_CWS` | `D12` | 650.0 | 650.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0090 | Direct Sales Trip | `COSM-TRIPCALC_CWS` | `C18` | 4.0 | 4.0 | **B** DEFAULT_ASSUMPTION | number | count | row-template ×2 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0091 | Airfare | `COSM-TRIPCALC_CWS` | `D19` | 650.0 | 650.0 | **C** USER_INPUT | number | USD | row-template ×1 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0092 | Manufacturing Support | `COSM-TRIPCALC_CWS` | `C25` | 3.0 | 3.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×2 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0093 | Airfare | `COSM-TRIPCALC_CWS` | `D26` | 1500.0 | 1500.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0094 | Training/Other | `COSM-TRIPCALC_CWS` | `C32` | 3.0 | 3.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×2 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0095 | Airfare | `COSM-TRIPCALC_CWS` | `D33` | 650.0 | 650.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0096 | Business/Marketing | `COSM-TRIPPLAN_CWS` | `D26` | 3.0 | 3.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×31 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0097 | Technical/Consulting | `COSM-TRIPPLAN_CWS` | `D27` | 3.0 | 3.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0098 | Direct Sales Trip | `COSM-TRIPPLAN_CWS` | `G28` | 1.0 | 1.0 | **B** DEFAULT_ASSUMPTION | number | count | row-template ×9 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0099 | Manufacturing Support | `COSM-TRIPPLAN_CWS` | `D29` | 1.0 | 1.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0100 | Training/Other | `COSM-TRIPPLAN_CWS` | `K68` | 1.0 | 1.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×10 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0101 | Technical/Consulting | `COSM-TRIPPLAN_CWS` | `T109` | 1.0 | 1.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×22 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0102 | Direct Sales Trip | `COSM-TRIPPLAN_CWS` | `L110` | 1.0 | 1.0 | **C** USER_INPUT | number | count | row-template ×53 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0103 | Technical/Consulting | `COSM-TRIPPLAN_CWS` | `F184` | 1.0 | 1.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×38 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0104 | Manufacturing Support | `COSM-TRIPPLAN_CWS` | `N186` | 1.0 | 1.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×32 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0105 | Training/Other | `COSM-TRIPPLAN_CWS` | `Q187` | 1.0 | 1.0 | **B** DEFAULT_ASSUMPTION | number | USD | row-template ×16 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/006 + cbm/101 |
| INP-0010 | Rate of Return for a risk free security | `FIN-VALUE_DB` | `C12` | 0.06 | 0.06 | **C** USER_INPUT | number | fraction | row-template ×4 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0011 | Risk premium for small size | `FIN-VALUE_DB` | `C13` | 0.1 | 0.1 | **C** USER_INPUT | number | fraction | row-template ×4 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0012 | Founder Risk | `FIN-VALUE_DB` | `C16` | 0.02 | 0.02 | **C** USER_INPUT | number | fraction | row-template ×4 | yes | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0013 | Capital Risk | `FIN-VALUE_DB` | `C17` | 0.05 | 0.05 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0014 | Team | `FIN-VALUE_DB` | `C19` | 0.05 | 0.05 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0015 | Hardware Design | `FIN-VALUE_DB` | `C20` | 0.05 | 0.05 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0016 | Embedded Software Design | `FIN-VALUE_DB` | `C21` | 0.03 | 0.03 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0017 | Compliance | `FIN-VALUE_DB` | `C22` | 0.05 | 0.05 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0018 | Application software risk | `FIN-VALUE_DB` | `C23` | 0.02 | 0.02 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0019 | Value Proposition | `FIN-VALUE_DB` | `C24` | 0.05 | 0.05 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0020 | Manufacturing design | `FIN-VALUE_DB` | `C26` | 0.05 | 0.05 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0021 | Manufacturing | `FIN-VALUE_DB` | `C27` | 0.025 | 0.025 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0022 | Supplier Risk - Price | `FIN-VALUE_DB` | `C28` | 0.025 | 0.025 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0023 | Supplier Risk - Availability | `FIN-VALUE_DB` | `C29` | 0.01 | 0.01 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0024 | Threat of New Entrants | `FIN-VALUE_DB` | `C31` | 0.01 | 0.01 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0025 | Established Rivals | `FIN-VALUE_DB` | `C32` | 0.01 | 0.01 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0026 | Suppliers | `FIN-VALUE_DB` | `C33` | 0.02 | 0.02 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0027 | Customers | `FIN-VALUE_DB` | `C34` | 0.05 | 0.05 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0028 | Substitute Products or Services | `FIN-VALUE_DB` | `C35` | 0.075 | 0.075 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0029 | Industry Growth Rate | `FIN-VALUE_DB` | `C36` | 0.025 | 0.025 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0030 | Technology and Innovation | `FIN-VALUE_DB` | `C37` | 0.05 | 0.05 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0031 | Government | `FIN-VALUE_DB` | `C38` | -0.05 | -0.05 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0032 | Complementary Products and Services | `FIN-VALUE_DB` | `C39` | -0.025 | -0.025 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×4 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0033 | Founder 1 - Shares Issued | `FIN-VALUE_CWS` | `D45` | 50000.0 | 50000.0 | **B** DEFAULT_ASSUMPTION | number | shares | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0034 | Founder 2 - Shares Issued | `FIN-VALUE_CWS` | `D46` | 50000.0 | 50000.0 | **B** DEFAULT_ASSUMPTION | number | shares | row-template ×1 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/005 + cbm/101 |
| INP-0008 | Stockholders Contribution | `FIN-CASHFLOW_CWS` | `C65` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/001 |
| INP-0009 | Total Long-Term Liabilities | `FIN-BALANCE_CWS` | `D72` | 0.0 | 0.0 | **B** DEFAULT_ASSUMPTION | number | fraction | row-template ×61 | SET frozen→future override | numeric; domain bounds TBD | root input (no formula) | cbm/001 |
| INP-0001 | Net Cash Flow | `Chapter 11 Example` | `B19` | -150000.0 | -150000.0 | **I** REFERENCE_ONLY | number | USD | row-template ×5 | n/a | numeric; domain bounds TBD | — | N/A teaching |
| INP-0002 | Risk Free | `Chapter 11 Example` | `B24` | 0.06 | 0.06 | **I** REFERENCE_ONLY | number | fraction | row-template ×3 | n/a | numeric; domain bounds TBD | — | N/A teaching |
| INP-0003 | Systemic | `Chapter 11 Example` | `B25` | 0.15 | 0.15 | **I** REFERENCE_ONLY | number | fraction | row-template ×3 | n/a | numeric; domain bounds TBD | — | N/A teaching |
| INP-0004 | Unsystemic | `Chapter 11 Example` | `B26` | 0.5 | 0.5 | **I** REFERENCE_ONLY | number | fraction | row-template ×3 | n/a | numeric; domain bounds TBD | — | N/A teaching |
| INP-0005 | Sales | `Chapter 10-12 Top Model` | `B4` | 15000.0 | 15000.0 | **I** REFERENCE_ONLY | number | USD | row-template ×3 | n/a | numeric; domain bounds TBD | — | N/A teaching |
| INP-0006 | Stockholders Contribution | `Chapter 10-12 Top Model` | `B38` | 50000.0 | 50000.0 | **I** REFERENCE_ONLY | number | USD | row-template ×2 | n/a | numeric; domain bounds TBD | — | N/A teaching |
| INP-0007 | CAPEX | `Chapter 10-12 Top Model` | `B57` | 30000.0 | 30000.0 | **I** REFERENCE_ONLY | number | USD | row-template ×2 | n/a | numeric; domain bounds TBD | — | N/A teaching |

## Class histogram (this registry)

| Class | Count |
|-------|------:|
| B DEFAULT_ASSUMPTION | 149 |
| C USER_INPUT | 24 |
| I REFERENCE_ONLY | 7 |

## Forensic reclassification (Excel cell starts with `=`)

Wave9 marked **6 “live” pilot IDs as USER_INPUT**, but Excel cells are **formulas**.  
They must **not** be SET editable drivers — class **E CALCULATED_VALUE**.

| ID | Sheet | Range | Formula (sample) | Correct class | Implication |
|----|-------|-------|------------------|---------------|-------------|
| `inp_opex_rent_m12` | `OPEX-M_CWS` | `Q6` | `='OPEX _CWS '!O43` | **E** | Edit source on OPEX sheet / upstream rent driver |
| `inp_ap_delta_m12` | `COGS-INVENTORY_CWS` | `O70` | `=O69-N69` | **E** | WC delta is derived; edit AP levels if needed |
| `inp_ar_delta_m12` | `REV-AR_CWS` | `O20` | `=O17-O18` | **E** | AR delta derived |
| `inp_inv_delta_m12` | `COGS-INVENTORY_CWS` | `O43` | `=O35-O39` | **E** | Inventory delta derived |
| `inp_capex_m1` | `CAPEX _CWS ` | `F40` | `=F38+F14+F9` | **E** | CAPEX total derived from line items |
| `inp_staff_tech_m12` | `STAFF_CWS` | `S533` | `=S531+S532` | **E** | TechOps salary rollup — engine output |

Verified non-formula assumption cells: **174 / 180**. Misclassified as C: **6**.

Corrected live USER_INPUT count for UI SET: **18** (not 24).

## Gaps / next

- Remap pilot `setInput` keys away from the 6 calculated cells above.
- Map remaining live inputs → `cbm-model` `setInput` keys.
- Mark structural constants (useful life months, calendar) as **A** when confirmed non-editable.
- IMPORTED_DATA (**D**) not present in this training workbook (all hardcoded) — N/A unless product wires DATA module.
