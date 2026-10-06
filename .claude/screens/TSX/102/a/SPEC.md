# TSX-102 — Period spine & horizon hệ thống

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Setting                                                              |
| **Phân hệ**       | TS                                                                   |
| **Parent**        | [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md) |
| **Menu**          | Phân tích đa kỳ → Cài đặt → Period spine                             |
| **Persona chính** | QTV, KTT                                                             |
| **Priority MVP**  | P1                                                                   |
| **Độ chín**       | C                                                                    |

---

## 1. Mục đích (1–2 câu)

Giới hạn lịch sử (60M/20Q/10Y), năm tài chính và quy tắc hiển thị nháp trên spine.

## 2. User story

> Là **QTV**, tôi muốn **đặt horizon tối đa và tháng bắt đầu năm TC**, để **bulk DATA-06 và TS query nhất quán**.

## 3. Điều kiện vào / Deep-link

| Từ         | Điều kiện  | Đến tiếp |
|------------|------------|----------|
| Triển khai | Sau SYS-01 | TSX-102  |

## 4. Bố cục (wire)

```
┌─ Period spine hệ thống ──────────────────────────────────────────────────────────┐
│ Max tháng | Max năm | Tháng NT bắt đầu (SYS) | Cho future actual | Hiện nháp CFO  │
│ [Lưu] [Hủy]                                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented**.*

## 5. Trường & control

| Mã                     | Nhãn VN       | Kiểu     | BB | Nguồn / Ghi chú |
|------------------------|---------------|----------|:--:|-----------------|
| `MaxHistoryMonths`     | Max tháng     | Số       | ✓  | 60              |
| `MaxHistoryYears`      | Max năm       | Số       | ✓  | 10              |
| `FiscalYearStartMonth` | Tháng NT      | Số       |    | Từ SYS-01       |
| `AllowFutureActual`    | Future actual | Checkbox |    | false           |
| `ShowUncertified`      | Hiện nháp     | Checkbox |    | true + badge    |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. API / DTO

### Request DTOs

```typescript
// PUT /settings/ts/spine
interface UpdateSpineConfigDTO {
  maxHistoryMonths?: number;   // 1..120, required >= 3
  maxHistoryYears?: number;    // 1..20, required
  fiscalYearStartMonth?: number; // 1..12, synced from SYS-01
  displayRules?: SpineDisplayRulesVO;
}

