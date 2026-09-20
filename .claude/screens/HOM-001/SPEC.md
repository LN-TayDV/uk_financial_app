# HOM-001 — Trung tâm Ra quyết định Tài chính

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | HOME |
| **Parent** | [00-home.md](../../00-home.md) |
| **Menu** | Mặc định sau đăng nhập |
| **Persona chính** | CFO, GD, KTT (xem) |
| **Priority MVP** | P0 |
| **Độ chín** | A |

---

## 1. Mục đích (1–2 câu)

Hub insight sau đăng nhập — **một CTA quyết định chính**, KPI có ngưỡng màu, cảnh báo (gồm thiếu hụt CF đã khóa); **không** phải inbox việc kế toán.

## 2. User story

> Là **CFO**, tôi muốn **thấy ngay việc cần làm hôm nay + sức khỏe kỳ + cảnh báo dòng tiền đã khóa**, để **ưu tiên hành động mà không mở từng phân hệ**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| Đăng nhập | Có quyền Xem HOME | HOM-001 |
| Bất kỳ màn | Logo / Trang chủ | HOM-001 |
| **CTA chính** | Theo `PrimaryDecision.href` | CF-02 / CFO-02 / DATA… |
| Click KPI Tiền mặt | — | MAIN-CF-01 |
| Click PT quá hạn | — | MAIN-APAR-01 |
| Click AP 7 ngày | — | MAIN-APAR-02 |
| Click Current | — | MAIN-CFO-01 |
| Click CCC | Thiếu DIO | MAIN-DATA-01 (nạp nguồn); khi có DIO → MAIN-APAR-01 |
| Click Covenant headroom | — | MAIN-CFO-02 |
| Alert thiếu hụt CF | Scenario **Đã khóa** | MAIN-CF-02 |
| Cảnh báo stale | Banner vàng | MAIN-DATA-01 |
| Cảnh báo lỗ kỳ dải | — | MAIN-DATA-06 |

## 4. Bố cục (wire)

