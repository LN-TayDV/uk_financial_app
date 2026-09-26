# UID-001 — Panel Giải thích chỉ số

|                   |                                                                                    |
|-------------------|------------------------------------------------------------------------------------|
| **Loại**          | Component                                                                          |
| **Phân hệ**       | GOV                                                                                |
| **Parent**        | [08-quan-tri-so-lieu-va-giai-thich.md](../../08-quan-tri-so-lieu-va-giai-thich.md) |
| **Menu**          | Nhúng (drawer phải) — không có menu riêng                                          |
| **Persona chính** | CFO, KTT, GD                                                                       |
| **Priority MVP**  | P0                                                                                 |
| **Độ chín**       | A                                                                                  |

---

## 1. Mục đích (1–2 câu)

Explain-the-number: giải thích công thức, thành phần, nguồn dữ liệu và trạng thái chứng nhận cho mọi KPI quan trọng.

## 2. User story

> Là **CFO**, tôi muốn **bấm ? trên một chỉ số để hiểu cách tính và nguồn số**, để **trình bày board và kiểm tra lineage
trước quyết định**.

## 3. Điều kiện vào / Deep-link

| Từ                       | Điều kiện                | Đến tiếp                 |
|--------------------------|--------------------------|--------------------------|
| Icon **?** trên KPI card | Có `kpiCode`             | Mở drawer                |
| Click số trên chart/bảng | Có context kỳ            | Mở drawer với `periodId` |
| Deep-link                | `?explain=#30&periodId=` | Mở panel tương ứng       |

**Màn bắt buộc gắn:** HOME-00, MAIN-CFO-01/02/03, MAIN-CF-02, MAIN-APAR-01/02.

## 4. Bố cục (wire)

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

## 5. Trường & control

| Mã                | Nhãn VN              | Kiểu     | BB | Nguồn / Ghi chú           |
|-------------------|----------------------|----------|:--:|---------------------------|
| `kpiCode`         | Mã KPI               | Hidden   | ✓  | VD: ROE                   |
| `formulaRef`      | Tham chiếu công thức | Label    | ✓  | `#30`                     |
| `TenChiSo`        | Tên chỉ số           | Label    | ✓  | Tiếng Việt                |
| `value`           | Giá trị              | Số       | ✓  |                           |
| `unit`            | Đơn vị               | Label    |    | %, ₫, ngày                |
| `periodId`        | Kỳ                   | Label    | ✓  |                           |
| `certificationId` | Mã chứng nhận        | Badge    |    | null = Nháp               |
| `inputs[]`        | Thành phần           | List     | ✓  | label, value, sourceRef   |
| `lineageSteps[]`  | Truy vết             | List     |    | Chart → KPI → BCTC → file |
| `asOf`            | Cập nhật lúc         | Datetime |    |                           |
| `paramHash`       | Hash tham số         | Hidden   |    | WACC tại chốt             |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                     |
|-----------------------|-----------------------------|
| AnalysisMode mặc định | Theo context màn gọi        |
| Grain · Horizon       | N/A — 1 kỳ tại thời điểm mở |
| Bảng                  | Thành phần dạng list        |
| Chart                 | N/A                         |
| series_id             | N/A                         |
| TC-01…05              | N/A                         |

## 7. Hành động

| Nút                     | Kết quả                     | Quyền    |
|-------------------------|-----------------------------|----------|
| **Sao chép giải thích** | Clipboard text              | Xem      |
| **Mở FORM #{id}**       | → MAIN-FORM-01 chi tiết     | CFO+     |
| **Mở DATA**             | → DATA-02/01 theo sourceRef | KTT, CFO |
| **Đóng**                | Đóng drawer                 | Tất cả   |

## 8. Quy tắc & validation

1. Luôn hiển thị `formulaRef` và nhãn tiếng Việt.
2. Nếu nháp: badge *Nháp* — không ẩn lineage.
3. Thành phần có link drill → BCTC field hoặc import file.
4. Market params (Rf, β) hiện khi KPI dùng WACC/CAPM.

## 9. API / dữ liệu

| Method | Resource                                      |
|--------|-----------------------------------------------|
| GET    | `/explain?kpiCode=&periodId=&scenario=Actual` |
| GET    | `/explain/lineage?kpiCode=&periodId=`         |

Response: `{ kpiCode, formulaRef, value, unit, certificationId, inputs[], lineageSteps[], asOf, paramHash }`.

## 10. Empty / Error / Stale

| State       | Copy VN                                                 |
|-------------|---------------------------------------------------------|
| Thiếu nguồn | *"Chưa có đủ dữ liệu để giải thích chỉ số này."*        |
| Lỗi tính    | *"Không tính được — xem lỗi import tại Nguồn dữ liệu."* |
| API lỗi     | *"Không tải được giải thích. Thử lại."*                 |

## 11. UAT tối thiểu

| ID             | Given                 | When            | Then                              |
|----------------|-----------------------|-----------------|-----------------------------------|
| UAT-EXPLAIN-01 | ROE CERT Q2           | Bấm ? trên HOME | Panel hiện #30 + 3 nhân tố + CERT |
| UAT-EXPLAIN-02 | DSO nháp              | Explain APAR    | Badge Nháp; vẫn có lineage AR     |
| UAT-EXPLAIN-03 | Click thành phần LNST | Drill           | Mở DATA-02 đúng kỳ/dòng           |
| UAT-EXPLAIN-04 | Sao chép              | Bấm nút         | Clipboard có công thức + số       |

## 12. Cần bổ sung? (review)

| # | Thiếu                                 | Mức | Đề xuất           |
|---|---------------------------------------|:---:|-------------------|
| 1 | Danh sách KPI tối thiểu theo màn — đủ |  —  | Parent §3.4       |
| 2 | i18n copy dài cho board export        | P1  | Template sao chép |

## 13. Liên kết

- Parent: [08-quan-tri-so-lieu-va-giai-thich.md](../../08-quan-tri-so-lieu-va-giai-thich.md)
- FORM: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- DATA
  lineage: [../ba-prototype/product/16-data-lineage-and-uat.md](../../ba-prototype/product/16-data-lineage-and-uat.md)
