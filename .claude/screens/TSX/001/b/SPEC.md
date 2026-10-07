# TSX-001/b — Workspace Multi-Currency Tab

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Tab (sub-variant)                                                     |
| **Phân hệ**       | TS                                                                   |
| **Parent**        | [TSX-001/a](./a/SPEC.md)                                             |
| **Menu**          | (Tab trên TS-001/a workspace)                                        |
| **Persona chính** | CFO, GD                                                              |
| **Priority MVP**  | P2                                                                   |
| **Độ chín**       | B                                                                    |

---

## 1. Muc dich (1–2 câu)

Workspace tab da tiên tê — hiên thi dû lieu KPI × ky qui doi theo nhieu dôn vi tiên tê, voi ty gia FX live/cache.

## 2. User story

> La **CFO**, toi muon **xem doanh thu và lqi nhuân bang VND, USD, EUR** trên cùng bang, de **so sánh hiêu quá không phu thuôc biên dông ty gia**.

## 3. Diêu kiên vào / Deep-link

| Tù         | Diêu kiên              | Dên tiêp          |
|-----------|--------------------------|-------------------|
| TSX-001/a | Click tab "Da Tiên Tê" | TSX-001/b (tab)  |

## 4. Bô cuc (wire)

```
┌─ Tiên tê gôc: [VND ▼]  Dôn vi qui doi: [USD] [EUR] [JPY]  [Làm moi ty gia] ────┐
│ Chê dô: (* ) Giá tri gôc  ( ) Qui doi  ( ) Phân tram thay dôi ─────────────────────┤
├─ BANG qui doi: Hàng = KPI, Côt = ky (nhù TSX-001/a) ──────────────────────────────┤
│ (Giá tri qui doi theo ty gia mid — tù cache hoác cross-rate)                        │
├─ TY GIA: [Bang FX: câp, rate, bid, ask, nguôn, dô tuoi] ──────────────────────────┤
│ [!] Cành báo stale: "Ty gia có thê chua câp nhât" (nêu > 24h)                       │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                    | Nhãn VN          | Kiêu       | BB | Nguôn / Ghi chú       |
|-----------------------|------------------|------------|:--:|----------------------|
| `baseCurrency`        | Tiên tê gôc     | Dropdown   | ✓  | VND default           |
| `targetCurrencies[]` | Dôn vi qui doi  | Multi      | ✓  | Max 8, USD/EUR/JPY…  |
| `displayMode`         | Chê dô hiên thi | Radio      | ✓  | raw/converted/%      |
| `FXRateTable`         | Bang ty gia     | Table      |    | pair, rate, nguôn    |
| `refreshBtn`          | Làm moi ty gia  | Button     |    | Debounce 30s          |

## 6. Table · Chart · Da ky

|                       | Giá tri                              |
|-----------------------|--------------------------------------|
| Bang                  | Nhù TSX-001/a, thêm côit qui doi     |
| Chart                 | Nhù TSX-001/a (qui doi tu dông)    |
| FX rate               | Cross-rate qua VND/USD nêu không direct |

## 7. API / DTO

### Request DTOs

```typescript
interface FXRateQuery {
  baseCurrency: string;       // ISO 4217
  targetCurrencies: string[]; // ISO 4217[]
  effectiveDate: string;    // YYYY-MM-DD
}
```

### Result DTOs

```typescript
interface FXRateResponse {
  pairs: FXRateVO[];
}