```
┌ Header: Logo + Tên DN + Kỳ + CERT + user ───────────────────────────────────────┐
├ ★ CTA QUYẾT ĐỊNH (E1) — 1 nút lớn + 1 dòng lý do ───────────────────────────────┤
│   VD: [Xử lý thiếu hụt tiền W34 →]  “Chạm ngưỡng 25/08 — thiếu 2,3 tỷ (CF đã khóa)”│
├ Banner vàng (stale / gap) nếu có ─────────────────────────────────────────────────┤
├ KPI (màu OK/WARN/DANGER theo §8.2): Tiền | PT QH | AP 7N | Current | CCC | Headroom ┤
├ BẢNG mini 12M ──┬─ Cảnh báo quyết định (ưu tiên: CF thiếu hụt → covenant → data) ─┤
├ CHART ──────────┤ • ⚠ Thiếu hụt CF · 25/08 · −2,3 tỷ     [→ CF-02]   (E2)        │
│                 │ • Covenant ICR headroom 18%            [→ CFO-02]               │
│                 │ • Stale NH / Lỗ kỳ                     [→ DATA]                 │
├ Lối tắt phụ (không cạnh tranh CTA): CFO · TS · FORM · APAR · DATA · GOV ─────────┤
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `PrimaryDecision` | CTA quyết định chính | Object | | E1 — xem §8.1 |
| `PrimaryDecision.label` | Nhãn nút | Text | | VD *Xử lý thiếu hụt tiền* |
| `PrimaryDecision.reason` | Lý do 1 dòng | Text | | |
| `PrimaryDecision.href` | Deep-link | URL | | CF-02 / CFO-02 / DATA-01… |
| `PrimaryDecision.severity` | Mức | enum | | `critical` \| `high` \| `info` |
| `TienMatKhaDung` | Tiền mặt khả dụng | Tiền + spark + tone | | CF-01 |
| `PhaiThuQuaHan` | Phải thu quá hạn | Tiền + spark + tone | | APAR-01 |
| `PhaiTraTuanNay` | Phải trả 7 ngày | Tiền + spark + tone | | APAR-02 |
| `HeSoThanhToan` | Current #11 | Số + tone | | BCTC |
| `CCC` | CCC #97 | Ngày + tone | | |
| `CovenantHeadroom` | Headroom min % | % + tone | | SET-CFO-02 |
| `CfLiquidityAlert` | Cảnh báo thiếu hụt CF | Object \| null | | E2 — chỉ scenario **Đã khóa** |
| `CfLiquidityAlert.firstBreachDate` | Ngày chạm ngưỡng | Date | | |
| `CfLiquidityAlert.maxShortfall` | Thiếu tối đa | Tiền | | |
| `CfLiquidityAlert.scenarioVersionId` | Phiên bản khóa | Id | | CF-02 |
| `CfLiquidityAlert.feedFromApAr` | Badge feed | Bool | | true nếu thu/chi từ APAR |
| `CanhBaoCovenant` | Số covenant cảnh báo | Số | | |
| `TrangThaiDuLieu` | Trạng thái dữ liệu | Badge | | DATA-01 |
| `KyPhanTich` | Kỳ phân tích | Label | ✓ | SET-SYS-05 |
| `CertificationBadge` | Đã chốt / Nháp | Badge | | GOV-01 |
| `BangMini12M` / `ChartKPI` | Bảng / chart | | | 12–24M |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | RANGE 12M |
| Grain · Horizon | M · 12–24 tháng |
| Bảng | Kỳ \| ROE \| DSO \| CCC \| Tiền |
| series_id | `home.roe`, `home.dso`, `home.ccc`, `home.cash` |
| TC-01…05 | Có |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **CTA chính** (`PrimaryDecision`) | Navigate 1 đích | CFO, GD, KTT |
| **Làm mới** | Reload KPI + alert | Xem HOME |
| Lối tắt phụ | CFO / TS / FORM / CF / APAR / DATA / GOV | Theo quyền |
| **?** trên KPI | UI-EXPLAIN | Xem |

## 8. Quy tắc & validation

### 8.1 Chọn CTA chính (E1) — đúng 1 nút

Ưu tiên **cao → thấp**; lấy **hạng đầu tiên có thật**:

| # | Điều kiện | CTA label (mặc định) | href |
|---|-----------|----------------------|------|
| 1 | `CfLiquidityAlert` ≠ null | Xử lý thiếu hụt tiền | MAIN-CF-02 |
| 2 | Covenant headroom ≤ WARN | Kiểm tra covenant | MAIN-CFO-02 |
| 3 | Pack DATA thiếu / lỗi | Nạp / sửa nguồn | MAIN-DATA-01 |
| 4 | Kỳ Nháp, pack Đủ | Chốt số kỳ | MAIN-GOV-01 |
| 5 | Fallback | Xem phân tích Dupont | MAIN-CFO-01 |

Không hiển thị ≥2 nút primary cạnh nhau.

### 8.2 Ngưỡng màu KPI (E1) — OK / WARN / DANGER

| KPI | OK (xanh) | WARN (vàng) | DANGER (đỏ) | Nguồn ngưỡng |
|-----|-----------|-------------|-------------|--------------|
| Tiền mặt | ≥ ngưỡng an toàn CF | &lt; ngưỡng · ≥ 80% ngưỡng | &lt; 80% ngưỡng | SET-CF-02 |
| PT quá hạn | = 0 hoặc ≤ mục tiêu DSO pack | &gt; 0 và ≤ 2× mục tiêu | &gt; 2× hoặc tăng &gt;10% MoM | SET-APAR |
| AP 7 ngày | Trong ngân sách chi tuần | 80–100% ngân sách | Vượt ngân sách / trùng CF breach | SET-CF-02 |
| Current #11 | ≥ 1,5 | 1,0 – &lt;1,5 | &lt; 1,0 | SET-CFO-01 (có thể override) |
| CCC #97 | ≤ mục tiêu (VD 60N) | ≤ mục tiêu +15N | &gt; mục tiêu +15N | SET-APAR / ngành |
| Covenant headroom | &gt; 25% | 10–25% | ≤ 10% hoặc vi phạm | SET-CFO-02 |

Tone = class CSS `kpi-ok` \| `kpi-warn` \| `kpi-danger` trên card.

### 8.3 Alert CF → HOME (E2)

1. Chỉ phát khi scenario CF-02 **`LockStatus = Đã khóa`**.
2. Copy: *"Dự kiến chạm ngưỡng {date} — thiếu {amount} (kịch bản {name} v{n} đã khóa)"*.
3. Luôn đứng **đầu** danh sách cảnh báo quyết định.
4. Badge *Feed APAR* nếu `feedFromApAr=true`.
5. Nháp / chưa khóa → **không** hiện trên HOME (tránh nhiễu).

### 8.4 Khác

1. Click KPI → màn insight (không sổ KT).
2. BCTC/NH stale → banner vàng header.
3. Mỗi KPI có **?**.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | `/home/dashboard?periodId=&grain=M&horizon=12` |
| GET | `/home/primary-decision?periodId=` |
| GET | `/cf/forecast/home-alert?periodId=` → `CfLiquidityAlert` \| null |
| GET | `/analytics/series?series_id=home.*&from=&to=` |
| GET | `/data/readiness/summary?periodId=` |
| GET | `/governance/certification/status?periodId=` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa nạp BCTC | *"Chưa có dữ liệu BCTC kỳ này. [Nạp dữ liệu]"* — CTA → DATA |
| Stale NH | Banner vàng + CTA có thể = DATA |
| Lỗ kỳ trên dải | *"Dải có lỗ dữ liệu — [Nạp lịch sử]"* |
| Không thiếu hụt CF | Ẩn `CfLiquidityAlert`; CTA theo §8.1 #2… |
| Không covenant | Ẩn widget headroom |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-HOME-01 | Pack đủ | Mở HOME | KPI + bảng + chart |
| UAT-HOME-02 | NH stale | Mở HOME | Banner vàng |
| UAT-HOME-03 | Click Tiền mặt | Navigate | CF-01 |
| UAT-HOME-04 | CERT | Badge Đã chốt | |
| UAT-HOME-05 | CF khóa + breach | Mở HOME | CTA = thiếu hụt; alert #1 = CF |
| UAT-HOME-06 | CF chỉ nháp breach | Mở HOME | **Không** alert CF; CTA ≠ thiếu hụt |
| UAT-HOME-07 | Current 1,2 | Mở HOME | Card `kpi-warn` |
| UAT-HOME-08 | Headroom 8% | Mở HOME | Card `kpi-danger`; nếu không CF → CTA covenant |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Override ngưỡng per org UI | P2 | SET-CFO-01 panel |

**Đã đóng E1+E2:** CTA 1 nút · ngưỡng màu · CF locked → HOME.

## 13. Liên kết

- Parent: [00-home.md](../../00-home.md)
- CF-02: [MAIN-CF-02/SPEC.md](../MAIN-CF-02/SPEC.md)
- GOV / Explain: [08-…](../../08-quan-tri-so-lieu-va-giai-thich.md)
- Gap: [_GAP-REVIEW](../_GAP-REVIEW.md)
