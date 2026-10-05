# 21 — ERROR HANDLING GUIDE

> **Artifact**: 21_ERROR_HANDLING_GUIDE
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Edge cases, division-by-zero, invalid inputs, and boundary conditions for every financial calculation
> **Scope**: 25+ formulas with specific error cases and recovery strategies

---

## §1. PURPOSE

Financial calculations are prone to edge cases: zero denominators, negative values, invalid ratios,
and non-convergent results. This guide documents every known edge case from Damodaran verification
and provides specific recovery strategies.

---

## §2. ICR (Interest Coverage Ratio)

### WC-01: Interest Coverage Ratio

```
Formula: ICR = EBIT / Interest

Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| Interest = 0 | No debt | Return 10,000,000 | Damodaran convention |
| EBIT = 0 | No profit | Return 0 | Valid zero |
| EBIT < 0 | Operating loss | Return negative ICR | Flag as distressed |
| Interest < 0 | Invalid | Return NaN | Error: interest cannot be negative |
| EBIT = 0 AND Interest = 0 | No profit, no debt | Return 10,000,000 | No debt = no risk |
| Both negative | Invalid | Return NaN | Error: both negative |

**Python Implementation:**
```python
def interest_coverage_ratio(ebit: float, interest: float) -> float:
    if interest < 0:
        raise ValueError("Interest expense cannot be negative")
    if interest == 0:
        return 10_000_000.0  # Damodaran convention: no debt = no risk
    return ebit / interest
```

---

## §3. SYNTHETIC RATING

### WC-02: VLOOKUP Rating

```
Formula: Rating = VLOOKUP(ICR, rating_table, 3)
Input: ICR (0 to infinity)

Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| ICR > 8.5 | Excellent coverage | "Aaa/AAA" | Cap at highest band |
| ICR = 0 | No profit | "C/C" | Floor at lowest band |
| ICR < 0 | Negative | "C/C" | Treat as distressed |
| ICR extremely high | > 999999 | "Aaa/AAA" | Cap lookup |
| Unknown firm type | None | Default to Large Mfg | Use large manufacturing |

**Python Implementation:**
```python
def synthetic_rating(icr: float, firm_type: str = "large_mfg") -> tuple[str, float]:
    if icr < 0:
        return ("C/C", 0.200)  # Distressed
    if icr > 999999:
        icr = 999999  # Cap for lookup

    if firm_type == "sm_risky":
        table = RATING_BANDS_SM_RISKY
    elif firm_type == "infrastructure":
        table = RATING_BANDS_INFRASTRUCTURE
    else:
        table = RATING_BANDS_LARGE_MFG

    for icr_min, icr_max, grade, spread in table:
        if icr_min <= icr < icr_max:
            return (grade, spread)

    return (table[-1][2], table[-1][3])  # Floor at lowest band
```

---

## §4. COST OF DEBT

### WC-04: Pre-tax Cost of Debt

```
Formula: Kd = Rf + Default_Spread + Country_Spread

Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| Rf < 0 | Negative risk-free (Japan, Switzerland) | Kd = Rf + Spread | Allowed |
| Spread < 0 | Invalid | Kd = Rf (floor) | Spread cannot be negative |
| Kd < 0.005 | Below floor | Kd = 0.005 | Damodaran floor: 0.5% |
| Rf very high | > 10% | Kd may exceed 15% | Valid, flag high cost |

**Python Implementation:**
```python
def pre_tax_cost_of_debt(
    risk_free: float,
    default_spread: float,
    country_spread: float = 0.0
) -> float:
    if default_spread < 0:
        default_spread = 0.0  # Floor
    kd = risk_free + default_spread + country_spread
    if kd < 0.005:
        return 0.005  # Damodaran floor
    return kd
```

### WC-05: After-tax Cost of Debt

```
Formula: Kd_AT = Kd × (1 − t)

Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| Tax = 0 | No tax benefit | Kd_AT = Kd | Zero tax rate |
| Tax = 1 | Theoretical | Kd_AT = 0 | No after-tax cost |
| Tax < 0 | Invalid | Return NaN | Error: negative tax |
| Tax > 1 | Invalid | Return NaN | Error: tax > 100% |
| Tax = 100% | Theoretical | Kd_AT = 0 | Valid edge case |

