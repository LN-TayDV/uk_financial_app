# MAIN-CF-02 — Dự báo Dòng tiền

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | CF |
| **Parent** | [CF/README.md](../../CF/README.md) |
| **Menu** | Dòng tiền → Dự báo |
| **Persona chính** | CFO, KTT |
| **Priority MVP** | P0 |
| **Độ chín** | A |

---

## 1. Mục đích (1–2 câu)

Dự phóng tiền vào/ra 13 tuần + Actual 12 tháng; **khóa phiên bản** để HOME nhận đúng một cảnh báo thiếu hụt (E2).

## 2. User story

> Là **CFO**, tôi muốn **chạy dự báo, khóa phiên bản và thấy alert trên HOME**, để **board và hub dùng cùng forecast đã khóa**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| HOME CTA / alert E2 | Thiếu hụt đã khóa | CF-02 `?scenarioVersionId=` |
| HOME | Xem dự báo tiền | CF-02 |
| APAR-02 | Đưa vào giả định | CF-02 feed AP |
| Deep-link | `?scenarioId=` | Load scenario |

## 4. Bố cục (wire)

```
┌─ [Kỳ ▼] [Kịch bản ▼] [Chạy] [Lưu] [Khóa → đẩy HOME] [Xuất] ──────────────────────┐
│ ⚠ Cảnh báo: Chạm ngưỡng 25/08/2026 — thiếu 2,3 tỷ ₫                               │
│ 📡 Feed APAR: thu AR schedule · chi AP 7N  [badge]     HOME: ● đang phát / ○ nháp   │
├─ Chart closing + ngưỡng ─────────────────────────────────────────────────────────────┤
├─ Tóm tắt ──┬─ Bảng 13W ──┬─ Actual 12M ──────────────────────────────────────────────┤
└────────────┴─────────────┴───────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `KyDuBao` | Kỳ dự báo | Dropdown | ✓ | 30/90/180 ngày |
| `KichBan` | Kịch bản | Dropdown | ✓ | SET-CF-02 |
| `SoDuDauKy` | Số dư đầu kỳ | Tiền | | CF-01 |
| `TongThuDuKien` / `TongChiDuKien` | Tổng thu/chi DK | Tiền | | readonly |
| `SoDuCuoiKyDuKien` | Số dư cuối DK | Tiền | | |
| `NgayChamNguong` | Ngày chạm ngưỡng | Date | | null nếu OK |
| `TienThieuHutToiDa` | Thiếu hụt lớn nhất | Tiền | | |
| `NguongAnToan` | Ngưỡng an toàn | Tiền | | SET-CF-02 |
| `ScenarioRunId` | Mã lần chạy | Hidden | | GOV §4 |
| `Version` / `LockStatus` | Phiên bản / Khóa | Badge | | 08 §4 |
| `PublishToHome` | Đẩy alert HOME | Flag | | true khi Đã khóa + có breach |
| `FeedFromApAr` | Dùng lịch AR/AP | Badge | | E2 badge trên HOME |
| `HomeAlertPayload` | Payload E2 | Object | | Xem §8.2 |
| `CfarNinetyFive` | CFaR 95% (Cash Flow at Risk) | Tiền | | `#178` — μ−z×σ dòng tiền tuần (biến động lịch sử 12 tháng), mức thiếu hụt xấu nhất ở độ tin cậy 95%, độc lập với kịch bản Cơ sở/Thận trọng đang chọn — đã có trên `index.html` nhưng thiếu ở SPEC bản trước, bổ sung 19/07/2026 (Prototype Refactor pass 2) |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | Fwd 13W + Actual 12M cạnh (không trộn) |
| Grain · Horizon | W · 13W + 12M actual |
| Bảng | 13 tuần + bảng Actual 12 tháng |
| Chart | Line closing balance + ngưỡng đỏ |
| series_id | `cf.forecast.closing`, `cf.actual.12m` |
| TC-01…05 | N/A forecast |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Chạy dự báo** | Tính lại | CFO, KTT |
| **Lưu phiên bản** | Snapshot immutable | CFO, KTT |
| **Khóa phiên bản** | Lock + `PublishToHome` nếu breach | CFO, KTT |
| **Mở khóa** | Ngắt alert HOME ngay | CFO, KTT |
| **So sánh 2 phiên bản** | Overlay line | CFO |
| **Xuất báo cáo** | PDF/Excel | CFO |
| **Cài đặt kịch bản** | SET-CF-02 | KTT |
| **? Explain** | UI-EXPLAIN closing | CFO |
| Link **Xem trên HOME** | Preview alert E2 | CFO |

## 8. Quy tắc & validation

1. Thu từ AR schedule; Chi từ AP + DATA-05 → `FeedFromApAr=true`.
2. Thận trọng = hệ số SET-CF-02.
3. **E2:** HOME alert **chỉ** khi `LockStatus=Đã khóa` **và** `NgayChamNguong` ≠ null.
4. Khóa scenario khác cùng kỳ → thay alert (1 alert / org / period).
5. Không trộn Actual 12M vào scenario Fwd.

### 8.2 `HomeAlertPayload` (contract E2)

