# UID-002 — Thanh kỳ chung (component)

|                   |                                                                                    |
|-------------------|------------------------------------------------------------------------------------|
| **Loại**          | Component                                                                          |
| **Phân hệ**       | TS / Shared                                                                        |
| **Parent**        | [00-quy-tac-bang-time-series-da-ky.md](../../00-quy-tac-bang-time-series-da-ky.md) |
| **Menu**          | Nhúng mọi màn insight — không có entry menu riêng                                  |
| **Persona chính** | CFO, KTT, GD                                                                       |
| **Priority MVP**  | P0                                                                                 |
| **Độ chín**       | A                                                                                  |

---

## 1. Mục đích (1–2 câu)

Một control dùng chung cho **Grain · Từ kỳ · Đến kỳ · AnalysisMode** (+ preset horizon) — bảo đảm TC-01: đổi filter →
bảng + chart + KPI reload cùng query.

## 2. User story

> Là **CFO**, tôi muốn **đổi dải kỳ một chỗ giống nhau trên mọi màn**, để **so sánh số liệu đa tháng/năm mà không học
lại UI từng màn**.

## 3. Điều kiện vào / Deep-link

| Từ                  | Điều kiện                 | Đến tiếp                      |
|---------------------|---------------------------|-------------------------------|
| Mọi màn insight     | Mount component           | —                             |
| Deep-link           | `?grain=&from=&to=&mode=` | Hydrate bar                   |
| HOME / TS Hub click | Truyền preset             | Mở màn đích với bar prefilled |

**Màn bắt buộc nhúng (MVP):** MAIN-TS-01/02/03, MAIN-CFO-01/02/04, MAIN-CF-01/02, MAIN-APAR-01/02, MAIN-GOV-01 (subset),
HOME KPI drill.

**Không nhúng (hoặc variant `asOf`):** DATA import grids, Setting forms, UI-EXPLAIN drawer.

## 4. Bố cục (wire)

```
┌─ UID-002 ──────────────────────────────────────────────────────────────────┐
│ Grain [M▼]  Từ kỳ [2024-07] → Đến kỳ [2026-06]  Mode [RANGE▼]                    │
│ Preset: [12M] [24M] [8Q] [5Y] [13W*]   [*] chỉ grain W/D trên CF                │
│ [Áp dụng]  · badge CERT filter (optional) · Scenario (optional CF/CFO)           │
└──────────────────────────────────────────────────────────────────────────────────┘
```

CSS mock: class `.period-bar` trong `_shared/app-ui.css`.

## 5. Trường & control (API props)

| Prop              | Nhãn VN      | Kiểu           | BB | Ghi chú                                             |
|-------------------|--------------|----------------|:--:|-----------------------------------------------------|
| `grain`           | Độ phân giải | enum M/Q/Y/W/D | ✓  |                                                     |
| `fromPeriodId`    | Từ kỳ        | Period         | ✓* | *SINGLE: dùng `anchorPeriodId`                      |
| `toPeriodId`      | Đến kỳ       | Period         | ✓* |                                                     |
| `analysisMode`    | Chế độ kỳ    | enum           | ✓  | SINGLE · COMPARE_2 · RANGE · YOY · TTM              |
| `anchorPeriodId`  | Kỳ neo       | Period         |    | SINGLE / COMPARE_2 kỳ A                             |
| `comparePeriodId` | Kỳ so        | Period         |    | COMPARE_2 kỳ B                                      |
| `horizonPreset`   | Preset       | enum           |    | `12M` `24M` `36M` `8Q` `12Q` `5Y` `10Y` `13W` `26W` |
| `scenario`        | Kịch bản     | enum           |    | Actual / Base… — optional                           |
| `certOnly`        | Chỉ CERT     | bool           |    | Optional                                            |
| `allowedGrains`   | Giới hạn     | array          |    | Màn CF cho W/D; CFO mặc định M/Q                    |
| `allowedModes`    | Giới hạn     | array          |    | Snapshot màn có thể chỉ SINGLE+asOf                 |

### 5.1 Preset → dải (SSOT)