**Python Implementation:**
```python
def after_tax_cost_of_debt(kd: float, tax_rate: float) -> float:
    if tax_rate < 0:
        raise ValueError("Tax rate cannot be negative")
    if tax_rate > 1:
        raise ValueError("Tax rate cannot exceed 100%")
    return kd * (1.0 - tax_rate)
```

---

## §5. HAMADA BETA

### WC-06: Unlevered Beta

```
Formula: β_U = β_L / (1 + D/E × (1 − t))

Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| D/E = 0 | No debt | β_U = β_L | No financial leverage |
| D/E < 0 | Invalid | Return NaN | Error: negative D/E |
| Tax = 0 | No tax shield | β_U = β_L / (1 + D/E) | No tax benefit |
| Tax = 100% | Full deduction | β_U = β_L / (1 + D/E) | Same as tax = 0 |
| β_L = 0 | Zero beta | β_U = 0 | No systematic risk |
| β_L < 0 | Negative beta | β_U < 0 | Possible for gold/mining |
| β_U > β_L | Invalid | Error | β_U must be ≤ β_L |

**Python Implementation:**
```python
def hamada_unlever(beta_levered: float, de_ratio: float, tax_rate: float) -> float:
    if de_ratio < 0:
        raise ValueError("D/E ratio cannot be negative")
    if beta_levered < 0:
        # Negative beta is possible for certain sectors
        pass
    if de_ratio == 0:
        return beta_levered
    leverage_factor = 1.0 + de_ratio * (1.0 - tax_rate)
    return beta_levered / leverage_factor
```

### WC-07: Levered Beta

```
Formula: β_L = β_U × (1 + D/E × (1 − t))

Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| D/E = 0 | No debt | β_L = β_U | No financial leverage |
| Tax = 0 | No tax | β_L = β_U × (1 + D/E) | Higher beta |
| β_U = 0 | No business risk | β_L = 0 | Still zero |
| β_U < 0 | Negative | β_L < 0 | Possible |
| β_L < β_U | Invalid | Error | β_L must be ≥ β_U |

**Invariant Check:**
```python
def verify_hamada(beta_u: float, beta_l: float, de_ratio: float, tax_rate: float) -> bool:
    if de_ratio == 0:
        return abs(beta_u - beta_l) < 1e-10
    leverage_factor = 1.0 + de_ratio * (1.0 - tax_rate)
    expected_beta_l = beta_u * leverage_factor
    return abs(beta_l - expected_beta_l) < 1e-10
```

---

## §6. WACC

### WC-08: Weighted Average Cost of Capital

```
Formula: WACC = E/V × Ke + D/V × Kd_AT

Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| E/V + D/V ≠ 1 | Weights don't sum to 1 | Normalize or error | Weights must sum to 1 |
| Ke < Kd_AT | Equity cheaper than debt | Valid but flag | Unusual, possible in distress |
| WACC > Ke | WACC exceeds cost of equity | Error | Invariant: WACC ≤ Ke |
| WACC < Kd_AT | WACC below cost of debt | Error | Invariant: WACC ≥ Kd_AT |
| WACC = 0 | Zero cost of capital | Possible | Flag: unusual |
| WACC < 0 | Negative cost of capital | Error | WACC cannot be negative |
| Ke = 0 | Zero cost of equity | Valid | Rare, possible for risk-free |
| Kd_AT = 0 | Zero after-tax debt cost | Valid | Tax rate = 100% |

**Invariant Checks:**
```python
def calculate_wacc(equity_weight: float, equity_cost: float,
                    debt_weight: float, debt_cost: float) -> float:
    # Check weights sum to 1
    total_weight = equity_weight + debt_weight
    if abs(total_weight - 1.0) > 1e-10:
        raise ValueError(f"Weights must sum to 1, got {total_weight}")

    wacc = equity_weight * equity_cost + debt_weight * debt_cost

    # Invariant: Kd_AT ≤ WACC ≤ Ke
    if wacc < debt_cost - 1e-10:
        raise ValueError(f"WACC {wacc:.4f} < Kd_AT {debt_cost:.4f}")
    if wacc > equity_cost + 1e-10:
        raise ValueError(f"WACC {wacc:.4f} > Ke {equity_cost:.4f}")

    if wacc < 0:
        raise ValueError("WACC cannot be negative")

    return wacc