```json
{
  "periodId": "2026-Q2",
  "scenarioVersionId": "cf-v3-locked",
  "scenarioName": "Cơ sở",
  "version": 3,
  "lockStatus": "LOCKED",
  "firstBreachDate": "2026-08-25",
  "maxShortfall": 2300000000,
  "safetyThreshold": 50000000000,
  "feedFromApAr": true,
  "href": "/screens/MAIN-CF-02?scenarioVersionId=cf-v3-locked"
}
```

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| POST | `/cf/forecast/run` |
| POST | `/cf/forecast/versions` |
| POST | `/cf/forecast/versions/{id}/lock` |
| POST | `/cf/forecast/versions/{id}/unlock` |
| GET | `/cf/forecast/home-alert?periodId=` |
| GET | `/cf/forecast/compare?a=&b=` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa SET-CF-02 | *"Chưa có kịch bản — [Cài đặt]"* |
| Thiếu AR/AP | *"Thiếu công nợ mở — dự báo thu/chi không đầy đủ."* |
| Dưới ngưỡng | Banner ⚠ + ngày thiếu hụt |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CF02-01 | AR/AP+CF-01 đủ | Chạy dự báo | Bảng 13W + chart |
| UAT-CF02-02 | Khóa scenario có breach | HOME | Alert #1 + CTA thiếu hụt |
| UAT-CF02-03 | 2 version | So sánh | Overlay 2 line |
| UAT-CF02-04 | ? closing tuần 8 | Explain | Lineage AR/AP |
| UAT-CF02-05 | Breach nhưng **chưa** khóa | HOME | Không alert CF |
| UAT-CF02-06 | Mở khóa sau khi đã phát | HOME | Alert biến mất ngay |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Layout Actual 12M cạnh 13W chi tiết | P1 | Wire refine |
| 2 | **Bug số học nghiêm trọng, đã sửa 19/07/2026** | ✅ Done | `index.html` cột "Số dư cuối" từ W34→W40 thiếu chữ số hàng trăm tỷ (44,93 tỷ thay vì 144,93 tỷ, lặp lại 7 dòng liên tiếp) — verify bằng Σ(Thu−Chi) cộng dồn từ W28 khớp chính xác 6/6 dòng đầu (W28–W33) nhưng lệch đúng 100 tỷ từ W34 trở đi. Đã sửa lại cột Số dư cuối, Tổng thu DK (88,6→94,1 tỷ, cũng sai theo cùng nguyên nhân), Số dư cuối DK (58,63→158,63 tỷ). **Hệ quả:** với đúng số liệu, kịch bản Cơ sở **không hề chạm ngưỡng an toàn 50 tỷ** (đáy thật là 144,93 tỷ) — toàn bộ banner cảnh báo + card "E2 · HOME alert đang phát" trước đó dựa trên số sai. Đã sửa copy cho khớp số đúng (không còn breach), đổi CTA sang gợi ý xem kịch bản Thận trọng thay vì khẳng định alert đang phát. **Cần BA quyết định:** nếu vẫn muốn demo cơ chế E2 (khóa phiên bản → alert HOME) với 1 breach thật trên kịch bản Cơ sở, cần thiết kế lại giả định Thu/Chi 13 tuần có chủ đích (không phải chỉnh 1 ô số), không tự bịa ở đây. |
| 3 | **Terminology, đã sửa 19/07/2026 (Prototype Refactor pass 2)** | ✅ Done | KPI "CFaR 95% (#178)" hiện `#CT` trần trụi cạnh nhãn KPI — vi phạm rule `02-khung-thiet-ke-man-hinh-erp.md §5` (đã fix cùng pattern ở CFO-04/06/07). Bỏ `(#178)` khỏi `index.html`; đã bổ sung field `CfarNinetyFive` (`#178`) vào §5 bảng trường vì trước đó có trên HTML nhưng chưa có trong SPEC |

**Formula Coverage summary (khung 02 §5c, `formulas-map.md §12`):** Module `CASH_FLOW_MANAGEMENT` (21 #CT) + `RISK_RETURN` (VaR-family, #178 CFaR). Áp dụng & đã hiển thị: Thu/Chi dự kiến theo tuần, ngưỡng an toàn (Setting), CFaR 95% (#178, thống kê phương sai dòng tiền 12 tháng). Áp dụng & đề xuất thêm: không phát hiện thêm — Miller-Orr/Baumol (#180–182/#105) đã ở đúng vị trí SET-CF-02 (là Setting, input cho ngưỡng, không lặp lại ở đây). Không áp dụng (có lý do): Burn rate/Runway thuần (#173–174) — dòng tiền dự kiến 13 tuần đang dương liên tục ở cả 4 kịch bản (kể cả Stress AP còn cách ngưỡng >48 lần), runway/burn chỉ có ý nghĩa khi dòng tiền âm kéo dài — `đã tận dụng ở màn khác` theo hướng ngược (CF-01 tab account nào âm sẽ là nơi hợp lý hơn nếu phát sinh thật).

**Time-series evaluation record (khung 02 §6b):** MoM/QoQ/YoY (kỹ thuật #4) — áp dụng qua cột "Δ tuần" mỗi bảng 13W. Rolling (#3) — áp dụng qua CFaR 12 tháng (already rolling window trong Actual 12M). CAGR (#5) — không áp dụng, dải Fwd chỉ 13 tuần <1 năm, không đủ ý nghĩa CAGR. Budget vs Actual/Target vs Actual (#9) — áp dụng: ngưỡng an toàn SET-CF-02 là target, đã hiển thị dạng banner + KPI "Chưa chạm"/khoảng cách. Forecast (#8) — đã duyệt (đây chính là màn forecast), Scenario field tách rõ Actual/Fwd theo TC contract. Anomaly Detection (#16) — không áp dụng, chưa có ngưỡng bất thường được BA duyệt riêng ngoài ngưỡng an toàn đã có.

**Đã đóng E2:** Khóa → `home-alert` · Feed APAR badge · unlock cắt HOME.

## 13. Liên kết

- Parent: [CF/README.md](../../CF/README.md)
- GOV scenario: [GOV/README.md](../../GOV/README.md) §4
