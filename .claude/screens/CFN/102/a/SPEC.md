# CFN-102 — Cam kết Tín dụng (Covenant)

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Setting                                                          |
| **Phân hệ**       | CFO                                                              |
| **Parent**        | [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md) |
| **Menu**          | Phân tích CFO → Cài đặt → Covenant                               |
| **Persona chính** | KTT, CFO, QTV                                                    |
| **Priority MVP**  | P1                                                               |
| **Độ chín**       | C                                                                |

---

## 1. Mục đích (1–2 câu)

Nhập ngưỡng covenant hợp đồng vay (ICR, Nợ/EBITDA, Current ratio) — feed cảnh báo HOME và headroom analytics.

## 2. User story

> Là **KTT**, tôi muốn **ghi cam kết tín dụng từ hợp đồng vay**, để **HOME cảnh báo khi gần vi phạm**.

## 3. Điều kiện vào / Deep-link

| Từ                   | Điều kiện | Đến tiếp |
|----------------------|-----------|----------|
| HOME covenant widget | Cấu hình  | CFN-102  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Danh sách covenant theo NH cho vay ─────────────────────────────────────────────┐
│ NH | ICR min | Nợ/EBITDA max | Current min | Ngưỡng CB % | [Sửa][Xóa]            │
├─ Form thêm/sửa ────────────────────────────────────────────────────────────────┤
│ [Lưu] [Hủy] [Thêm covenant]                                                    │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented** (parent field-only).*

## 5. Trường & control

| Mã                      | Nhãn VN             | Kiểu     | BB | Nguồn / Ghi chú |
|-------------------------|---------------------|----------|:--:|-----------------|
| `TenNganHangVay`        | Ngân hàng cho vay   | Dropdown | ✓  |                 |
| `ICRToiThieu`           | ICR tối thiểu       | Số       | ✓  | VD ≥ 2,0        |
| `NoTrenEBITDAToiDa`     | Nợ/EBITDA tối đa    | Số       | ✓  | VD ≤ 3,5        |
| `HeSoThanhToanToiThieu` | Hệ số thanh toán TT | Số       | ✓  | VD ≥ 1,2        |
| `NguongCanhBao`         | Ngưỡng cảnh báo     | %        |    | 90% → vàng HOME |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. API / DTO

| Method  | Resource                                 | DTO                                        |
|---------|------------------------------------------|-------------------------------------------|
| GET     | `/settings/cfo/covenants`                | `CovenantQuery` → `CovenantListDTO`        |
| PUT     | `/settings/cfo/covenants`                | `UpdateCovenantCommand` → `CovenantDTO`     |
| POST    | `/settings/cfo/covenants`                | `CreateCovenantCommand` → `CovenantDTO`     |
| DELETE  | `/settings/cfo/covenants/:id`            | `DeleteCovenantCommand`                     |
| GET     | `/analytics/covenant/headroom?periodId=`  | `HeadroomQuery` → `HeadroomResultDTO`      |

### 7.1 Request DTO

```typescript
interface CovenantQuery {
    organizationId?: string;
}

interface HeadroomQuery {
    periodId: string;
    organizationId?: string;
}

interface CreateCovenantCommand {
    tenNganHangVay: string;
    icrToiThieu: number;
    noTrenEbitdaToiDa: number;
    heSoThanhToanToiThieu: number;
    nguongCanhBao?: number;  // [%] default 90%
}

interface UpdateCovenantCommand {
    covenantId: string;
    tenNganHangVay?: string;
    icrToiThieu?: number;
    noTrenEbitdaToiDa?: number;
    heSoThanhToanToiThieu?: number;
    nguongCanhBao?: number;
    active?: boolean;
}

interface DeleteCovenantCommand {
    covenantId: string;
}
```

### 7.2 Result DTO

```typescript
interface CovenantDTO {
    covenantId: string;
    tenNganHangVay: string;
    icrToiThieu: number;
    noTrenEbitdaToiDa: number;
    heSoThanhToanToiThieu: number;
    nguongCanhBao: number;
    active: boolean;
    createdAt: string;
    updatedAt: string;
}

interface CovenantListDTO {
    covenants: CovenantDTO[];
}

interface CovenantHeadroomDTO {
    covenantId: string;
    tenNganHangVay: string;
    metricName: string;
    actual: number | null;
    threshold: number;
    headroomPct: number | null;
    status: 'OK' | 'WARNING' | 'BREACH';
}

interface HeadroomResultDTO {
    periodId: string;
    covenants: CovenantHeadroomDTO[];
}
```

### 7.3 Enums

| Enum             | Values                                   |
|------------------|------------------------------------------|
| `CovenantStatus` | `OK` (Tốt), `WARNING` (Cảnh báo), `BREACH` (Vi phạm) |

## 8. Hành động

| Nút               | Kết quả        | Quyền         |
|-------------------|----------------|---------------|
| **Lưu**           | Persist        | KTT, CFO, QTV |
| **Hủy**           | Discard        |               |
| **Thêm covenant** | Row mới        | KTT, QTV      |
| **Xóa**           | Modal xác nhận | QTV           |

## 8. Quy tắc & validation

1. Mỗi NH cho vay tối đa 1 bộ covenant active (hoặc multi-HĐ — P1).
2. NguongCanhBao mặc định 90%.
3. HOME đếm số covenant trong vùng cảnh báo.

## 9. API / dữ liệu

| Method  | Resource                                 |
|---------|------------------------------------------|
| GET/PUT | `/settings/cfo/covenants`                |
| GET     | `/analytics/covenant/headroom?periodId=` |

## 10. Empty / Error / Stale

| State         | Copy VN                                         |
|---------------|-------------------------------------------------|
| Chưa cấu hình | HOME ẩn hoặc *"Chưa cấu hình cam kết tín dụng"* |

## 11. UAT tối thiểu

| ID              | Given                  | When   | Then              |
|-----------------|------------------------|--------|-------------------|
| UAT-SETCFO02-01 | ICR min 2, thực tế 1,9 | HOME   | Covenant cảnh báo |
| UAT-SETCFO02-02 | Lưu covenant           | Reload | Giữ giá trị       |

## 12. Cần bổ sung? (review)

| # | Thiếu             | Mức | Đề xuất     |
|---|-------------------|:---:|-------------|
| 1 | Multi HĐ vay / NH | P1  | Phase 1.1   |
| 2 | **CRUD layout**   | P0  | §4 invented |

## §13 I18N Keys

| Key | Label |
|---|---|
| CFN102_1 | Danh sách covenant theo NH cho vay |
| CFN102_2 | Ngân hàng cho vay |
| CFN102_3 | ICR tối thiểu |
| CFN102_4 | Nợ/EBITDA tối đa |
| CFN102_5 | Hệ số thanh toán TT |
| CFN102_6 | Ngưỡng cảnh báo |
| CFN102_7 | Sửa |
| CFN102_8 | Xóa |
| CFN102_9 | Thêm covenant |
| CFN102_10 | Lưu |
| CFN102_11 | Hủy |
| CFN102_12 | VD ≥ 2,0 |
| CFN102_13 | VD ≤ 3,5 |
| CFN102_14 | VD ≥ 1,2 |
| CFN102_15 | 90% → vàng HOME |

---

## 14. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- HOME: [HOME-00.md](../HOME-00/)