```

---

## §7. BLACK-SCHOLES

### BS-01: d1

```
Formula: d1 = [ln(S/K) + (r + q + σ²/2) × T] / (σ × √T)

Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| S = 0 | Firm value = 0 | d1 → -infinity | Firm bankrupt |
| K = 0 | No debt | d1 → +infinity | Infinite equity value |
| σ = 0 | No volatility | d1 = ln(S/K) / 0 = undefined | Error: division by zero |
| σ < 0 | Invalid | Error | Volatility must be non-negative |
| T = 0 | No time | d1 → ln(S/K) / 0 = undefined | Error: division by zero |
| T < 0 | Invalid | Error | Time must be non-negative |
| S = K | At-the-money | d1 = (0 + (r+q+σ²/2)×T) / (σ√T) | Valid |
| S > K | In-the-money | d1 > 0 | Equity in the money |
| S < K | Out-of-the-money | d1 < 0 | Equity out of the money |
| r + q + σ²/2 = 0 | Near zero | d1 ≈ ln(S/K) / (σ√T) | Valid but may be extreme |

**Python Implementation:**
```python
def black_scholes_d1(spot: float, strike: float, risk_free: float,
                     dividend: float, volatility: float, time: float) -> float:
    if volatility <= 0:
        raise ValueError("Volatility must be positive")
    if time <= 0:
        raise ValueError("Time must be positive")
    if strike <= 0:
        raise ValueError("Strike price must be positive")

    import math
    sqrt_t = math.sqrt(time)
    numerator = (math.log(spot / strike) +
                 (risk_free + dividend + 0.5 * volatility ** 2) * time)
    denominator = volatility * sqrt_t
    return numerator / denominator
```

### BS-02: d2

```
Formula: d2 = d1 − σ × √T

Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| σ × √T = 0 | σ = 0 or T = 0 | Error | Already handled in d1 |
| d2 > d1 | Invalid | Error | d2 must be ≤ d1 |
| d2 < d1 | Normal | Valid | Always true |

**Python Implementation:**
```python
def black_scholes_d2(d1: float, volatility: float, time: float) -> float:
    return d1 - volatility * math.sqrt(time)
```

### BS-03: Call Value (Merton)

```
Formula: C = S × e^(−qT) × N(d1) − K × e^(−rT) × N(d2)

Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| C < 0 | Negative call | Return max(0, C) | Capped at 0 (limited liability) |
| C = 0 | Zero equity | Possible | Firm value = debt |
| C = S | Deep ITM | Possible | When K = 0 |
| S < K × e^((r−q)×T) | Very OTM | C ≈ 0 | Flag as distressed |
| N(d1) = 0 | Far OTM | C small | Possible |
| N(d2) = 0 | Far OTM | C ≈ S × e^(−qT) | Small value |

**Python Implementation:**
```python
def merton_call(spot: float, strike: float, risk_free: float,
                dividend: float, volatility: float, time: float) -> float:
    from scipy.stats import norm

    d1 = black_scholes_d1(spot, strike, risk_free, dividend, volatility, time)
    d2 = black_scholes_d2(d1, volatility, time)

    call = (spot * math.exp(-dividend * time) * norm.cdf(d1) -
            strike * math.exp(-risk_free * time) * norm.cdf(d2))

    return max(0.0, call)  # Limited liability: C >= 0
```

---

## §8. TERMINAL VALUE

### FC-04: Gordon Growth Terminal Value

```
Formula: TV = FCFF_n × (1+g) / (WACC − g)

Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| WACC = g | No spread | Return infinity or error | Critical: division by zero |
| WACC < g | Negative spread | Return negative TV | Error: invalid |
| WACC < 0 | Negative WACC | Return negative TV | Error: WACC must be > 0 |
| g = 0 | Zero growth | TV = FCFF_n / WACC | Valid |
| g < 0 | Negative growth | Valid | Possible for shrinking firm |
| g > WACC | Invalid | Error | Cannot exceed WACC |
| g > 0.20 | Unrealistic growth | Flag warning | g should be < GDP growth |
| FCFF_n = 0 | No cash flow | TV = 0 | Valid but flag |

**Python Implementation:**
```python
def terminal_value_gordon(fcff_last: float, wacc: float, growth_rate: float) -> float:
    if growth_rate >= wacc:
        raise ValueError(f"Growth rate {growth_rate:.4f} must be < WACC {wacc:.4f}")
    if wacc <= 0:
        raise ValueError(f"WACC {wacc:.4f} must be positive")
    if growth_rate > 0.20:
        raise ValueError(f"Growth rate {growth_rate:.4f} exceeds 20% — unrealistic")
    if fcff_last == 0:
        return 0.0
    return fcff_last * (1.0 + growth_rate) / (wacc - growth_rate)
