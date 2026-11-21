# CFN-003 — Entity Design

**Screen:** Thẩm định Dự án Đầu tư
**Bounded Context:** CFO Analytics — BC-7 (Capital Budgeting: NPV, IRR, Payback)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: InvestmentProject (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| projectId | UUID | PK, auto | Project identity | system |
| organizationId | UUID | required, FK | Tổ chức | system |
| tenDuAn | string | required, unique/org+year | Tên dự án | user input |
| moTaDuAn | string | nullable | Mô tả chi tiết | user input |
| chiPhiDauTu | MonetaryAmount | > 0 | CapEx t=0 (dương) | user input |
| laiSuatChietKhau | Percentage | 0-100 | Discount rate cho NPV | user/SET-CFN-101 |
| cashFlows | CashFlowEntry[] | min 1 | Dòng tiền theo năm | user input |
| npv | MonetaryAmount | computed | Net Present Value | UC-CFO-031 |
| irr | Percentage | nullable | Internal Rate of Return | UC-CFO-031 |
| paybackPeriod | number | computed | Thời gian hoàn vốn (năm) | UC-CFO-031 |
| conclusion | KetLuan | computed | Khuyến nghị | UC-CFO-031 |
| status | ProjectStatus | default DRAFT | DRAFT / EVALUATED / APPROVED | UC-CFO-031 |
| createdAt | datetime | required | Ngày tạo | system |
| updatedAt | datetime | required | Ngày cập nhật | system |
| createdBy | UUID | required | Actor | system |

**Invariant:** `projectId` persists across sessions. `npv`, `irr`, `paybackPeriod` are recomputed when WACC changes.

---

## Entity: CashFlowEntry

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Entry identity | system |
| projectId | UUID | FK, required | Parent InvestmentProject | FK |
| year | integer | 1 to N | Năm thứ N | user input |
| cashFlow | MonetaryAmount | required | Dòng tiền ròng năm N | user input |
| discountFactor | number | computed | 1/(1+r)^year | UC-CFO-031 |
| presentValue | MonetaryAmount | computed | CF × discountFactor | UC-CFO-031 |
| cumulative | MonetaryAmount | computed | Tích lũy chưa chiết khấu | UC-CFO-031 |

---

## Entity: CashFlowSchedule

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Schedule identity | system |
| projectId | UUID | FK, required | Parent InvestmentProject | FK |
| entries | CashFlowEntry[] | required | Danh sách entries | UC-CFO-031 |
| totalPV | MonetaryAmount | computed | Σ PV |
| cumulativePath | (MonetaryAmount)[] | computed | Path for chart |

---

## Value Objects

### TenDuAn

| Field | Type | Description |
|---|---|---|
| value | string | Tên dự án đầu tư |
| uniquenessScope | string | Unique per DN per year |

### MoTaDuAn

| Field | Type | Description |
|---|---|---|
| value | string | Mô tả: quy mô, thời gian, địa điểm, mục tiêu |

### ChiPhiDauTu

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | I₀ = CapEx ban đầu t=0, > 0 |

### LaiSuatChietKhau

| Field | Type | Description |
|---|---|---|
| value | Percentage | Discount rate (default = WACC from SET-CFN-101) |
| source | string | SET-CFN-101 / manual override |

### DongTienNamN

| Field | Type | Description |
|---|---|---|
| year | integer | Năm thứ N |
| value | MonetaryAmount | Dòng tiền ròng năm N |

### NPV

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | Σ CF_t/(1+r)^t - I₀ |
| isPositive | boolean | NPV > 0 → tạo giá trị |
| formula | string | BC-7 #62 |

### IRR

| Field | Type | Description |
|---|---|---|
| value | Percentage | Internal Rate of Return |
| isConverged | boolean | Newton-Raphson hội tụ? |
| formula | string | BC-7 #63 — r* sao cho NPV(r*) = 0 |
| note | string | null nếu không hội tụ |

### ThoiGianHoanVon

| Field | Type | Description |
|---|---|---|
| value | number | Số năm đến khi tích lũy = I₀ |
| isExact | boolean | Năm chính xác hoặc nội suy |
| formula | string | BC-7 #66 — không chiết khấu |

### KetLuan

| Field | Type | Description |
|---|---|---|
| value | enum | NEN_DAU_TU / CAN_NHAC / KHONG_NEN |
| label | string | "Nên đầu tư" / "Cân nhắc" / "Không nên" |
| color | string | xanh / vang / do |
| logic | string | NPV>0 AND IRR>WACC → Nên đầu tư |

---

## Enums

### KetLuanEnum

| Value | i18n | Color | Rule |
|---|---|---|---|
| NEN_DAU_TU | Nen dau tu | xanh | NPV > 0 AND IRR > WACC |
| CAN_NHAC | Can nhac | vang | NPV > 0 OR IRR > WACC |
| KHONG_NEN | Khong nen | do | NPV <= 0 AND IRR <= WACC |

### ProjectStatusEnum

| Value | i18n | Description |
|---|---|---|
| DRAFT | Nhap | Đang nhập, chưa tính |
| EVALUATED | Da danh gia | Đã chạy NPV/IRR |
| APPROVED | Da duyet | CFO duyệt |

---

## Relationships

```
InvestmentProject (aggregate root)
  1──n CashFlowEntry
  ├── NPV, IRR, ThoiGianHoanVon, KetLuan (computed value objects)
  ├── ChiPhiDauTu (value object)
  ├── LaiSuatChietKhau (value object — defaults from SET-CFN-101 WACC)
  └── Triggers → ProjectEvaluated / ProjectSaved event
```

---

## DTOs (from SPEC.md §9)

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ProjectQuery` | organizationId | GET /cfo/projects |
| `EvaluateQuery` | initialInvestment, discountRate, cashFlows[] | GET (for URL-share) |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `ProjectDTO` | projectId, tenDuAn, moTaDuAn, initialInvestment, discountRate, cashFlows[], npv, irr, paybackPeriod, conclusion, createdAt, updatedAt | InvestmentProject |
| `EvaluateResult` | npv, irr, paybackPeriod, conclusion, cashFlowSchedule[] | UC-CFO-031 |
| `CashFlowScheduleDTO` | year, cashFlow, discountFactor, presentValue, cumulative | CashFlowEntry |
| `CompareResult` | projects[], npvRank, irrRank, paybackRank | UC-CFO-032 |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `EvaluateCommand` | initialInvestment, discountRate, cashFlows[], projectName? | POST /cfo/projects/evaluate |
| `CreateProjectCommand` | tenDuAn, moTaDuAn, initialInvestment, discountRate, cashFlows[], npv, irr, paybackPeriod, conclusion | POST /cfo/projects |
| `UpdateProjectCommand` | projectId, tenDuAn, moTaDuAn, initialInvestment, discountRate, cashFlows[] | PUT /cfo/projects/{id} |
| `DeleteProjectCommand` | projectId | DELETE /cfo/projects/{id} |

---

## Data Source

- **SET-CFN-101**: WACC as default LaiSuatChietKhau
- **User input**: ChiPhiDauTu, DongTienNamN[], TenDuAn, MoTaDuAn
- **BC Reference:** BC-7 (NPV #62, IRR #63/418, Payback Period #66, Discounted Payback #67)
