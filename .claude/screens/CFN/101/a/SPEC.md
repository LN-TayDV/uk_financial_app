# CFN-101 — Tham số WACC & CAPM

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Setting                                                          |
| **Phân hệ**       | CFO                                                              |
| **Parent**        | [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md) |
| **Menu**          | Phân tích CFO → Cài đặt → WACC                                   |
| **Persona chính** | CFO, QTV                                                         |
| **Priority MVP**  | P1                                                               |
| **Độ chín**       | B                                                                |

---

## 1. Mục đích (1–2 câu)

Cấu hình Rf, β, cơ cấu vốn và chi phí vay để tính WACC — feed CFO-03, CFO-04 và GOV paramHash.

## 2. User story

> Là **CFO**, tôi muốn **nhập tham số CAPM và cơ cấu nợ/vốn**, để **NPV và mô phỏng chiến lược dùng cùng một WACC**.

## 3. Điều kiện vào / Deep-link

| Từ                | Điều kiện   | Đến tiếp |
|-------------------|-------------|----------|
| CFO-03 thiếu WACC | Banner      | CFN-101  |
| GOV checklist     | WACC params | CFN-101  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Tham số WACC & CAPM ────────────────────────────────────────────────────────────┐
│ Card «CAPM»                                                                      │
│   Rf * (%) | Rm−Rf * (%) | Beta *                                                │
│   [Lấy Rf từ thị trường — P1 SET-MKT]                                            │
│ Card «Cơ cấu & nợ»                                                               │
│   Nợ/(nợ+VCSH) * | Chi phí vay TT * | Thuế TNDN (SYS readonly)                   │
│ Card «Kết quả»                                                                   │
│   Re (auto) | Rd sau thuế (auto) | WACC (auto, lớn)                              │
│   Tooltip: Re = Rf + β×(Rm−Rf); WACC = E/V×Re + D/V×Rd×(1−T)                     │
│ Sticky: [Lưu] [Hủy]                                                              │
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                   | Nhãn VN        | Kiểu | BB | Nguồn / Ghi chú         |
|----------------------|----------------|------|:--:|-------------------------|
| `LaiSuatPhiiRuiRo`   | Rf             | %    | ✓  | Trái CP VN 10Y          |
| `PhanBuRuiRoTM`      | Rm−Rf          | %    | ✓  | VN-Index equity premium |
| `Beta`               | Beta           | Số   | ✓  | ≥ 0                     |
| `TyLeNoVCSH`         | Nợ/(nợ+VCSH)   | %    | ✓  | D/V; E/V = 1 − D/V      |
| `ChiPhiVayTruocThue` | Chi phí vay TT | %    | ✓  | Rd trước thuế           |
| `ThueSuatTNDN`       | Thuế TNDN      | %    |    | SET-SYS-02 readonly     |
| `ChiPhiVonCoPhan`    | Re             | %    |    | Auto: Rf + β×(Rm−Rf)    |
| `ChiPhiVaySauThue`   | Rd sau thuế    | %    |    | Auto: Rd×(1−T)          |
| `WACC`               | WACC           | %    |    | Auto readonly           |

**Công thức:** Re = Rf + β×(Rm−Rf); WACC = E/V×Re + D/V×Rd×(1−T).

## 6. Table · Chart · Đa kỳ

N/A — tham số scalar; lịch sử đổi param → audit GOV (paramHash).

## 7. API / DTO

| Method  | Resource                                                           | DTO                                      |
|---------|--------------------------------------------------------------------|------------------------------------------|
| GET     | `/settings/cfo/wacc`                                               | → `WACCDTO`                              |
| PUT     | `/settings/cfo/wacc`                                               | `UpdateWACCCommand` → `WACCDTO`          |
| GET     | `/settings/cfo/wacc/preview`                                       | `PreviewWACCQuery` → `WACCPreviewDTO`     |

### 7.1 Request DTO

```typescript
interface WACCQuery {
    organizationId?: string;
}

interface PreviewWACCQuery {
    laiSuatPhiRuiRo?: number;    // Rf [%]
    phanBuRuiRo?: number;         // Rm-Rf [%]
    beta?: number;                // Beta [0-5]
    tyLeNoVCSH?: number;          // D/V [%]
    chiPhiVayTruocThue?: number;  // Rd [%]
}

interface UpdateWACCCommand {
    laiSuatPhiRuiRo: number;
    phanBuRuiRo: number;
    beta: number;
    tyLeNoVCSH: number;
    chiPhiVayTruocThue: number;
}
```

### 7.2 Result DTO