```

---

## §9. FCFF

### FC-01: Free Cash Flow to Firm

```
Formula: FCFF = NOPAT + D&A − ΔNWC − CapEx

Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| NOPAT < 0 | Operating loss | FCFF may be negative | Possible, flag as distressed |
| D&A = 0 | No depreciation | Valid | Manufacturing firms |
| ΔNWC = 0 | No change | Valid | Stable business |
| ΔNWC < 0 | Working capital decrease | FCFF increases | Cash inflow from WC |
| CapEx = 0 | No investment | Valid | Service firms |
| CapEx < 0 | Invalid | Error | CapEx cannot be negative |
| FCFF = 0 | Zero cash flow | Valid | Possible for distressed firm |
| FCFF < 0 | Negative cash flow | Valid but flag | Investing phase firm |

---

## §10. REFERENCE DATA LOOKUPS

### RD-02: Country ERP

```
Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| Country not found | Invalid name | Error or default | Use "Global" as fallback |
| Country = "Global" | Aggregate | Return global ERP | 5.5% typical |
| Empty string | Invalid | Error | Require non-empty input |
| Case mismatch | "vietnam" vs "Vietnam" | Return correct | Case-insensitive lookup |

### RD-03: Tax Rate

```
Edge Cases:
```

| Scenario | Input State | Expected Output | Handling |
|---|---|---|---|
| Tax rate = 0 | No tax | Valid | Some jurisdictions |
| Tax rate > 1 | Invalid | Error | Cannot exceed 100% |
| Tax rate < 0 | Invalid | Error | Cannot be negative |
| Tax rate = 1 | 100% | Valid | Theoretical |

---

## §11. ERROR PRIORITY MATRIX

| Error | Priority | Impact | Action |
|---|---|---|---|
| Division by zero | P0 | Block | Return error or special value |
| Negative WACC | P0 | Block | Validate inputs |
| WACC = g (terminal value) | P0 | Block | Validate inputs |
| WACC > Ke | P0 | Block | Check invariant |
| WACC < Kd_AT | P0 | Block | Check invariant |
| β_L < β_U | P0 | Block | Check Hamada invariant |
| Negative tax rate | P0 | Block | Validate input |
| Tax rate > 100% | P0 | Block | Validate input |
| σ = 0 or T = 0 | P0 | Block | Black-Scholes undefined |
| ICR < 0 | P1 | Warning | Flag as distressed |
| Kd < 0.5% | P1 | Warning | Apply floor |
| g > 20% | P1 | Warning | Unrealistic growth |
| FCFF < 0 | P1 | Warning | Possible |
| β_L < 0 | P2 | Note | Possible for gold/mining |
| Negative growth | P2 | Note | Possible for shrinking firm |

---

## §12. VALIDATION DECORATOR PATTERN

```python
from functools import wraps

def validate_financial_calculation(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        try:
            result = func(*args, **kwargs)
            # Check for NaN or infinity
            if result != result:  # NaN check
                raise ValueError(f"{func.__name__} returned NaN")
            if result == float('inf') or result == float('-inf'):
                raise ValueError(f"{func.__name__} returned infinity")
            return result
        except Exception as e:
            raise FinancialCalculationError(f"{func.__name__}: {e}") from e
    return wrapper

class FinancialCalculationError(Exception):
    """Raised when a financial calculation fails."""
    pass

@validate_financial_calculation
def wacc(equity_weight, equity_cost, debt_weight, debt_cost):
    return equity_weight * equity_cost + debt_weight * debt_cost
```

---

*Generated: 2026-10-05 | Source: Damodaran workbooks*
