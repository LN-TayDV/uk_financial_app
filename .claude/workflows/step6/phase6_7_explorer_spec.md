# Phase 6.7 — Financial Crawl Manager — CLARIFIED

> **Clarification (2026-10-14):** "Financial Crawl Manager" KHÔNG phải màn hình riêng.
>
> Mỗi domain screen có dữ liệu lịch sử → nếu cần → thêm button "Crawl data" trong screen đó
> → gọi domain service tương ứng để crawl data.
>
> Pattern: `{Screen}.a` → `[📡 Crawl Data]` → `{Domain}Service.crawl{SubDomain}()`

---

## §1. DESIGN PRINCIPLE

```
Mỗi screen có dữ liệu lịch sử:
  → Nếu cần crawl từ external source
  → Thêm button "📡 Crawl [Data Type]" trong screen đó
  → Button gọi domain service của screen đó

KHÔNG có màn hình riêng "Financial Crawl Manager"
```

---

## §2. SCREEN → CRAWL BUTTON MAPPING

| Screen | Dữ liệu lịch sử | Button | Domain Service |
|---|---|---|---|
| DAT-001.a | Damodaran reference data | `🔄 Refresh from Damodaran` | `DamodaranService.crawlHistoricalData()` |
| DAT-001.a (tab Reference) | Rating, Country ERP, Industry Beta | `📥 Import CSV` hoặc `🔄 Sync` | `ReferenceDataService.syncReferenceData()` |
| DAT-101.a | VN stock prices | `📡 Crawl Market Data` | `MarketDataService.crawlStockPrices()` |
| DAT-102.a | CPI, GDP, Interest rates | `📡 Crawl Macro Data` | `MacroDataService.crawlCPI()`, `.crawlGDP()` |
| DAT-103.a | VND/USD exchange rates | `📡 Crawl Forex Data` | `ForexDataService.crawlSBVRate()` |
| CFN-101.a | WACC parameters | (dùng data từ DAT.HISTORICAL) | — |
| PFL-002.a | Portfolio holdings | `📡 Crawl Portfolio Data` | `PortfolioDataService.crawlPortfolioHoldings()` |

---

## §3. CRAWL FLOW

```
Button: [📡 Crawl Data]
  → Gọi: {Domain}Service.crawl{SubDomain}()
  → Service:
       1. Fetch from external source (Damodaran, SBV, GSO...)
       2. Normalize to HistoricalObservation format
       3. Save to database
       4. Log: source URL, record count, timestamp
  → Kết quả:
       ✅ Success: "Crawled N observations from {source}"
       ❌ Failure: "Failed to fetch {source} — {error}"
```

---

## §4. NO SEPARATE SCREEN

```
❌ KHÔNG tạo màn hình riêng "Financial Crawl Manager"
❌ KHÔNG tạo DAT-104, DAT-105, DAT-106
❌ KHÔNG tạo DAT-HDE, DAT-SET, DAT-CRAWL (invalid IDs)

✅ Crawl button nằm trong screen hiện có
✅ Mỗi domain tự quản lý crawl của mình
```
