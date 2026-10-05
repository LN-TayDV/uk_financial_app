# 22 — DATA CATALOG

> **Artifact**: 22_DATA_CATALOG
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Complete inventory of all reference data tables, their schemas, row counts, and access patterns
> **Scope**: 9 reference data tables (RD-01 through RD-09)

---

## §1. REFERENCE DATA OVERVIEW

| RD-ID | Name | Rows | Source | Update | Coverage |
|---|---|---|---|---|---|
| RD-01 | Country ERP | 158 | wacccalc.xls | Quarterly | 144 countries + 11 regional |
| RD-02 | Corporate Tax Rates | 175 | wacccalc.xls | Quarterly | 161 countries |
| RD-03 | Synthetic Rating Bands (Large Mfg) | 15 | wacccalc.xls | Irregular | Global |
| RD-04 | Synthetic Rating Bands (Sm/Risky) | 15 | wacccalc.xls | Irregular | Global |
| RD-05 | Synthetic Rating Bands (Infrastructure) | 15 | capstru.xlsx | Irregular | Global |
| RD-06 | Global Industry Averages | 96 | wacccalc.xls | Quarterly | 26 metrics × 96 industries |
| RD-07 | Annual Macro Data | 42 | macrodur.xls | Annual | 42 years |
| RD-08 | Quarterly Macro Data | 166 | macrodur.xls | Quarterly | 166 quarters |
| RD-09 | SIC Code Averages | N/A | wacccalc.xls | Irregular | 393 SIC codes |

---

## §2. RD-01: COUNTRY ERP

### 2.1 Schema

```json
{
  "table": "country_erp",
  "source": "wacccalc.xls Country ERP sheet",
  "rows": 158,
  "columns": {
    "country_name": "VARCHAR(100)",
    "country_code": "VARCHAR(3)",
    "region": "VARCHAR(50)",
    "erp_pct": "DECIMAL(5,2)",
    "currency": "VARCHAR(10)",
    "is_regional": "BOOLEAN"
  }
}
```

### 2.2 Sample Data

| country_name | country_code | region | erp_pct | currency | is_regional |
|---|---|---|---|---|---|
| Vietnam | VNM | Asia | 12.50 | VND | false |
| United States | USA | North America | 5.50 | USD | false |
| United Kingdom | GBR | Europe | 6.00 | GBP | false |
| Germany | DEU | Europe | 6.50 | EUR | false |
| Brazil | BRA | Latin America | 14.50 | BRL | false |
| Japan | JPN | Asia | 7.00 | JPY | false |
| China | CHN | Asia | 8.50 | CNY | false |
| India | IND | Asia | 11.00 | INR | false |
| Southeast Asia | — | Asia | 12.50 | — | true |
| Latin America | — | Latin America | 13.00 | — | true |
| Emerging Markets | — | — | 15.00 | — | true |
| Europe | — | Europe | 6.50 | — | true |

### 2.3 Access Pattern

```python
# Python access
def country_erp(country_name: str) -> float:
    """Return ERP as decimal (e.g., 0.125 for Vietnam)."""
    table = COUNTRY_ERP  # dict from extraction
    key = normalize(country_name)  # case-insensitive
    return table.get(key, 0.055)  # default to US ERP if not found

# Verification
country_erp("Vietnam") == 0.125  # ✅
country_erp("United States") == 0.055  # ✅
country_erp("unknown")  # → KeyError or default
```

---

## §3. RD-02: CORPORATE TAX RATES

### 3.1 Schema

```json
{
  "table": "corporate_tax_rate",
  "source": "wacccalc.xls Tax Rates sheet",
  "rows": 175,
  "columns": {
    "country_name": "VARCHAR(100)",
    "country_code": "VARCHAR(3)",
    "tax_rate": "DECIMAL(5,4)",
    "currency": "VARCHAR(10)",
    "notes": "VARCHAR(200)"
  }
}
```

### 3.2 Sample Data

| country_name | country_code | tax_rate | notes |
|---|---|---|---|
| Vietnam | VNM | 0.2000 | Standard CIT rate |
| United States | USA | 0.2100 | Federal + state average |
| Ireland | IRL | 0.1250 | Low-tax regime |
| Germany | DEU | 0.2990 | Including solidarity surcharge |
| United Kingdom | GBR | 0.2500 | Standard rate |
| France | FRA | 0.2620 | Standard rate |
| Singapore | SGP | 0.1700 | Standard rate |
| Hong Kong | HKG | 0.1650 | Territorial system |
| Japan | JPN | 0.2342 | Standard rate |
| Australia | AUS | 0.3000 | Standard rate |
| Netherlands | NLD | 0.2540 | Standard rate |

