---
name: rules-10-04_gov
description: >-
  10 — Domain GOV. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 10 — Domain GOV

## Mục lục (§1…§1)

1. [Module BA](#module-ba)

## §1 Module BA

# Phân hệ 8 — Quản trị số liệu & Giải thích chỉ số (P0 Analytics Governance)

> **Mã:** GOV
> Bổ sung **P0 chuẩn quốc tế:** Chốt số kỳ (certify) · Explain-the-number · (CF-02 version xem §4 liên kết CF).
> **Đọc trước:** [00-nguyen-tac-chung.md](../00-nguyen-tac-chung.md) · [Import schemas](../../09-product-ba/mock/IMPORT-SCHEMAS.md)

---

## Màn thuộc phân hệ này

| Mã | Loại | Tên màn | SPEC | Mock UI |
|----|------|---------|------|---------|
| MAIN-GOV-01 | Main | Chốt số kỳ phân tích | [SPEC.md](../../fn-screen/spa/MAIN-GOV-01/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-GOV-01/index.html) |
| UI-EXPLAIN | Component | Panel Giải thích chỉ số (nhúng HOME/CFO/CF/APAR) | [SPEC.md](../../fn-screen/spa/UI-EXPLAIN/SPEC.md) | [index.html](../../fn-screen/spa/UI-EXPLAIN/index.html) |

---

## 1. Tổng quan

| Hạng mục | Nội dung |
|----------|----------|
| **Mục tiêu** | Đảm bảo số dùng để quyết định là **đã chứng nhận**, **giải thích được**, **truy vết được** |
| **Người dùng** | KTT (chốt), CFO/GD (xem + Explain) |
| **Chuẩn quốc tế** | Governed metrics / certified actuals (FP&A); explainability |

---

## 2. MAIN-GOV-01 — Chốt số kỳ (Certify metrics)

> SSOT wire + G5: [`screens/MAIN-GOV-01/SPEC.md`](../../fn-screen/spa/MAIN-GOV-01/SPEC.md) · mock HTML cùng folder.
> **Không** tạo MAIN-GOV-02 — bulk = tab wizard trên GOV-01.

### 2.1 Tab A — Chốt một kỳ

```
┌─ Tab: [Chốt một kỳ] [Wizard chốt dải kỳ · G5] ───────────────────────────────────┐
│ Kỳ: [2026-Q2 ▼]  Trạng thái: ○ Nháp  ● Đã chốt  ○ Mở lại                        │
│ Nguồn: BCTC v3 · AR v2 · AP v2 · NH v1     [Mở DATA-01]                          │
│ Checklist: ☑ Dupont/Z  ☑ AR/AP  ☑ NH cân  ☑ WACC OK                               │
├─ KPI đóng băng: ROE · Z · DSO · DPO · Current · WACC · CCC #97                   │
├─ [Chốt] [Mở lại*] [PDF biên bản] ────────────────────────────────────────────────┤
└─ Audit … ────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Tab B — Wizard G5 (chốt dải kỳ · 3 bước)

| Bước | Nội dung |
|------|----------|
| **1** | Grain Q/M · Từ–Đến · preset 8Q/12Q/4Q / DATA-06 spine |
| **2** | Ma trận kỳ × BCTC/AR/AP/NH/WACC/Pack — chọn kỳ Đủ; Warn cần AcceptStale; Thiếu = bỏ qua |
| **3** | Chốt hàng loạt → `CERT-BULK-{id}` · partial success OK · PDF dải |

API: `GET …/bulk/preview` · `POST …/bulk/certify` · `GET …/bulk/{jobId}`.

### 2.3 Trường (tóm tắt)

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `KyChot` | Kỳ chốt | Single |
| `BulkFrom` / `BulkTo` / `Grain` | Dải | Wizard |
| `TrangThaiChot` | Nháp / Đã chốt / Mở lại | |
| `CertificationId` / `BulkJobId` | CERT / job | |
| `PeriodMatrix[]` | Sẵn sàng theo kỳ | Từ DATA |
| `AcceptStale` | Chấp nhận stale | Bước 3 |
| `KpiFreezeList` | Pack Decision | + CCC #97 |

### 2.4 Quy tắc

1. Chỉ **KTT** (hoặc QTV) được **Chốt** / **Chốt hàng loạt**.
2. Khi Đã chốt: HOME/CFO mặc định **snapshot**; "Xem nháp" = badge vàng.
3. Đổi import sau chốt → **Mở lại** + chốt lại.
4. WACC `paramHash` theo **từng kỳ** trong bulk.
5. Không chốt kỳ Lỗi / thiếu V-BCTC-02.
6. Partial success: không rollback kỳ đã CERT.

### 2.5 Liên kết DATA

**Dùng cho phân tích** (DATA-01) = publish *nháp*.
**Chốt / Chốt hàng loạt** (GOV-01) = certify *actuals*.
Lịch sử nhiều kỳ: DATA-06 → wizard bước 1.

---

## 3. UI-EXPLAIN — Panel Giải thích chỉ số (Explain-the-number)

### 3.1 Trigger

Mọi KPI card / điểm chart quan trọng có icon **?** hoặc click vào số → mở drawer phải.

### 3.2 Nội dung panel (bắt buộc)

```
┌─ Giải thích: ROE 11,1% ───────────────────────────────────────┐
│ Công thức: #30 DuPont — ROE = Biên × Vòng quay × Đòn bẩy     │
│ Kỳ: 2026-Q2 · Certification: CERT-2026Q2-01 (Đã chốt)         │
│                                                               │
│ Thành phần:                                                   │
│  Biên LN ròng   12,3%  ← LNST / DT     [→ dòng BCTC]          │
│  Vòng quay TS    0,43× ← DT / TS                              │
│  Đòn bẩy         2,10× ← TS / VCSH                            │
│                                                               │
│ Nguồn dữ liệu: bctc_q2_2026.json · importedAt …               │
│ Market/Assumption: (nếu có) Rf, β…                            │
│                                                               │
│ [Sao chép giải thích] [Mở FORM #30] [Mở DATA]                 │
└───────────────────────────────────────────────────────────────┘
```

### 3.3 Trường API logic

| Field | Mô tả |
|-------|-------|
| `kpiCode` / `formulaRef` | `#30` |
| `value` / `unit` | |
| `certificationId` | null nếu nháp |
| `inputs[]` | `{ label, value, sourceRef }` |
| `lineageSteps[]` | Chart → KPI → BCTC field → import file |
| `asOf` / `paramHash` | |

### 3.4 Nơi bắt buộc gắn Explain

| Màn | KPI tối thiểu |
|-----|----------------|
| HOME-00 | Tiền khả dụng, PT quá hạn, Current, Covenant headroom |
| CFO-01 | ROE + 3 nhân tố |
| CFO-02 | Z + từng Xi |
| CFO-03 | NPV, IRR, WACC dùng chiết khấu |
| CF-02 | Closing tuần / thiếu hụt |
| APAR-01/02 | DSO, DPO |

---

## 4. Version / Lock scenario — MAIN-CF-02 (bổ sung P0)

> Chi tiết bố cục CF: [CF/README.md](../CF/README.md). Mục này là **yêu cầu governance bắt buộc**.

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `ScenarioRunId` | Mã lần chạy | Auto |
| `ScenarioName` | Tên | VD: *Q3 Base — chốt ĐHCĐ* |
| `ScenarioType` | Cơ sở / Lạc quan / Thận trọng / Custom | |
| `Version` | Số nguyên | Tăng mỗi lần **Lưu phiên bản** |
| `LockStatus` | Nháp / Đã khóa | |
| `LockedBy` / `LockedAt` | | |
| `BasedOnCashAsOf` | Số dư đầu + AR/AP version | |

**Hành động thêm trên CF-02:**

| Nút | Kết quả |
|-----|---------|
| **Lưu phiên bản** | Tạo immutable snapshot matrix 13W |
| **Khóa phiên bản** | Không sửa giả định; dùng so sánh / báo cáo |
| **Mở khóa** | Chỉ CFO/KTT + lý do |
| **So sánh 2 phiên bản** | Overlay 2 line closing |

Quy tắc: HOME cảnh báo thiếu hụt chỉ lấy scenario **Đã khóa** (hoặc mặc định Base đã khóa gần nhất).

---

## 5. Phân quyền GOV

| Hành động | KTT | CFO | GD | QTV |
|-----------|:---:|:---:|:--:|:---:|
| Xem GOV-01 | ✓ | ✓ | ✓ | ✓ |
| Chốt / mở lại kỳ | ✓ | — | — | ✓ |
| **Chốt hàng loạt (G5)** | ✓ | — | — | ✓ |
| Explain panel | ✓ | ✓ | ✓ | ✓ |
| Khóa scenario CF-02 | ✓ | ✓ | — | ✓ |

---

## 6. UAT gắn P0

Xem [UAT-GOV / UAT-EXPLAIN / UAT-CF-VER](../../09-product-ba/product/16-data-lineage-and-uat.md).

---

## 7. Liên kết

| | |
|--|--|
| Schemas & samples | [../../ba-prototype/mock/IMPORT-SCHEMAS.md](../../09-product-ba/mock/IMPORT-SCHEMAS.md) |
| DATA import | [DATA/README.md](../DATA/README.md) |
| HOME / CFO | [HOME/README.md](../HOME/README.md) · [CFO/README.md](../CFO/README.md) |
| CF-02 | [CF/README.md](../CF/README.md) |

---

## Ghi chú BA prototype / demo

> Nguồn gốc: `ba-prototype/modules/08-gov-explain.md` (đã gộp vào đây). **Sprint:** Ngay sau DATA import.

### Checklist

- [ ] MAIN-GOV-01 Chốt / Mở lại + audit
- [ ] UI-EXPLAIN drawer trên HOME + CFO-01
- [ ] CF-02 Lưu/Khóa phiên bản
- [ ] Dùng samples trong `mock/samples/`

### BA Notes

```
Gaps:
```