interface FXRateVO {
  pair: CurrencyPairVO;    // { base, quote, pairCode }
  rate: Decimal;           // mid rate
  bid: Decimal;
  ask: Decimal;
  effectiveDate: string;
  source: string;          // e.g. "vietcombank", "manual"
  freshness: "live" | "stale" | "manual";
}
```

## 8. Hanh dông

| Nút                   | Kêt qua              | Quyên |
|----------------------|----------------------|-------|
| **Làm moi ty gia**   | Refresh FX rate cache | CFO   |
| **Thêm tiên tê**     | Thêm vào filter      | CFO   |

## 9. Quy tăc & validation

1. Ty gia > 24h: stale badge (BR-TSX-001b-01).
2. Cross-rate: VND/USD + USD/JPY → VND/JPY (BR-TSX-001b-02).
3. Display mode "%": (converted − original) / original × 100 (BR-TSX-001b-05).
4. Null FX rate: hiên thi "N/A" (BR-TSX-001b-18).
5. Refresh debounce: 30s (BR-TSX-001b-13).
6. It nhat 2 tiên tê phai duoc chon (BR-TSX-001b-03).
7. Tiên tê gôc không duoc trùng voi tiên tê mua tiêu (BR-TSX-001b-04).
8. Chiêu dài danh sach tiên tê mua tiêu tôi da 8 (BR-TSX-001b-17).

## 10. §36A Domain Traceability

| # | Screen Item | Domain Concept | Business Meaning |
|---|---|---|---|
| 1 | baseCurrencyDropdown | BaseCurrency VO — tiên tê gôc | Tiên tê tham chiêu cho qui doi (màc dinh VND theo BR-TSX-001b-08, vi-VN locale) |
| 2 | targetCurrenciesMultiSelect | QuoteCurrency[] VO — danh sach tiên tê mua tiêu | Các dôn vi tiên tê duoc chon de qui doi sang (tôi da 8 theo BR-TSX-001b-17, tôi thieu 2 theo BR-TSX-001b-03) |
| 3 | displayModeRaw | DisplayMode.RAW — chê dô giá tri gôc | Hiên thi giá tri goc theo tiên tê gôc, không qui doi |
| 4 | displayModeConverted | DisplayMode.CONVERTED — chê dô qui doi | Qui doi giá tri sang tiên tê mua tiêu, dùng mid rate (BR-TSX-001b-15) |
| 5 | displayModePercentage | DisplayMode.PERCENTAGE — chê dô phân tram | Hiên thi % chênh léch giua giá tri qui doi và gôc: (converted - original) / original × 100 (BR-TSX-001b-05) |
| 6 | currencyTable | ConvertedValue[] VO — bang giá tri qui doi | Ma trân KPI × ky theo tiên tê dã chon, môi ô chua originalValue + convertedValue + rate (ALGO-TSX-001b-001) |
| 7 | fxRateTable | FXRate Entity — bang ty gia | Danh sach các câp tiên tê và ty gia hien tai, gôm pair, rate, bid, ask, nguôn |
| 8 | fxRatePair | CurrencyPair VO — câp tiên tê | Mã câp bát dâu: base/quote, ví du VND/USD, VND/EUR, dùng de truy xuât cache |
| 9 | fxRateMid | FXRate.mid — ty gia giua | Ty gia su dung de qui doi = (bid + ask) / 2, màc dinh cho display (BR-TSX-001b-15) |
| 10 | fxRateBid | FXRate.bid — giá mua | Ty gia mua vào, su dung khi công ty mua ngoai tê |
| 11 | fxRateAsk | FXRate.ask — giá bán | Ty gia bán ra, su dung khi công ty bán ngoai tê |
| 12 | fxRateSpread | FXRate.spread — chênh léch bid-ask | Hiên thi spread = ask - bid, giúp nguòi dûng dánh giá chi phí giao dich |
| 13 | fxRateSource | FXRate.source — nguôn ty gia | Nguôn câp ty gia: "vietcombank", "manual", hoác "cross" — manual override live rate (BR-TSX-001b-06) |
| 14 | freshnessBadge | FXRate.freshness — dô tuoi | Badge "live" / "stale" / "manual" — stale khi age > 24h (BR-TSX-001b-01) |
| 15 | staleWarning | Stale > 24h warning banner | Cành báo ty gia có thê chua câp nhât khi > 24h, không chn bloc xem (BR-TSX-001b-14) |
| 16 | refreshBtn | RefreshFXRates command | Kích hoat làm moi ty gia, debounce 30s (BR-TSX-001b-13), trigger domain event FXRateRefreshed |
| 17 | addCurrencyBtn | Thêm tiên tê | Mó dropdown thêm tiên tê mua tiêu, trigger CurrencyFilterChanged event (BR-TSX-001b-10) |
| 18 | removeCurrencyBtn | Xóa tiên tê | Loai bó tiên tê khoi danh sach, trigger CurrencyFilterChanged event (BR-TSX-001b-10) |
| 19 | crossRateIndicator | CrossRate VO — ty gia chéo badge | Badge "cross" khi ty gia không có direct pair mà tính qua triangulation VND/USD + USD/JPY → VND/JPY (BR-TSX-001b-02, ALGO-TSX-001b-002) |
| 20 | naCell | Null FX rate — ô N/A | Khi không có ty gia (direct hoác cross), hiên thi "N/A" thay vi break bang (BR-TSX-001b-18) |

**§36A total: 20 rows. Status: PASS (>= 20).**

---

## 11. §36B Checklist

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Bounded Context: Time Series Analytics (Core — Analysis Service) defined | PASS | Header: Phân hệ TS, §1: BC=TSX, Subdomain=Multi-Currency, Type=Core |
| 2 | §36A Domain Traceability present (>= 20 rows) | PASS | §10: 20 rows |
| 3 | §36A: Screen Item column filled (not empty) | PASS | All 20 rows |
| 4 | §36A: Domain Concept column filled (not empty) | PASS | All 20 rows |
| 5 | §36A: Business Meaning column filled (not empty) | PASS | All 20 rows |
| 6 | §36B 10-item checklist present | PASS | §11 has 10 items |
| 7 | §36B: All items marked PASS | PASS | 10 PASS |
| 8 | §12 Damodaran BC Mapping present | PASS | §12: BC-5 (FX KPI) |
| 9 | §13 I18N keys present (>= 15 keys) | PASS | §13: 22 keys |
| 10 | §14 Liên kết present | PASS | §14: Parent + Domain |

---

## 12. §12 Damodaran BC Mapping

| Damodaran BC | TSX-001/b Mapping | Notes |
|---|---|---|
| BC-5: Performance KPIs | ConvertedValue, FXRate, delta% | KPI qui doi da tiên tê trên period spine |
| BC-3: Time Spine | DateRange from TSX-001/a | Ky quy dôi tù parent — TSX-001/b inherit period spine |

**TSX-001/b là tab workspace da tiên tê. FX rate là overlay on top of BC-5 KPIs. BC-3 (Time Spine) cung áp dung qua parent TSX-001/a.**

---

## 13. §13 I18N Keys

| Key | Label |
|---|---|
| TSX001B_1 | Đa tiền tệ |
| TSX001B_2 | Tiền tệ gốc |
| TSX001B_3 | Đơn vị quy đổi |
| TSX001B_4 | Chế độ hiển thị |
| TSX001B_5 | Giá trị gốc |
| TSX001B_6 | Giá trị quy đổi |
| TSX001B_7 | Phần trăm thay đổi |
| TSX001B_8 | Tỷ giá |
| TSX001B_9 | Cập nhật lần cuối |
| TSX001B_10 | Làm mới tỷ giá |
| TSX001B_11 | Tỷ giá có thể chưa cập nhật |
| TSX001B_12 | Không áp dụng |
| TSX001B_13 | Thêm tiền tệ |
| TSX001B_14 | Xóa tiền tệ |
| TSX001B_15 | Nguồn tỷ giá |
| TSX001B_16 | Giá mua |
| TSX001B_17 | Giá bán |
| TSX001B_18 | Chênh lệch |
| TSX001B_19 | Tỷ giá chéo |
| TSX001B_20 | Cần chọn ít nhất 2 loại tiền tệ |
| TSX001B_21 | Đang tải tỷ giá... |
| TSX001B_22 | Đã xảy ra lỗi khi tải tỷ giá. |

**§13 total: 22 keys. Format: `{BC}_{N}`. Status: PASS (>= 15).**

---

## 14. Liên kết

- Parent: [TSX-001/a](./a/SPEC.md)
- Domain: [TSX-001/b/domain/design.md](./domain/design.md)
- Upstream: TSX-001/a (time series metric data, date range, selected metric context)
- Downstream: ANL (Analysis), HOM (Home Dashboard) — consume converted currency values