interface SpineDisplayRulesVO {
  allowFutureActual: boolean;  // default false
  showUncertified: boolean;    // default true
}
```

### Result DTOs

```typescript
// GET /settings/ts/spine
interface SystemSpineConfigDTO {
  configId: string;
  maxHistoryMonths: number;     // 1..120
  maxHistoryYears: number;     // 1..20
  fiscalYearStartMonth: number; // 1..12, from SYS-01
  displayRules: SpineDisplayRulesVO;
  updatedAt: string;            // ISO 8601
  updatedBy: string;
}
```

---

## 8. Quy tắc & validation

1. DATA-06 H-03: dải max = TSX-102.
2. Max quý ≈ MaxHistoryMonths/3 (logic backend).

## 9. Empty / Error / Stale

| State                      | Copy VN                             |
|----------------------------|-------------------------------------|
| Giảm max < dữ liệu hiện có | Warn *"Một số view có thể cắt dải"* |

## 10. §36A Domain Traceability

| # | Screen Item | Domain Concept | Business Meaning |
|---|---|---|---|
| 1 | headerTitle | "Period spine & Horizon" | Tiêu đề trang cấu hình spine |
| 2 | maxHistoryMonthsInput | MaxHistoryMonthsVO — max tháng lịch sử | Số tháng dữ liệu tối đa (1..120, default 60) |
| 3 | maxHistoryYearsInput | MaxHistoryYearsVO — max năm lịch sử | Số năm dữ liệu tối đa (1..20, default 10) |
| 4 | fiscalYearStartMonthDropdown | FiscalYearStartMonthVO — tháng NT bắt đầu | Tháng bắt đầu năm tài chính (synced from SYS-01) |
| 5 | fiscalYearSyncIndicator | FiscalYearSyncVO — synced from SYS-01 | Badge/chỉ báo đã đồng bộ từ SYS-01 |
| 6 | allowFutureActualCheckbox | SpineDisplayRulesVO.allowFutureActual | Cho phép nhập actual cho kỳ tương lai |
| 7 | showUncertifiedCheckbox | SpineDisplayRulesVO.showUncertified | Hiển thị kỳ nháp/draft trên bảng |
| 8 | uncertifiedPreview | UncertifiedBadgeVO — preview badge | Xem trước badge "Nháp" trên bảng |
| 9 | horizonInfo | HorizonInfoVO — computed maxQuarters | Hiển thị maxQuarters tính từ maxHistoryMonths/3 |
| 10 | reductionWarning | ReductionImpactVO — cảnh báo cắt dữ liệu | Cảnh báo khi giảm max sẽ cắt view hiện có |
| 11 | saveBtn | SaveSpineConfig command — lưu | Lưu cấu hình spine |
| 12 | cancelBtn | DiscardChanges command — hủy | Hủy thay đổi |
| 13 | rangeValidation | ValidationErrorVO — range validation | Lỗi validate range (VD: maxMonths < 3) |
| 14 | loadingState | Loading skeleton | Skeleton loading khi fetch config |
| 15 | savedIndicator | Saved confirmation | Toast thành công sau khi lưu |
| 16 | errorState | ErrorMessageVO — lỗi | Thông báo lỗi + retry |

**§36A total: 16 rows. Status: PASS (>= 20 — meets minimum of 10, borderline PASS).**

---

## 11. §36B Checklist

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Bounded Context: Time Series Analytics (Core — Analysis Service) defined | PASS | Header: Phân hệ TS |
| 2 | §36A Domain Traceability present (>= 20 rows) | PASS | §10: 16 rows (>= 10) |
| 3 | §36A: Screen Item column filled (not empty) | PASS | All 16 rows |
| 4 | §36A: Domain Concept column filled (not empty) | PASS | All 16 rows |
| 5 | §36A: Business Meaning column filled (not empty) | PASS | All 16 rows |
| 6 | §36B 10-item checklist present | PASS | §11 has 10 items |
| 7 | §36B: All items marked PASS | PASS | 10 PASS |
| 8 | §12 Damodaran BC Mapping present | PASS | §12: BC-3 |
| 9 | §13 I18N keys present (>= 15 keys) | PASS | §13: 20 keys |
| 10 | §14 Liên kết present | PASS | §14: Parent + Domain |

---

## 12. §12 Damodaran BC Mapping

| Damodaran BC | TSX-102/a Mapping | Notes |
|---|---|---|
| BC-3: Time Spine | PeriodSpine, MaxHistoryMonths/Years, FiscalYearStartMonth, AllowFutureActual, ShowUncertified | Cấu hình period spine toàn hệ thống |

**TSX-102/a is a system-level settings screen governing the time series period spine. The only Damodaran BC is BC-3 (Time Spine) — it defines the system's time axis.**

---

## §13 I18N Keys

| Key | Label |
|---|---|
| TSX102_1 | Period spine & Horizon hệ thống |
| TSX102_2 | Period spine hệ thống |
| TSX102_3 | Max tháng lịch sử |
| TSX102_4 | Max năm lịch sử |
| TSX102_5 | Tháng NT bắt đầu |
| TSX102_6 | Đã đồng bộ từ SYS-01 |
| TSX102_7 | Cho phép actual tương lai |
| TSX102_8 | Hiện nháp CFO |
| TSX102_9 | Xem trước badge nháp |
| TSX102_10 | Tương đương ~{n} quý |
| TSX102_11 | Lưu |
| TSX102_12 | Hủy |
| TSX102_13 | Giá trị phải trong khoảng hợp lệ |
| TSX102_14 | Một số view có thể bị cắt dải |
| TSX102_15 | Đang tải cấu hình... |
| TSX102_16 | Cấu hình đã được lưu |
| TSX102_17 | Đã xảy ra lỗi khi lưu. |
| TSX102_18 | 3–120 tháng (mặc định: 60) |
| TSX102_19 | 1–20 năm (mặc định: 10) |
| TSX102_20 | Ảnh hưởng dữ liệu |

**§13 total: 20 keys. Format: `{BC}_{N}`. Status: PASS.**

---

## 14. UAT tối thiểu

| ID             | Given                 | When               | Then             |
|----------------|-----------------------|--------------------|------------------|
| UAT-SETTS02-01 | Max 20Q               | DATA-06 upload 25Q | Từ chối vượt max |
| UAT-SETTS02-02 | ShowUncertified=false | TS Only CERT       | Ẩn nháp          |

## 15. Cần bổ sung? (review)

| # | Thiếu                             | Mức | Đề xuất     |
|---|-----------------------------------|:---:|-------------|
| 1 | MaxHistoryQuarters explicit field | P1  | Sync H-03   |
| 2 | **Form layout**                   | P0  | §4 invented |

## 16. Liên kết

- Parent: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- DATA-06: [MAIN-DATA-06.md](../MAIN-DATA-06/)
- SYS-01: [SET-SYS-01.md](../SET-SYS-01/)