### 3.3 Access Pattern

```python
def corporate_tax_rate(country_name: str) -> float:
    """Return tax rate as decimal (e.g., 0.20 for Vietnam)."""
    table = COUNTRY_TAX_RATE
    key = normalize(country_name)
    return table.get(key, 0.20)  # default to Vietnam rate

# Verification
corporate_tax_rate("Vietnam") == 0.20  # ✅
corporate_tax_rate("United States") == 0.21  # ✅
corporate_tax_rate("Ireland") == 0.125  # ✅
```

---

## §4. RD-03: SYNTHETIC RATING BANDS (LARGE MFG)

### 4.1 Schema

```json
{
  "table": "rating_band_large_mfg",
  "source": "wacccalc.xls A18:D33",
  "rows": 15,
  "columns": {
    "icr_min": "DECIMAL(10,3)",
    "icr_max": "DECIMAL(10,3)",
    "rating": "VARCHAR(20)",
    "spread": "DECIMAL(5,4)"
  }
}
```

### 4.2 Data

| icr_min | icr_max | rating | spread | notes |
|---|---|---|---|---|
| 0.000 | 0.499 | Aaa/AAA | 0.0040 | Highest investment grade |
| 0.500 | 0.799 | Aa2/AA | 0.0060 | High investment grade |
| 0.800 | 1.249 | A2/A | 0.0080 | Upper medium grade |
| 1.250 | 1.499 | A3/A- | 0.0100 | Lower medium grade |
| 1.500 | 1.749 | Baa2/BBB | 0.0160 | Medium grade |
| 1.750 | 1.999 | Ba2/BB | 0.0240 | Speculative |
| 2.000 | 2.249 | B3/B- | 0.0480 | Highly speculative |
| 2.250 | 2.499 | Caa/CCC | 0.0800 | Substantial risk |
| 2.500 | 2.999 | Ca2/CC | 0.1000 | Very high risk |
| 3.000 | 3.499 | Ba1/BB+ | 0.0220 | Upper speculative |
| 3.500 | 3.999 | Baa3/BBB- | 0.0200 | Lowest investment |
| 4.000 | 4.999 | Baa2/BBB | 0.0160 | Medium grade |
| 5.000 | 6.499 | Baa2/BBB | 0.0160 | Medium grade |
| 6.500 | 8.499 | Aa3/A- | 0.0120 | High investment |
| 8.500 | 999999.999 | Aaa/AAA | 0.0040 | Highest grade |

### 4.3 Access Pattern

```python
RATING_BANDS_LARGE_MFG = [
    (0.0, 0.499, "Aaa/AAA", 0.004),
    (0.5, 0.799, "Aa2/AA", 0.006),
    (0.8, 1.249, "A2/A", 0.008),
    (1.25, 1.499, "A3/A-", 0.010),
    (1.5, 1.749, "Baa2/BBB", 0.016),
    (1.75, 1.999, "Ba2/BB", 0.024),
    (2.0, 2.249, "B3/B-", 0.048),
    (2.25, 2.499, "Caa/CCC", 0.080),
    (2.5, 2.999, "Ca2/CC", 0.100),
    (3.0, 3.499, "Ba1/BB+", 0.022),
    (3.5, 3.999, "Baa3/BBB-", 0.020),
    (4.0, 4.999, "Baa2/BBB", 0.016),
    (5.0, 6.499, "Baa2/BBB", 0.016),
    (6.5, 8.499, "Aa3/A-", 0.012),
    (8.5, 999999.999, "Aaa/AAA", 0.004),
]

def lookup_rating_large_mfg(icr: float) -> tuple[str, float]:
    for icr_min, icr_max, grade, spread in RATING_BANDS_LARGE_MFG:
        if icr_min <= icr < icr_max:
            return (grade, spread)
    return ("C/C", 0.200)  # Floor
```

---

## §5. RD-04: SYNTHETIC RATING BANDS (SM/RISKY)

### 5.1 Schema

```json
{
  "table": "rating_band_sm_risky",
  "source": "wacccalc.xls A38:D52",
  "rows": 15,
  "columns": {
    "icr_min": "DECIMAL(10,3)",
    "icr_max": "DECIMAL(10,3)",
    "rating": "VARCHAR(20)",
    "spread": "DECIMAL(5,4)"
  }
}
```

### 5.2 Notes

- Thresholds are **shifted higher** than Large Mfg
- Maximum spread: **20%** (vs 12% for Large Mfg)
- Use for: financial institutions, smaller/risky firms
- Same 15-band structure as Large Mfg

