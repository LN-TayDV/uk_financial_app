# CFN-004 — Domain Design

**Screen:** Buồng Chỉ huy Chiến lược
**Bounded Context:** CFO Analytics — Strategic Command (BC-3 sub-domain)
**Parent screen:** 05-phan-he-phan-tich-cfo.md
**Damodaran Refs:** BC-3 (#456–495 APV/capital structure scenarios)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `GiaDinhDSO` | Giả định DSO (ngày) | ValueObject | Working Capital Days Sales Outstanding assumption. Số ngày phải thu bình quân. Slider giới hạn ±30 ngày so với baseline |
| `GiaDinhDPO` | Giả định DPO (ngày) | ValueObject | Working Capital Days Payable Outstanding assumption. Số ngày phải trả bình quân. Slider giới hạn ±30 ngày so với baseline |
| `GiaDinhTyLeVay` | Tỷ lệ nợ/(nợ+VCSH) | ValueObject | Debt-to-Capital ratio assumption. Slider phản ánh cơ cấu vốn mới. Dùng cho APV và WACC mô phỏng |
| `ROEMoPhong` | ROE mô phỏng | ValueObject | ROE tính lại với giả định WC mới. Output của mô phỏng |
| `WACCMoPhong` | WACC mô phỏng | ValueObject | WACC tính lại với tỷ lệ vay mới. Phụ thuộc GiaDinhTyLeVay + SET-CFN-101 params |
| `FCFEMoPhong` | FCFE mô phỏng | ValueObject | Free Cash Flow to Equity sau khi áp dụng giả định. Chart output. BC-3 #166 |
| `ScenarioId` | Kịch bản Phase5 | ValueObject | Bộ giả định Phase 5: Ebit stress, APV scenarios, debt path. Dùng trong tab Cơ cấu vốn |
| `EbitStress` | Stress EBIT | ValueObject | % giảm EBIT so với baseline trong stress scenario. BC-3 #488 |
| `MaxApv` | Max APV / kết quả | ValueObject | Maximum Adjusted Present Value. Kết quả tối ưu của APV calculation. BC-3 #493 |
| `HeatmapNhay` | Ma trận nhạy | ValueObject | Sensitivity matrix ±10% trên 2 biến đầu vào chính. Output chart cho strategic decisions |
| `DeXuatChienLuoc` | Gợi ý chiến lược | ValueObject | Bullet points tiếng Việt từ rule-based engine. Đề xuất hành động WC, cơ cấu vốn |

---

## Use Cases

### UC-CFO-041: Chạy mô phỏng WC what-if
- **Actor:** CFO
- **Trigger:** Kéo slider DSO/DPO/leverage + bấm "Chạy mô phỏng"
- **Preconditions:** Baseline DSO/DPO đã tính từ BCTC; WACC params SET-CFN-101
- **Flow:**
  1. Tính lại NWC effective: NWC = DSO × (Revenue/365) - DPO × (COGS/365)
  2. Tính ΔNWC = NWC_mới - NWC_baseline
  3. Tính FCFE mới với ΔNWC
  4. Tính ROEMoPhong với ROE formula
  5. Tính WACCMoPhong với GiaDinhTyLeVay mới
  6. Tính EconomicSpread = ROEMoPhong - WACCMoPhong
  7. Chạy heatmap ±10% trên DSO và DPO
  8. Rule-based engine tạo DeXuatChienLuoc
- **Postconditions:** ROE/WACC/FCFE chart cập nhật; heatmap hiển thị; gợi ý VN hiển thị

### UC-CFO-042: Chạy mô phỏng cơ cấu vốn / APV
- **Actor:** CFO
- **Trigger:** Tab "Cơ cấu vốn / APV" + bấm "Chạy"
- **Preconditions:** Baseline EBIT + D/E ratio có sẵn; SET-CFN-101 WACC params
- **Flow:**
  1. Áp dụng EbitStress lên EBIT baseline
  2. Tính APV = V_fully_unlevered + V_tax_shield
  3. Tính debt path theo scenario (#491–495)
  4. So sánh Cơ sở vs Kịch bản trên bảng + chart
- **Postconditions:** APV results, debt path, comparison table display

### UC-CFO-043: Lưu kế hoạch chiến lược
- **Actor:** CFO
- **Trigger:** Bấm "Lưu thành kế hoạch"
- **Preconditions:** Đã chạy mô phỏng ít nhất 1 lần
- **Flow:**
  1. POST `/cfo/command/save-plan` với full simulation params + results
  2. Backend persist: sliders, outputs, recommendations
  3. Trả về planId
- **Postconditions:** Plan persist; tab "Đã lưu" hiển thị plan

---

## Key Calculations / Business Rules

### Working Capital Simulation

```
ΔNWC = (GiaDinhDSO_mới - DSO_baseline) × (Revenue/365)
      - (GiaDinhDPO_mới - DPO_baseline) × (COGS/365)

FCFE_mới = FCFE_baseline - ΔNWC

WACC_mới = E/V × Re + D/V × Rd × (1 - T)
  trong đó: E/V = 1 - GiaDinhTyLeVay; D/V = GiaDinhTyLeVay
  Re = Rf + β × (Rm - Rf)  (từ SET-CFN-101)
  Rd = ChiPhiVayTruocThue (từ SET-CFN-101)

ROE_mới ≈ (EBIT/VCSH) × (1-T) - (D/VCSH) × (Rd × (1-T) - Rp)
```

### APV Calculation (BC-3 #456–495)

```
APV = V_unlevered + V_tax_shield
V_unlevered = Σ FCFF_t / (1 + r_unlevered)^t
V_tax_shield = Σ (T × D_t × r_d) / (1 + r_d)^t
```

### Heatmap Sensitivity

```
Grid: DSO ∈ [baseline × 0.9, baseline × 1.1] × DPO ∈ [baseline × 0.9, baseline × 1.1]
→ Output: ROE tại mỗi ô → color intensity
```

### Slider Limits

```
GiaDinhDSO ∈ [DSO_baseline - 30, DSO_baseline + 30] ngày
GiaDinhDPO ∈ [DPO_baseline - 30, DPO_baseline + 30] ngày
GiaDinhTyLeVay ∈ [0%, 80%]
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `WC_SimulationRun` | POST `/cfo/command/simulate` | CFN-004 (update charts) |
| `StrategicPlanSaved` | POST `/cfo/command/save-plan` | CFN-004 (tab Đã lưu) |
| `APVComputed` | Tab APV run | GOV-001 (paramHash if WACC changed) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| POST | `/cfo/command/simulate` | `SimulateCommand` → `SimulateResult` |
| POST | `/cfo/command/save-plan` | `SavePlanCommand` → `StrategicPlanDTO` |
| GET | `/cfo/command/plans` | `StrategicPlanDTO[]` |

```typescript
interface SimulateCommand {
  giaDinhDSO: number           // ngày
  giaDinhDPO: number           // ngày
  giaDinhTyLeVay: number      // 0-1
  ebitStress?: number          // % giảm EBIT (0.9 = -10%)
  scenarioId?: string
}

interface SimulateResult {
  roeMoPhong: number
  waccMoPhong: number
  fcfeMoPhong: number[]
  economicSpread: number
  heatmap: number[][]           // DSO × DPO sensitivity
  deXuatChienLuoc: string[]    // Bullet VN
  maxApv?: number
}
```
