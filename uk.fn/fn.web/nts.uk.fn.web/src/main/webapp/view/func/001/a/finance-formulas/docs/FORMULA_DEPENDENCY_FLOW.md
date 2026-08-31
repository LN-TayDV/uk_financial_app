# Formula dependency flow — input → output (dev guide)

> **UI:** Tab **Lộ trình tính toán** trên máy tính công thức (`com-demo-001`)  
> **Data:** `data/formula-calculation-paths.ts`  
> **Engine:** `FormulaEvaluateEngine` — 1 API call = 1 `#N` (chưa auto-chain)

---

## 1. Kiến trúc tổng quan

```mermaid
flowchart LR
  subgraph User
    IN[Input gốc / bundle]
  end
  subgraph API
    EV["POST /evaluate { formulaNumber, params, cashFlows* }"]
  end
  subgraph Domain
    F["*Formulas.java"]
  end
  subgraph Future
    PATH[FormulaPathEngine]
  end
  IN --> PATH
  PATH --> EV
  EV --> F
  F --> OUT[result BigDecimal]
  OUT --> PATH
```

| Lớp                 | Mô tả                                                            |
|---------------------|------------------------------------------------------------------|
| **Input gốc**       | Số do user nhập: Rf, Rm, EBIT, Wi[], FCFF[]…                     |
| **Semantic param**  | Khái niệm nghiệp vụ (alias nhiều key Java)                       |
| **Formula step**    | Một `#N` + binding input                                         |
| **Output semantic** | beta, wacc, portfolioReturn… (API không trả tên — cần bảng SSOT) |
| **Composite**       | #462, #506 — nhiều công thức con trong một evaluate              |

---

## 2. Sơ đồ 6 phase (510 catalog)

```mermaid
flowchart TB
  subgraph P1["Phase 1 #1–70"]
    A1["BCTC #1–10"]
    A2["Tỷ số #11–30"]
    A3["TVM #31–44"]
    A4["NPV #62–70"]
  end

  subgraph P2["Phase 2 #71–205"]
    B1["#72 E(R)"]
    B2["#76 Cov"]
    B3["#80 β"]
    B4["#81 CAPM"]
    B5["#88 WACC"]
    B2 --> B3 --> B4 --> B5
  end

  subgraph P3["Phase 3 #206–405"]
    C1["#206 βp"]
    C2["#207 E(Rp)"]
    C3["#217 Sharpe"]
    C4["#227–230 DCF"]
    C5["#439 APV full"]
  end

  subgraph P4["Phase 4 #406–455"]
    D1["Academic / Quant"]
    D2["#431–438 Frontier"]
  end

  subgraph P5["Phase 5 #456–510"]
    E1["capitalParams"]
    E2["apvOverlay"]
    E3["portfolioParams"]
    E4["#506 Integrated"]
    E1 --> E4
    E2 --> E4
    E3 --> E4
  end

  A1 -->|"OCF"| RE177["#177"]
  B5 -->|"WACC"| C4
  C2 -->|"Rp"| C3
```

---

## 3. Lộ trình mẫu (CalculationPath)

### 3.1 OCF → Reinvestment (#177) — ví dụ tab Phase 2

User đang xem **#177** với Capex, ΔNWC, OCF. OCF có thể lấy từ:

```mermaid
flowchart LR
  EBIT[EBIT] --> OCF["#3 OCF"]
  DEP[Depreciation] --> OCF
  TAX[Taxes] --> OCF
  NWC0[Beginning NWC] --> DNWC["#2 ΔNWC"]
  NWC1[Ending NWC] --> DNWC
  CAPEX[Capex user] --> REINV["#177 Reinvestment rate"]
  OCF --> REINV
  DNWC --> REINV
```

### 3.2 CAPM → WACC

```mermaid
flowchart LR
  Pi["Pi[]"] --> COV["#76"]
  Ri["Ri[]"] --> COV
  Rm["Rm[]"] --> COV
  COV --> B80["#80 β"]
  Var["Var(Rm)"] --> B80
  B80 --> C81["#81 Ke"]
  Rf[Rf] --> C81
  Rm2[Rm] --> C81
  C81 --> W88["#88 WACC"]
  Kd[Kd] --> W88
  T[T] --> W88
  Wd[Wd] --> W88
```