```typescript
interface WACCDTO {
    id: string;
    laiSuatPhiRuiRo: number;
    phanBuRuiRo: number;
    beta: number;
    tyLeNoVCSH: number;
    chiPhiVayTruocThue: number;
    thueSuatTNDN: number;
    chiPhiVonCoPhan: number;
    chiPhiVaySauThue: number;
    wacc: number;
    paramHash: string;
    updatedAt: string;
    updatedBy: string;
}

interface WACCPreviewDTO {
    chiPhiVonCoPhan: number;   // Re = Rf + beta*(Rm-Rf)
    chiPhiVaySauThue: number;  // Rd*(1-T)
    wacc: number;
}
```

### 7.3 WACC Validation Range

| Field          | Min | Max |
|----------------|-----|-----|
| `laiSuatPhiRuiRo` (Rf) | 0%  | 30% |
| `phanBuRuiRo` (Rm-Rf)   | 0%  | 20% |
| `beta`               | 0    | 5   |
| `tyLeNoVCSH` (D/V)  | 0%  | 80% |
| `chiPhiVayTruocThue` (Rd) | 0% | 30% |

### 7.4 Enums

| Enum   | Values                          |
|--------|---------------------------------|
| `Grain`| `Q` (Quý), `M` (Tháng), `Y` (Năm) |

## 8. Hành động

| Nút                      | Kết quả                            | Quyền    |
|--------------------------|------------------------------------|----------|
| **Lưu**                  | Persist + cập nhật paramHash draft | CFO, QTV |
| **Hủy**                  | Discard về giá trị đã lưu          | CFO      |
| **Lấy Rf từ thị trường** | Prefill Rf (P1 SET-MKT)            | CFO      |

## 8. Quy tắc & validation

1. % nhập: Rf, Rm−Rf, Rd, D/V ∈ [0, 100]; Beta ∈ [0, 5] (warn nếu > 3).
2. WACC / Re / Rd sau thuế **tính auto** — không sửa tay.
3. Thay đổi sau CERT → banner: cần reopen GOV để chốt lại paramHash.
4. Dirty form: Hủy hỏi confirm nếu đã sửa.

## 9. API / dữ liệu

| Method  | Resource                                                           |
|---------|--------------------------------------------------------------------|
| GET/PUT | `/settings/cfo/wacc`                                               |
| GET     | `/settings/cfo/wacc/preview` — body field → computed Re, Rd*, WACC |

## 10. Empty / Error / Stale

| State         | Copy VN                                                      |
|---------------|--------------------------------------------------------------|
| Chưa cấu hình | *"Chưa có WACC — bắt buộc cho NPV."*                         |
| Sau CERT      | *"Đã CERT — đổi WACC sẽ mở lại kiểm soát tham số trên GOV."* |

## 11. UAT tối thiểu

| ID              | Given           | When    | Then                           |
|-----------------|-----------------|---------|--------------------------------|
| UAT-SETCFO01-01 | Nhập đủ field   | Lưu     | WACC = công thức đúng (±0,01%) |
| UAT-SETCFO01-02 | Đổi beta        | Preview | WACC đổi realtime trước Lưu    |
| UAT-SETCFO01-03 | Beta = −1       | Lưu     | Lỗi validation                 |
| UAT-SETCFO01-04 | Sau CERT đổi Rf | Lưu     | Banner GOV paramHash           |

## 12. Cần bổ sung? (review)

| # | Thiếu                | Mức | Đề xuất |
|---|----------------------|:---:|---------|
| 1 | SET-MKT feed Rf live | P1  | G6 gap  |

**Đã đóng:** Form layout 3 card + Lưu/Hủy + validation + preview API.

## §13 I18N Keys

| Key | Label |
|---|---|
|CFN101_1|Tham số Chi phí vốn bình quân & CAPM|
| CFN101_2 | Rf (%) |
| CFN101_3 | Rm−Rf (%) |
| CFN101_4 | Beta |
| CFN101_5 | Nợ/(nợ+VCSH) (%) |
| CFN101_6 | Chi phí vay TT (%) |
| CFN101_7 | Thuế TNDN (%) |
| CFN101_8 | Re (%) |
| CFN101_9 | Rd sau thuế (%) |
|CFN101_10|Chi phí vốn bình quân (%)|
| CFN101_11 | Lấy Rf từ thị trường |
| CFN101_12 | Lưu |
| CFN101_13 | Hủy |
| CFN101_14 | Re = Rf + β×(Rm−Rf) |
|CFN101_15|Chi phí vốn bình quân = E/V×Re + D/V×Rd×(1−T)|
| CFN101_16 | Trái CP VN 10Y |
| CFN101_17 | VN-Index equity premium |
| CFN101_18 | ≥ 0 |
| CFN101_19 | D/V; E/V = 1 − D/V |
| CFN101_20 | Rd trước thuế |
| CFN101_21 | SET-SYS-02 readonly |
| CFN101_22 | Auto: Rf + β×(Rm−Rf) |
| CFN101_23 | Auto: Rd×(1−T) |
| CFN101_24 | Auto readonly |

---

## 14. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- SYS-02: [SET-SYS-02](../SET-SYS-02/)
