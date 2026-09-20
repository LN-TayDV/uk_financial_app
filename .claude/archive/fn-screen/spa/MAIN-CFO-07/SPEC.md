# MAIN-CFO-07 — So sánh ngành & Benchmark đối thủ

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Menu** | Phân tích CFO → So sánh ngành |
| **Persona chính** | CFO, GĐ |
| **Priority MVP** | P1 |
| **Độ chín** | B |
| **Nguồn gốc** | Đề xuất từ đánh giá kiến trúc ERP của MAIN-CFO-01 (2026-07-18) — gap "Benchmark ngành" thiếu hoàn toàn trên toàn bộ 47 màn, xem `MAIN-CFO-01/SPEC.md` §12 và artifact đánh giá kiến trúc đính kèm |

---

## 1. Mục đích (1–2 câu)

Đối chiếu percentile các chỉ tiêu CFO cốt lõi (ROE, ROIC, Spread, Z-Score, DSO…) của công ty với phân bố ngành/nhóm đối thủ tự khai — trả lời câu hỏi mà không màn nào khác trong hệ thống trả lời được: "chỉ tiêu này tốt hay xấu so với thị trường, không chỉ so với kỳ trước".

## 2. User story

> Là **CFO**, tôi muốn **biết ROE/ROIC/DSO của công ty đang đứng ở đâu so với ngành**, để **có căn cứ khi giải trình với HĐQT rằng con số tốt lên là do thị trường chung tốt lên hay do công ty thực sự vượt trội**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| MAIN-CFO-01 | Click "So ngành" cạnh KPI ROE/ROIC | CFO-07 pre-filled metric + kỳ |
| MAIN-CFO-02 | Click "So ngành" cạnh Z-Score | CFO-07 pre-filled metric Z″ |
| MAIN-APAR-01 | Click "So ngành" cạnh DSO | CFO-07 pre-filled metric DSO |
| Deep-link | `?metric=ROE&period=2026-Q2` | Prefill bảng, cuộn tới dòng metric |

## 4. Bố cục (wire)

```
┌─ Period-bar: Kỳ · Ngành (VSIC) · Nhóm so sánh (Trung vị ngành / Đối thủ tự chọn) ─┐
│ KPI: Điểm xếp hạng tổng thể | Mạnh nhất | Yếu nhất | Số chỉ tiêu > P50            │
├─ ⚠ Banner tín hiệu (chỉ tiêu percentile thấp nhất, deep-link màn chi tiết) ───────┤
├─ BẢNG percentile (Chỉ tiêu|Công ty|P25|P50|P75|Percentile|Nhận định) | RADAR ─────┤
│                                                          | Trend percentile 8Q ──┤
├─ Panel cấu hình benchmark (VSIC, nguồn dữ liệu, đối thủ tự khai) — nhúng tại chỗ ─┤
└─ [Xuất Excel] [← CFO-01] [→ CFO-02] [→ TS Hub] ──────────────────────────────────┘
```

*Wire §4 — **invented**, không có trong bộ SPEC gốc 42 màn vì màn này là bổ sung mới từ đánh giá kiến trúc, không phải backport từ bộ màn cũ.*

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `Nganh` | Ngành (VSIC) | Text/Enum | ✓ | Mã VSIC cấp 2, ví dụ C10 |
| `NhomSoSanh` | Nhóm so sánh | Enum | ✓ | `INDUSTRY_MEDIAN` \| `PEER_SET` |
| `PeerList[]` | Danh sách đối thủ tự khai | Text[] | | Chỉ dùng khi `NhomSoSanh=PEER_SET` |
| `NguonDuLieu` | Nguồn dữ liệu benchmark | Enum | ✓ | StoxPlus/Vietstock/Tự nhập tay |
| `SoDNMauNganh` | Số DN trong mẫu ngành | Số | | Cảnh báo "mẫu nhỏ" nếu &lt; 10 |
| `MetricId` | Chỉ tiêu | Enum | | ROE #30, ROIC #234, Spread #233, Biên LN ròng, Đòn bẩy, DSO #17, Current ratio #11, Z″ #256 |
| `GiaTriCongTy` | Giá trị công ty | Số | | Đọc từ Semantic Metric Layer — không tính lại |
| `P25` / `P50` / `P75` | Ngưỡng phân vị ngành | Số | | Từ nguồn benchmark |
| `Percentile` | Percentile công ty | 0–100 | | Auto; chiều tính đảo ngược cho DSO/Đòn bẩy |
| `DiemXepHangTongThe` | Điểm xếp hạng tổng thể | 0–100 | | Trung bình percentile các metric có mapping ngành |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | SINGLE kỳ hiện tại (bảng percentile) + RANGE 8Q (trend điểm xếp hạng) |
| Grain · Horizon | Q · 8Q cho trend tổng thể |
| Bảng | 8 chỉ tiêu × Công ty/P25/P50/P75/Percentile/Nhận định |
| Chart | Radar (công ty vs P50, 1 kỳ) + Line percentile tổng thể (8 kỳ) — thoả rule vàng Bảng+Chart+Đa kỳ dù bản chất màn là cross-sectional |
| series_id | `benchmark.percentile_overall`, `benchmark.<metric>.percentile` |
| TC-01…05 | Có |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Xuất Excel** | Bảng percentile | CFO, GĐ |
| **← MAIN-CFO-01** | Về chi tiết ROE | CFO |
| **→ MAIN-CFO-02** | Xem chi tiết Z-Score | CFO |
| **→ Xem xu hướng đầy đủ (TS Hub)** | → HOME-00 `#home00-multiseries` | CFO |
| **+ Thêm đối thủ tự khai** | Mở form nhập tên DN đối thủ vào `PeerList[]` | CFO |