### 3.3 Portfolio → Sharpe

```mermaid
flowchart LR
  Wi["Wi[] CF"] --> B206["#206 βp"]
  Bi["βi[] CF2"] --> B206
  Wi --> E207["#207 E(Rp)"]
  Ri["Ri[] CF2"] --> E207
  E207 --> S217["#217 Sharpe"]
  Rf2[Rf] --> S217
  Sig["σp param"] --> S217
```

**Lưu ý:** `#207` gọi nội bộ `#78` (`RiskReturnFormulas.portfolioReturn`).

### 3.4 DCF / APV

```mermaid
flowchart TB
  UFCF["UFCF[]"] --> N227["#227 NPV unlevered"]
  Ku[Ku] --> N227
  N227 --> A226["#226 APV"]
  TS[PV tax shields] --> A226
  DC[PV distress] --> A226
  WACC["#88 WACC"] --> E228["#228 EV FCFF"]
  FCFF["FCFF[]"] --> E228
```

### 3.5 Phase 5 integrated (#506)

```mermaid
flowchart TB
  CAP["CapitalStructureScenarioInput\ncapitalParams()"]
  APV["ApvScenarioOverlay\napvParams() + UFCF[]"]
  PORT["PortfolioScenarioInput\nportfolioParams() + Wi/Ri"]
  DEBT["debtLevels[] CF"]
  CAP --> ENG["FinanceScenarioEngine.integratedAnalysis"]
  APV --> ENG
  PORT --> ENG
  DEBT --> ENG
  ENG --> R1["max APV scenario"]
  ENG --> R2["min WACC scenario"]
  ENG --> R3["tangency portfolio"]
```

---

## 4. Semantic param — alias bắt buộc

| Semantic    | Keys trong FormulaEvalSpec               |
|-------------|------------------------------------------|
| Rf          | `riskFree`, `riskFreeRate`, `rate`       |
| Rm          | `marketReturn`                           |
| β           | `beta`, `portfolioBeta`, `unleveredBeta` |
| WACC        | `wacc`                                   |
| Wi[]        | `cashFlows` (2-flow weights)             |
| Ri[]        | `cashFlows2` (2-flow returns)            |
| FCFF/UFCF[] | `cashFlows` (NPV/DCF/APV)                |
| D[] sweep   | `cashFlows` (Phase 5 debt)               |

**Cùng field `cashFlows`, khác nghĩa** — xem `formula-eval-flow-defaults.ts` → `FLOW_SEMANTICS`.

---

## 5. Việc dev cần làm (roadmap)

1. **`FormulaPathEngine` (Java)** — topo-sort `CalculationPath`, gọi `FormulaEvaluateEngine` tuần tự, map `result` →
   param bước sau.
2. **`formula-output-semantics.yaml`** — `#206 → portfolioBeta`, `#88 → wacc`, …
3. **REST** — `POST /evaluate/path { pathId, context }` (optional).
4. **UI** — chọn mục tiêu (Sharpe, WACC, APV) → hiện wizard các bước + prefill.
5. **Test** — mở rộng `FormulaEvaluateValidationCases` thành multi-step path tests.

---

## 6. File tham chiếu

| File                             | Nội dung                    |
|----------------------------------|-----------------------------|
| `FormulaEvaluatePhase1..5.java`  | specOf + evaluate           |
| `FormulaEvalTestSupport.java`    | smoke 496 + evaluateLikeApi |
| `formula-calculation-paths.ts`   | Path SSOT cho UI            |
| `formula-eval-flow-defaults.ts`  | CF semantics                |
| `FinanceScenarioEngine.java`     | #506–510 composite          |
| `useFinanceFormulaCalculator.ts` | REST scenario bundles       |

---

## 7. Reserved slots (không evaluate)

#151–159, #250–254 — `supported=false`, không nằm trong lộ trình.