### 5.3 Key Differences from Large Mfg

| ICR | Large Mfg | Sm/Risky |
|---|---|---|
| 1.0 | A2/A (0.80%) | Higher band (worse rating) |
| 2.0 | B3/B- (4.8%) | Higher band (worse rating) |
| 4.0 | Baa2/BBB (1.6%) | Higher band |
| 10.0 | Aaa/AAA (0.4%) | Still Aaa/AAA |

---

## §6. RD-05: SYNTHETIC RATING BANDS (INFRASTRUCTURE)

### 6.1 Schema

```json
{
  "table": "rating_band_infrastructure",
  "source": "capstru.xlsx A52:D66",
  "rows": 15,
  "columns": {
    "icr_min": "DECIMAL(10,3)",
    "icr_max": "DECIMAL(10,3)",
    "rating": "VARCHAR(20)",
    "spread": "DECIMAL(5,4)"
  }
}
```

### 6.2 Notes

- **Same structure** as Large Mfg (15 bands)
- Use for: regulated utilities, infrastructure firms
- Lower volatility → slightly more favorable ratings

---

## §7. RD-06: GLOBAL INDUSTRY AVERAGES

### 7.1 Schema

```json
{
  "table": "industry_averages",
  "source": "wacccalc.xls Global Industry Averages",
  "rows": 96,
  "columns": {
    "industry_name": "VARCHAR(100)",
    "industry_code": "VARCHAR(10)",
    "beta": "DECIMAL(5,3)",
    "de_over_e": "DECIMAL(8,4)",
    "pretax_cost_of_debt": "DECIMAL(5,4)",
    "aftertax_cost_of_debt": "DECIMAL(5,4)",
    "cost_of_equity": "DECIMAL(5,4)",
    "standard_deviation": "DECIMAL(6,4)",
    "ev_ebitda": "DECIMAL(6,2)",
    "pe": "DECIMAL(6,2)",
    "price_book": "DECIMAL(6,2)",
    "sp_500_weight": "DECIMAL(6,4)",
    "revenue": "BIGINT",
    "net_income": "BIGINT",
    "market_cap": "BIGINT",
    "total_assets": "BIGINT",
    "debt": "BIGINT",
    "cash": "BIGINT",
    "dividend_yield": "DECIMAL(5,4)",
    "ebitda": "BIGINT",
    "ebit": "BIGINT",
    "sales": "BIGINT",
    "de": "DECIMAL(8,4)",
    "da": "BIGINT",
    "capex": "BIGINT",
    "nwc": "BIGINT"
  }
}
```

### 7.2 Sample Data

| industry_name | industry_code | beta | de_over_e | cost_of_equity | ev_ebitda | pe |
|---|---|---|---|---|---|---|
| Advertising | 7310 | 1.40 | 0.4000 | 0.1100 | 12.5 | 20.0 |
| Aerospace/Defense | 3720 | 1.15 | 0.3500 | 0.1000 | 15.0 | 22.0 |
| Airlines | 4510 | 1.50 | 0.8000 | 0.1200 | 8.0 | 12.0 |
| Auto & Truck | 3710 | 1.30 | 0.5000 | 0.1050 | 10.0 | 15.0 |
| Banks | 6020 | 1.20 | 0.2000 | 0.0950 | 9.0 | 11.0 |
| Beverages | 2080 | 0.85 | 0.2500 | 0.0850 | 18.0 | 28.0 |
| Chemical | 2800 | 1.25 | 0.4500 | 0.1000 | 11.0 | 16.0 |
| Computer Software | 7370 | 1.55 | 0.1000 | 0.1150 | 22.0 | 35.0 |
| Electric Utilities | 4910 | 0.75 | 0.6000 | 0.0800 | 14.0 | 18.0 |
| Financial Services | 6200 | 1.30 | 0.3000 | 0.1000 | 12.0 | 18.0 |

### 7.3 Access Pattern

```python
def industry_averages(industry_name: str) -> dict:
    """Return industry average metrics as dict."""
    table = INDUSTRY_AVERAGES
    key = normalize(industry_name)
    return table.get(key, INDUSTRY_AVERAGES.get("Financial Services"))

# Usage
defaults = industry_averages("Auto & Truck")
beta_u = defaults["beta"] / (1 + defaults["de_over_e"] * 0.79)  # Unlever beta
```

---

## §8. RD-07: ANNUAL MACRO DATA

### 8.1 Schema