| Preset | grain | from→to (ví dụ asOf 2026-06) |
|--------|-------|------------------------------|
| 12M    | M     | 2025-07 → 2026-06            |
| 24M    | M     | 2024-07 → 2026-06            |
| 8Q     | Q     | 2024-Q3 → 2026-Q2            |
| 5Y     | Y     | 2022 → 2026                  |
| 13W    | W     | 13 tuần lùi từ tuần hiện tại |

Nguồn calendar: SET-TS-02 / SET-SYS-05 `analyticCalendar`.

## 6. Table · Chart · Đa kỳ

Component **không** vẽ bảng/chart; emit `PeriodQuery` cho màn cha:

```json
{
  "grain": "M",
  "from": "2024-07",
  "to": "2026-06",
  "mode": "RANGE",
  "scenario": "Actual",
  "certOnly": true
}
```

Màn cha bắt buộc TC-01…05 ([quy tắc đa kỳ](../../00-quy-tac-bang-time-series-da-ky.md)).

## 7. Hành động

| Control     | Kết quả                                                    |
|-------------|------------------------------------------------------------|
| Đổi Grain   | Reset preset hợp lệ; warn nếu from/to lệch grain           |
| Chọn Preset | Ghi from/to + grain                                        |
| Đổi Mode    | Hiện/ẩn comparePeriod; SINGLE hiện 1 kỳ                    |
| **Áp dụng** | Emit query (debounce 0 nếu click; auto-apply optional SET) |

## 8. Quy tắc & validation

1. `from ≤ to` cùng grain; không nhảy grain giữa from/to.
2. Dải không vượt `analyticCalendar` (SET) — clamp + toast.
3. Mode TTM → grain phải `M`.
4. Mode YOY → cần ≥ 1 năm lịch sử.
5. URL sync: đổi bar → cập nhật querystring (soft nav).
6. **Không** nhúng action màn (Import, PDF…) vào bar — chỉ kỳ + mode.

## 9. API / dữ liệu

| Method   | Resource                                                  |
|----------|-----------------------------------------------------------|
| GET      | `/analytics/calendar?orgId=` — spine hợp lệ               |
| (client) | `PeriodQuery` → `/analytics/series` · `/analytics/matrix` |

## 10. Empty / Error / Stale

| State              | Copy VN                                                          |
|--------------------|------------------------------------------------------------------|
| Ngoài spine        | *"Kỳ ngoài lịch phân tích — điều chỉnh dải hoặc mở SET-SYS-05."* |
| Thiếu dữ liệu đoạn | Banner màn cha (không disable bar)                               |

## 11. UAT tối thiểu

| ID            | Given                            | When            | Then                                    |
|---------------|----------------------------------|-----------------|-----------------------------------------|
| UAT-PERIOD-01 | Màn TS-01                        | Chọn preset 24M | from/to = 24 tháng; bảng+chart cùng dải |
| UAT-PERIOD-02 | Mode COMPARE_2                   | Chọn 2 kỳ       | Bảng có cột A/B/Δ                       |
| UAT-PERIOD-03 | Deep-link `mode=RANGE&from=&to=` | Mở              | Bar hydrate đúng                        |
| UAT-PERIOD-04 | Grain Y + preset 5Y              | Áp dụng         | 5 cột năm trên màn hỗ trợ               |

## 12. Cần bổ sung? (review)

| # | Thiếu                           | Mức | Đề xuất       |
|---|---------------------------------|:---:|---------------|
| 1 | Storybook / mã component Vue    | Eng | Sau G1 Scope  |
| 2 | Global period state cross-route | P1  | Session store |

**Đã đóng:** G1 — đặc tả component + mock HTML.

## 13. Liên kết

- Quy tắc: [00-quy-tac-bang…](../../00-quy-tac-bang-time-series-da-ky.md)
- Nguyên tắc field: [00-nguyen-tac-chung §5](../../00-nguyen-tac-chung.md)
- SET: [SET-TS-02](../SET-TS-02/) · [SET-SYS-05](../SET-SYS-05/)
- Mẫu nhúng: [MAIN-TS-01](../MAIN-TS-01/)
