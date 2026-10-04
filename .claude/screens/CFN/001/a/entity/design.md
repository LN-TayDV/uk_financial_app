# CFN-001 — Entity Design

**Screen:** Phân tích Dupont (ROE)
**Bounded Context:** CFO Analytics — BC-3 (FCFF/EVA) + BC-5 (DDM/Dupont)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: DupontAnalysis (Aggregate Root / View Model)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Analysis identity | system |
| organizationId | UUID | required | Tổ chức | system |
| fromPeriod | string | required | Bắt đầu dải kỳ | user input |
| toPeriod | string | required | Kết thúc dải kỳ | user input |
| grain | Grain | required | Q / M | user input |
| onlyCertified | boolean | default false | Chỉ hiển thị kỳ CERT | user input |
| metrics | MetricRow[] | computed | Các metric theo kỳ | UC-CFO-011 |

---

## Entity: MetricRow

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Row identity | system |
| analysisId | UUID | FK, required | Parent DupontAnalysis | FK |
| metricCode | string | required | VD: ROE, margin, turnover | UC-CFO-011 |
| label | string | required | Nhãn tiếng Việt | UC-CFO-011 |
| unit | string | % / lan / ty | Đơn vị | UC-CFO-011 |
| values | (number/null)[] | per period | Giá trị từng kỳ | UC-CFO-011 |
| certBadge | boolean[] | per period | Kỳ đã CERT? | GOV-001 |
| deltaQoQ | (number/null)[] | per period | Δ theo quý | UC-CFO-011 |
| deltaYoY | (number/null)[] | per period | Δ theo năm | UC-CFO-011 |
| cagr | number/null | single | CAGR trên dải | UC-CFO-011 |

---

## Entity: ROICAnalysis

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Analysis identity | system |
| analysisId | UUID | FK, required | Parent DupontAnalysis | FK |
| periods | string[] | required | Dải kỳ | UC-CFO-013 |
| nopatValues | (number/null)[] | per period | NOPAT per kỳ | UC-CFO-013 |
| investedCapitalValues | (number/null)[] | per period | Invested Capital per kỳ | UC-CFO-013 |
| roicValues | (number/null)[] | per period | ROIC = NOPAT/IC per kỳ | UC-CFO-013 |
| waccValues | number[] | per period | WACC per kỳ (from SET-CFN-101) | UC-CFO-013 |
| spreadValues | (number/null)[] | per period | EconomicSpread = ROIC - WACC | UC-CFO-013 |
| evaValues | (number/null)[] | per period | EVA = Spread × IC | UC-CFO-013 |
| sgrValues | (number/null)[] | per period | SGR per kỳ | UC-CFO-013 |

---

## Value Objects

### ROE

| Field | Type | Description |
|---|---|---|
| value | number | LNST / VCSH (%) |
| source | string | B02 + B01 |

### BienLoiNhuanRong

| Field | Type | Description |
|---|---|---|
| value | number | LNST / DoanhThuThuan (%) |
| formula | string | NPM = #22-25 |
| source | string | B02 |

### VongQuayTaiSan

| Field | Type | Description |
|---|---|---|
| value | number | DoanhThuThuan / TongTaiSan (lần) |
| formula | string | AT = asset turnover |

### HeSoDonBay

| Field | Type | Description |
|---|---|---|
| value | number | TongTaiSan / VCSH (lần) |
| formula | string | EM = financial leverage |

### ROIC

| Field | Type | Description |
|---|---|---|
| value | number | NOPAT / InvestedCapital (%) |
| source | string | BC-3 #234 |
| tab | string | ROIC / Kinh tế |

### EconomicSpread

| Field | Type | Description |
|---|---|---|
| value | number | ROIC - WACC (điểm %) |
| source | string | BC-3 #233 |
| interpretation | string | >0 tạo giá trị; <0 phá hủy |

### EVA

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | (ROIC - WACC) × IC |
| source | string | BC-3 #141 |
| interpretation | string | >0 tạo giá trị cho cổ đông |

### RevGrowth

| Field | Type | Description |
|---|---|---|
| value | number | YoY revenue growth (%) |
| source | string | BC-5 #133 |

### SGR

| Field | Type | Description |
|---|---|---|
| value | number | ROE × (1 - Dividend Payout Ratio) (%) |
| source | string | BC-3 #146 |

### DeltaQoQ

| Field | Type | Description |
|---|---|---|
| value | number | % change vs previous quarter |
| direction | string | up/down/neutral |

### DeltaYoY

| Field | Type | Description |
|---|---|---|
| value | number | % change vs same quarter last year |
| direction | string | up/down/neutral |

### CAGR

| Field | Type | Description |
|---|---|---|
| value | number | (Ending/Beginning)^(1/n) - 1 (%) |
| periods | integer | Number of years |

### OnlyCertified

| Field | Type | Description |
|---|---|---|
| value | boolean | Nếu true, filter kỳ chưa CERT |

### NOPAT

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | EBIT × (1 - TaxRate) |
| source | string | BC-3 #122/188 |

---

## Enums

### AnalysisModeEnum

| Value | i18n | Description |
|---|---|---|
| RANGE | Da ky | Multi-period analysis (default) |
| SINGLE | Don ky | Single period |
| COMPARE_2 | So sanh 2 ky | Waterfall comparison |

### GrainEnum

| Value | i18n | Description |
|---|---|---|
| Q | Quy | Quarterly |
| M | Thang | Monthly |
| Y | Nam | Yearly |

---

## Relationships

```
DupontAnalysis (aggregate root / view model)
  1──n MetricRow
  1──n ROICAnalysis
  ├── ROE, BienLoiNhuanRong, VongQuayTaiSan, HeSoDonBay (value objects)
  ├── ROIC, EconomicSpread, EVA, SGR, NOPAT (value objects — ROICAnalysis tab)
  ├── DeltaQoQ, DeltaYoY, CAGR (computed value objects)
  └── Shares data with: B02 (LNST, Revenue), B01 (VCSH, TA), SET-CFN-101 (WACC)
```

---

## DTOs (from SPEC.md §9)

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `MatrixQuery` | metrics[], grain, from, to, onlyCertified | GET /analytics/matrix |
| `SeriesQuery` | series_id[], from, to, grain | GET /analytics/series |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `MatrixDTO` | periods, rows[], deltaQoQ, deltaYoY, cagr | DupontAnalysis + MetricRow |
| `MatrixRowDTO` | metric, label, values[], unit, certBadge[] | MetricRow |
| `SeriesDTO[]` | series_id, periods, values[], unit | Time series chart data |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `RunAnalysisCommand` | from, to, grain, onlyCertified, metrics[] | POST /analytics/dupont/run |

---

## Data Source

- **B02 BCTC**: LNST, DoanhThuThuan, EBIT → ROE, margin, NOPAT
- **B01 BCTC**: VCSH, TongTaiSan → leverage, turnover
- **SET-CFN-101**: WACC → ROIC spread, EVA
- **GOV-001**: CERT badges per period
- **BC Reference:** BC-5 (#30 ROE, #22-25 NPM, #133 Rev growth, #146 SGR) + BC-3 (#234 ROIC, #233 Economic spread, #141 EVA, #88 WACC)