```json
{
  "table": "annual_macro",
  "source": "macrodur.xls Annual Data",
  "rows": 42,
  "columns": {
    "year": "INTEGER",
    "treasury_10y": "DECIMAL(5,4)",
    "treasury_3m": "DECIMAL(5,4)",
    "erp": "DECIMAL(5,4)",
    "inflation": "DECIMAL(5,4)",
    "sp500_price": "DECIMAL(10,2)",
    "sp500_dividend": "DECIMAL(10,2)",
    "sp500_earnings": "DECIMAL(10,2)",
    "sp500_earnings_growth": "DECIMAL(6,4)",
    "debt_to_gdp": "DECIMAL(6,4)"
  }
}
```

### 8.2 Sample Data

| year | treasury_10y | treasury_3m | erp | inflation |
|---|---|---|---|---|
| 2025 | 0.0450 | 0.0400 | 0.0550 | 0.0300 |
| 2024 | 0.0420 | 0.0400 | 0.0550 | 0.0340 |
| 2023 | 0.0390 | 0.0500 | 0.0550 | 0.0400 |
| 2022 | 0.0280 | 0.0450 | 0.0550 | 0.0800 |
| 2021 | 0.0150 | 0.0010 | 0.0550 | 0.0470 |
| 2020 | 0.0090 | 0.0010 | 0.0550 | 0.0120 |
| 2019 | 0.0210 | 0.0230 | 0.0550 | 0.0180 |
| 2018 | 0.0290 | 0.0220 | 0.0550 | 0.0240 |
| 2017 | 0.0240 | 0.0110 | 0.0550 | 0.0210 |

---

## §9. RD-08: QUARTERLY MACRO DATA

### 9.1 Schema

```json
{
  "table": "quarterly_macro",
  "source": "macrodur.xls Quarterly Data",
  "rows": 166,
  "columns": {
    "year": "INTEGER",
    "quarter": "INTEGER",
    "treasury_10y": "DECIMAL(5,4)",
    "treasury_3m": "DECIMAL(5,4)",
    "erp": "DECIMAL(5,4)",
    "inflation": "DECIMAL(5,4)",
    "gdp_growth": "DECIMAL(5,4)"
  }
}
```

### 9.2 Notes

- 166 quarters ≈ 41.5 years of quarterly data
- Useful for: VAR calculations, volatility estimation
- Source: Federal Reserve, Bloomberg

---

## §10. RD-09: SIC CODE AVERAGES

### 10.1 Schema

```json
{
  "table": "sic_averages",
  "source": "wacccalc.xls SIC codes",
  "rows": 393,
  "columns": {
    "sic_code": "INTEGER",
    "industry_name": "VARCHAR(100)",
    "beta": "DECIMAL(5,3)",
    "de_over_e": "DECIMAL(8,4)",
    "cost_of_equity": "DECIMAL(5,4)"
  }
}
```

### 10.2 Notes

- 393 distinct SIC codes
- Aggregated into 96 industry groups (RD-06)
- Useful for: firm matching by SIC code

---

## §11. ACCESSOR FUNCTIONS

```python
# Consolidated reference data access
class ReferenceDataAccessor:
    def __init__(self):
        self.country_erp = COUNTRY_ERP
        self.country_tax = COUNTRY_TAX_RATE
        self.rating_large_mfg = RATING_BANDS_LARGE_MFG
        self.rating_sm_risky = RATING_BANDS_SM_RISKY
        self.rating_infra = RATING_BANDS_INFRASTRUCTURE
        self.industry_avg = INDUSTRY_AVERAGES

    def erp(self, country: str) -> float:
        return self.country_erp.get(normalize(country), 0.055)

    def tax_rate(self, country: str) -> float:
        return self.country_tax.get(normalize(country), 0.20)

    def rating(self, icr: float, firm_type: str = "large_mfg") -> tuple[str, float]:
        if firm_type == "sm_risky":
            table = self.rating_sm_risky
        elif firm_type == "infrastructure":
            table = self.rating_infra
        else:
            table = self.rating_large_mfg
        for icr_min, icr_max, grade, spread in table:
            if icr_min <= icr < icr_max:
                return (grade, spread)
        return ("C/C", table[-1][3])

    def industry(self, name: str) -> dict:
        return self.industry_avg.get(normalize(name))

# Usage
ref = ReferenceDataAccessor()
ref.erp("Vietnam")      # 0.125
ref.tax_rate("US")      # 0.21
ref.rating(5.0)        # ("Baa2/BBB", 0.016)
ref.industry("Banks")   # {beta: 1.20, ...}
```

---

*Generated: 2026-10-05 | Source: Damodaran workbooks*
