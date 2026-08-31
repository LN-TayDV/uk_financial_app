# MAIN-CFO-08 — Hoạch định tăng trưởng & Dự phóng

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Menu** | Phân tích CFO → Hoạch định tăng trưởng |
| **Persona chính** | CFO |
| **Priority MVP** | P1 |
| **Độ chín** | B |
| **Nguồn gốc** | Screen Ecosystem Design cho Module CFO (2026-07-18) — đóng gap "fst001 Hoạch định tăng trưởng (Pro forma/EFN/g*) không có màn tương đương" mà `legacy-fn-financial-analysis/04-nhom-chien-luoc.md` và `MASTER.md` §5.3 đều xác nhận |

---

## 1. Mục đích (1–2 câu)

Tính nhu cầu vốn bổ sung (EFN) khi tăng trưởng doanh thu dự kiến vượt tăng trưởng bền vững (SGR, đã cảnh báo ở MAIN-CFO-01), và chiếu tiếp bảng Dupont sang kỳ tới — cầu nối định lượng giữa cảnh báo SGR (CFO-01) và kiểm tra hạn mức tín dụng (CFO-05).

## 2. User story

> Là **CFO**, khi MAIN-CFO-01 cảnh báo tăng trưởng vượt SGR, tôi muốn **biết chính xác cần huy động thêm bao nhiêu vốn** và **ROE sẽ ra sao ở kỳ tới**, để quyết định có cần vay thêm hay điều chỉnh chính sách cổ tức.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| MAIN-CFO-01 | Banner "Cần huy động vốn ngoài" (RevGrowth > SGR #146) | CFO-08 Tab1 (EFN) |
| Deep-link | `?growthRate=&period=` | Prefill tham số Pro forma |
| CFO-08 → | "Kiểm tra hạn mức tín dụng khả dụng" | MAIN-CFO-05 |
| CFO-08 → | "Dự phóng ROE/Dupont" | Tab2, tái dùng cấu trúc bảng CFO-01 |

## 4. Bố cục (wire)

```
┌─ Tab: [EFN & Pro forma] [Dự phóng ROE/Dupont] ────────────────────────────────────┐
│ Tab1: KPI EFN | Doanh thu dự kiến | Tỷ lệ giữ lại ─────────────────────────────────┤
│       Bảng tham số Pro forma | Bảng độ nhạy EFN theo tăng trưởng ──────────────────┤
│       ⚠ Banner cần huy động vốn ngoài → CFO-05 ────────────────────────────────────┤
│ Tab2: KPI ROE dự kiến | Bảng Dupont 8 kỳ + cột Dự kiến | Chart ROE + điểm dự kiến ─┤
└─ [Xuất Excel] [? Explain] [↔ CFO-01] ─────────────────────────────────────────────┘
```

*Wire §4 — **invented**, màn mới hoàn toàn, không backport từ bộ 42 màn gốc.*

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `DoanhThuNamGoc` (S0) | Doanh thu năm gốc | Tiền | | BCTC 4 quý gần nhất (annualized) |
| `TangTruongDuKien` (Δ%) | Tăng trưởng doanh thu dự kiến | % | ✓ | Mặc định = tăng trưởng DT thực tế YoY từ CFO-01 |
| `TySoTaiSanTrenDT` (A/S) | Tài sản / Doanh thu | % | | BCTC — tài sản biến động theo DT |
| `TySoNoTuPhatSinh` (L/S) | Nợ ngắn hạn tự phát sinh / Doanh thu | % | | Phải trả người bán + phải trả khác |
| `BienLoiNhuanRong` (PM) | Biên lợi nhuận ròng | % | | = Biên LN ròng, CFO-01 |
| `TyLeChiTraCoTuc` (d) | Tỷ lệ chi trả cổ tức | % | | Từ chính sách cổ tức — xem MAIN-CFO-09 |
| `BienDieuChinh` | Biến điều chỉnh (The Plug) | Enum | ✓ | Vay ngắn hạn bổ sung / Giảm tiền mặt |
| `EFN` | Nhu cầu vốn bổ sung | Tiền | | Auto = (A/S)·ΔS − (L/S)·ΔS − PM·S1·(1−d) |
| `SGR` | Tăng trưởng bền vững (tham chiếu) | % | | `#146` từ MAIN-CFO-01, không tính lại |
| `ROEDuKien` | ROE dự kiến kỳ tới | % | | Auto — chiếu Dupont tiếp theo Pro forma |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode | SINGLE (kịch bản Pro forma) cho Tab1; bảng 8 kỳ thực tế + 1 cột dự kiến cho Tab2 |
| Bảng | Tab1: độ nhạy EFN theo dải tăng trưởng (5%→15%); Tab2: Dupont 8 kỳ + cột Dự kiến |
| Chart | Tab2: line ROE thực tế + điểm dự kiến nét đứt |
| TC-01…05 | Có (Tab2, tái dùng chuỗi `cfo.roe` từ CFO-01) |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Xuất Excel** | Bảng Pro forma / Dupont dự kiến | CFO |
| **? Explain EFN / ROE dự kiến** | UI-EXPLAIN | Tất cả Xem |
| **← MAIN-CFO-01** | Về SGR gốc | CFO |
| **→ Kiểm tra hạn mức tín dụng** | MAIN-CFO-05 | CFO |

## 8. Quy tắc & validation

1. `EFN` dùng đúng công thức Ross Ch.4: EFN = (A/S)·ΔS − (L/S)·ΔS − PM·S1·(1−d) — không rút gọn.
2. Ở `TangTruongDuKien` = `SGR` (#146), `EFN` phải xấp xỉ 0 (sai số làm tròn chấp nhận được, không phải sai công thức) — đúng định nghĩa "tăng trưởng bền vững".
3. `TyLeChiTraCoTuc` (d) phải khớp với giá trị đã dùng để tính `SGR` ở CFO-01 (`SGR = ROE·b/(1−ROE·b)`, `b=1−d`) — không để 2 màn dùng 2 giả định payout khác nhau cho cùng kỳ.
4. `EFN` dương → banner "Cần huy động vốn ngoài" + deep-link CFO-05. `EFN` âm → banner trung tính "Thừa vốn — không cần huy động thêm", không hiển thị cảnh báo.
5. Tab2 chỉ chiếu **1 kỳ tới**, không phải dự báo nhiều kỳ (đó là phạm vi MAIN-CF-02 cho dòng tiền) — cột "Dự kiến" không tính vào dải RANGE 8Q chính thức của CFO-01.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | `/cfo/growth-plan/efn?periodId=&growthRate=` |
| GET | `/cfo/growth-plan/dupont-forecast?periodId=` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Thiếu A/S hoặc L/S | *"Chưa đủ dữ liệu BCTC để tính EFN — [Nguồn dữ liệu]"* |
| d không khớp CFO-01 | *"Tỷ lệ chi trả cổ tức khác giả định SGR ở CFO-01 — kiểm tra lại trước khi dùng EFN"* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO08-01 | Tăng trưởng 8,2% > SGR 7,4% | Mở Tab1 | EFN dương, banner hiện, deep-link CFO-05 đúng |
| UAT-CFO08-02 | Tăng trưởng = SGR | Mở Tab1 | EFN ≈ 0, không banner cảnh báo |
| UAT-CFO08-03 | Mở Tab2 | Xem bảng | Cột "Dự kiến" xuất hiện sau 26Q2, không trộn vào TC baseline |
| UAT-CFO08-04 | Đổi `TangTruongDuKien` | Nhập lại | EFN + ROE dự kiến tính lại theo đúng công thức §8 |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Semantic Metric Layer chưa tồn tại | P1 | `PM`/`SGR`/`ROE` hiện đọc lại thủ công từ CFO-01 — nên có 1 tầng tính chung (đã nêu ở audit kiến trúc CFO-01) |
| 2 | Rolling multi-year Pro forma (không chỉ 1 kỳ) | P2 | Chỉ mở nếu user cần dự báo dài hạn hơn — hiện tại tránh lấn sang phạm vi MAIN-CF-02 |

**Rà soát 19/07/2026 (Prototype Refactor — CFO first):** đối chiếu công thức EFN (Ch.4 Ross) ở cả 5
dòng độ nhạy (5%/7,4%/8,2%/10%/15%) — khớp toán chính xác; Dupont dự phóng (~19,5% = 8,4%×1,47×1,58)
khớp; không có `#CT` leak; tabs đã có JS thật. **Không cần sửa** — màn này đã đạt chuẩn từ khi dựng.

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- Nguồn đề xuất: `legacy-fn-financial-analysis/04-nhom-chien-luoc.md` (fst001), Screen Ecosystem Design CFO (2026-07-18)
- Deep-link: [MAIN-CFO-01](../MAIN-CFO-01/), [MAIN-CFO-05](../MAIN-CFO-05/), [MAIN-CFO-09](../MAIN-CFO-09/)