## 8. Quy tắc & validation

1. `Percentile` cho DSO và Đòn bẩy tính theo chiều ngược (giá trị càng thấp → percentile càng cao) — khác chiều với ROE/ROIC/Biên LN ròng/Current ratio/Z″. Bảng phải chú thích rõ, không để CFO hiểu nhầm "percentile thấp = xấu" một cách máy móc cho mọi dòng.
2. `SoDNMauNganh` < 10 → mọi percentile hiển thị kèm badge "Tham khảo — mẫu nhỏ", không dùng làm căn cứ báo cáo chính thức.
3. `DiemXepHangTongThe` chỉ tính trên các metric đã có `P25/P50/P75` từ nguồn benchmark đang chọn — thiếu ngưỡng ngành cho 1 metric thì loại khỏi trung bình, không mặc định 50.
4. Đổi `NguonDuLieu` hoặc `Nganh` → toàn bộ bảng/chart tính lại ngay, không giữ số cũ lẫn số mới.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | `/cfo/benchmark?industry=&metrics=&periodId=` |
| GET | `/cfo/benchmark/trend?metric=overall&from=&to=` |
| POST | `/cfo/benchmark/peers` (thêm/xoá đối thủ tự khai) |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa cấu hình ngành | *"Chưa chọn ngành/nguồn benchmark — [Cấu hình bên dưới]"* |
| Mẫu ngành quá nhỏ | *"Mẫu ngành < 10 DN — percentile chỉ mang tính tham khảo"* |
| Thiếu ngưỡng ngành cho 1 metric | *"Chưa có dữ liệu ngành cho chỉ tiêu này — loại khỏi điểm tổng thể"* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO07-01 | ROE 18,5%, ngành P50 13,8% | Mở màn | Percentile ROE > 50, badge "trên trung vị" |
| UAT-CFO07-02 | DSO cao hơn P50 | Xem bảng | Percentile DSO tính theo chiều ngược, đúng nhận định |
| UAT-CFO07-03 | Đổi ngành VSIC | Reload | Toàn bộ P25/P50/P75/percentile cập nhật |
| UAT-CFO07-04 | Mẫu ngành 6 DN | Mở màn | Badge "Tham khảo — mẫu nhỏ" |
| UAT-CFO07-05 | Click "So ngành" từ CFO-01 (ROE) | Điều hướng | Mở CFO-07, cuộn đúng dòng ROE |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Nguồn dữ liệu ngành thật (hiện là placeholder StoxPlus/Vietstock) | P1 | Cần quyết định mua data ngành hay tự thu thập theo VSIC trước khi code thật |
| 2 | Setting riêng cho benchmark (SET-CFO-04) | P2 | Chỉ tách khi panel cấu hình nhúng tại đây không còn đủ (nhiều bộ benchmark song song, đa người dùng) — xem lý do merge ở đánh giá kiến trúc gốc |
| 3 | Semantic Metric Layer chưa tồn tại | P1 | `GiaTriCongTy` hiện phải tạm đọc lại từ từng màn nguồn (CFO-01/02, APAR-01) — nên có 1 tầng tính chung trước khi code thật, tránh lệch số nếu công thức đổi |

**Đã chốt tận dụng:** Radar + trend percentile 8 kỳ dùng chung pattern chart đã có ở CFO-01 (line multi-series) và MAIN-CFO-04 (waterfall/tree) — không phát minh loại chart mới ngoài radar.

**Sửa 19/07/2026 (Prototype Refactor — CFO first):** bỏ `#30/#234/#233/#17/#11/#256` khỏi cột "Chỉ
tiêu" của bảng percentile — vi phạm rule không hiện `#CT` cạnh cột bảng (`02-khung-thiet-ke-man-hinh-erp.md
§5`), mã giữ nguyên trong SPEC này (§5 field `MetricId`). Thêm dòng "Δ 8Q: P52→P68 (+16 điểm)" dưới
chart trend điểm xếp hạng tổng thể — trước đó chart có xu hướng nhưng không có con số Δ tổng kết theo
đúng rule "hầu hết bảng/chart đa kỳ nên có ít nhất 1 loại Δ" (`00-quy-tac-bang-time-series-da-ky.md
§3.2` mục 4). Còn lại (formula coverage, interactivity, CRUD đối thủ tự khai) đã đúng chuẩn từ khi
dựng màn, không cần sửa thêm.

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- Nguồn đề xuất: [MAIN-CFO-01/SPEC.md](../MAIN-CFO-01/) §12, đánh giá kiến trúc ERP artifact (2026-07-18)
- Rule: [00-quy-tac-bang-time-series-da-ky.md](../../00-quy-tac-bang-time-series-da-ky.md)
- Deep-link vào: [MAIN-CFO-01](../MAIN-CFO-01/), [MAIN-CFO-02](../MAIN-CFO-02/), [MAIN-APAR-01](../MAIN-APAR-01/)
