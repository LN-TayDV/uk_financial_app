# 14 — Integration Map (MVP)

> Bản đồ tích hợp hệ thống ngoài. Stub được chấp nhận ở prototype; **hợp đồng adapter** cần có trước go-live.

> ⚠ Sơ đồ §1 và adapter HĐĐT/GL ở §2 dưới đây là bản v1.0, còn coi `ACC`/`EXP` là subsystem
> nội bộ nhận tích hợp trực tiếp — hai module này **đã cắt khỏi đặc tả UI**
> ([`10-product-scope-boundary.md`](./10-product-scope-boundary.md) §3.3/§9). Sơ đồ **đúng hiện
> hành** nằm ở §7.2 bên dưới (`PMKT/NH/Market → DATA import → GOV certify → HOME/CFO/Board`) —
> DATA là cổng vào duy nhất, không phải ACC. §1–§3 giữ làm lịch sử thiết kế ban đầu.

---

## 1. Sơ đồ

```mermaid
flowchart LR
  subgraph CORE[Financial App]
    EXP
    APAR
    CF
    ACC
    CFO
    FORM
  end
  BANK[Ngân hàng / Open Banking]
  EINV[HĐĐT: MISA VNPT Viettel]
  ERP[Phần mềm KT sẵn có - tùy chọn]
  MAIL[Email / Zalo ZNS / SMS]
  MKT[Nguồn Rf ERP FX - thủ công hoặc feed]
  BANK <--> CF
  BANK <--> ACC
  EINV <--> EXP
  ERP -->|import BCTC/GL| ACC
  ERP -->|AR AP open| APAR
  MAIL <-- APAR
  MKT --> CFO
  FORM --> CFO
```

---

## 2. Adapter catalog

| Adapter | Chiều | MVP | Payload chính | Failure mode |
|---------|-------|-----|---------------|--------------|
| `BankStatementFeed` | In | Stub file CSV/MT940 mock → Phase 1 API | BankTxn | Cho phép import tay |
| `BankPaymentOrder` | Out | Stub | UNC / bulk pay | Queue + manual |
| `EInvoiceLookup` | In | Stub ping + OCR fixture | MST, số HĐ, tiền, VAT | Nhập tay |
| `EInvoiceAttach` | In | File upload | PDF/XML | Bắt buộc khi loại TT HĐ |
| `GlExport` | Out | Optional | Journal CSV | — |
| `BctcImport` | In | **Chế độ B** MVP | B01/B02/B03 JSON/Excel | Validate schema |
| `ArApOpenImport` | In | Optional go-live | Open items | Migration |
| `NotifyEmail` | Out | MVP | Reminder template | Log fail |
| `NotifyZaloSMS` | Out | Phase 1.1 | ZNS/SMS | Fallback email |
| `MarketDataFeed` | In | Manual SET-MKT | Rf, ERP, FX | Cảnh báo stale > 30 ngày |

**Căn cứ:** TT47 (NH), TT78 (HĐĐT) — xem pháp lý catalog.

---

## 3. Chế độ triển khai A vs B

| | **B — Analytics-first (mặc định ★)** | A — Ops-lite kèm theo |
|--|--------------------------------------|------------------------|
| Định vị | Decision Analytics — user CFO/GD | Khi thiếu hệ thống nguồn |
| Journal / BCTC | **Import** định kỳ | Có thể nhập mỏng trong app |
| Bank | Import sao kê / feed | + rec nếu bắt buộc |
| AR/AP | Import open items | + nhập nhẹ |
| EXP/ACC UX | Tắt hoặc ẩn | Bật thin ops |
| Khi nào chọn | **Mặc định theo scope v1.2** | Khách không có phần mềm KT |

Scope: [10-product-scope-boundary.md](./10-product-scope-boundary.md) · Định vị: [17-dinh-vi-decision-analytics.md](./17-dinh-vi-decision-analytics.md).

> Sản phẩm **không** đặt mục tiêu thay thế workstation kế toán viên.

---

## 4. Migration go-live (tối thiểu)

| Bước | Dữ liệu |
|------|---------|
| 1 | Org, CoA, opening balances |
| 2 | Open AR/AP + hạn TT |
| 3 | Bank accounts + số dư |
| 4 | Budget năm hiện tại |
| 5 | WACC params + covenants |
| 6 | User/roles |
| 7 | Dry-run aging & DSO vs Excel SME |

Checklist UAT: [16-data-lineage-and-uat.md](./16-data-lineage-and-uat.md).

---

## 5. SLA tích hợp (MVP)

| Adapter | Timeout | Retry |
|---------|---------|-------|
| EInvoice ping | 5s | 2 |
| Bank feed pull | 60s | 3 exponential |
| Notify | 10s | 3 |

Circuit breaker: không chặn login nếu HĐĐT down.

---

## 6. DoD Integration BA

- [ ] Mỗi adapter có owner + môi trường mock  
- [ ] File mẫu CSV/JSON nằm trong `docs/ba-prototype/mock/` *(khi có)*  
- [ ] Failure mode demo được trên prototype (toast VN)  

---

## 7. Hệ thống lớn — khai thác cho Decision (G11)

> Sau G5 (CERT dải kỳ), bottleneck không còn “chốt được nhiều kỳ” mà là **nạp số tin cậy từ hệ thống SoR**.  
> Nguyên tắc: **consume** — không thay workstation KT / NH / ERP FI.

### 7.1 Bản đồ ưu tiên

| # | Hệ thống lớn | Adapter đề xuất | Feed vào màn | MVP stub | Go-live |
|---|--------------|-----------------|--------------|----------|---------|
| 1 | **PMKT / ERP FI VN** (MISA, Fast, Bravo, SAP B1, Oracle NetSuite…) | `BctcBatchFeed` · `ArApOpenImport` | DATA-02/04/06 → GOV wizard → CFO | File JSON/Excel theo IMPORT-SCHEMAS | **P0** — API/batch theo vendor |
| 2 | **Ngân hàng / Open Banking** | `BankBalanceSnapshot` · `BankStatementFeed` | DATA-03 · CF-01/02 · HOME tiền | CSV/MT940 | **P0–P1** |
| 3 | **Market & peer** (SBV, HĐ trái phiếu, FiinPro, CafeF…) | `MarketDataFeed` | SET-CFO-01 (Rf/ERP/β) · WACC | Manual + stale | P1 |
| 4 | **Hợp nhất / multi-entity** (holding pack) | `EntityPackImport` | DATA-06 spine · GOV CERT theo `entityId` | Multi-folder mock | P1–P2 |
| 5 | **BI / DMS board** | `BoardPackExport` (PDF/PBI dataset + CERT id) | After GOV | PDF biên bản | P1 |
| 6 | **CRM / tín dụng nội bộ** | `CovenantTermsFeed` | CFO-02 headroom | Excel hạn mức | P2 |
| 7 | **DW / lake lịch sử** | `HistorySpineSync` | DATA-06 | — | P2 |
| 8 | CQT / biểu thuế | `StatutoryRateFeed` | SET-SYS thuế model | Bảng tay | P2 |
| — | HĐĐT / EXP OCR / GL entry | — | Signal only | — | **Out SoI** |

### 7.2 Luồng chuẩn (Decision)

```mermaid
flowchart LR
  PMKT[PMKT / ERP] -->|BCTC+AR/AP| DATA[DATA import]
  BANK[NH / OB] -->|Số dư+sao kê| DATA
  MKT[Market] -->|Rf ERP FX| SETCFO[SET-CFO]
  DATA --> GOV[GOV-01 CERT / G5]
  SETCFO --> GOV
  GOV --> HOME[HOME / CFO / Board export]
```

### 7.3 Quyết định BA tiếp (cần user chọn)

| Phương án | Scope | Khi nào chọn |
|-----------|-------|--------------|
| **A — PMKT batch trước** | Spec adapter MISA/Fast file+API map field B01/B02/B03 | Khách đã có PMKT ổn |
| **B — NH snapshot trước** | Spec Open Banking / file số dư ngày | Pain = CF-02 / covenant tiền |
| **C — Market feed trước** | Spec Rf/ERP nguồn VN + stale | Pain = WACC / valuation |
| **D — Multi-entity spine** | Spec `entityId` + CERT theo DN con | Khách tập đoàn |

**Khuyến nghị mặc định:** **A rồi B** (số + tiền) → G5 wizard mới “đáng tiền” trên dữ liệu thật; C/D sau stub SET-CFO / DATA-06.

### 7.4 Spec chi tiết — Phương án A: `BctcBatchFeed` (PMKT)

> **Đã chốt BA go-live #1.** Consume-only · map vào schema Decision §2 IMPORT-SCHEMAS · không write-back sổ.

#### Hợp đồng adapter

| Hạng mục | Giá trị |
|----------|---------|
| **AdapterId** | `BctcBatchFeed` |
| **Chiều** | In only |
| **Targets** | DATA-02 (1 kỳ) · DATA-06 (bulk) · sẵn sàng GOV-01 / G5 |
| **MVP stub** | File Excel/JSON đã map sẵn `samples/bctc_*.json` |
| **Go-live** | Vendor connector hoặc SFTP + transform job |
| **Idempotency** | `(orgTaxId, periodId, sourceSystem, contentHash)` |
| **Failure** | Kỳ lỗi không chặn kỳ khác (bulk); toast VN + log job |

#### Vendor / nguồn (VN)

| `sourceSystem` | Format điển hình | Ghi chú |
|----------------|------------------|---------|
| `MISA` | Excel B01/B02/B03 hoặc API SME | Ưu tiên SME phổ biến |
| `FAST` | Excel báo cáo tài chính | Map mã chỉ tiêu |
| `BRAVO` | Excel / CSV GL summary | Cần dictionary CoA→field |
| `SAP_B1` | DI API / oData financial | Phase 1.1 nếu khách enterprise |
| `EXCEL_MANUAL` | Template Decision | Fallback mọi khách |

#### Job API (nội bộ)

| Method | Resource | Body / kết quả |
|--------|----------|----------------|
| POST | `/integrations/bctc-batch/jobs` | `{ sourceSystem, mode: SINGLE\|BULK, fileRef \| periods[] }` → `jobId` |
| GET | `/integrations/bctc-batch/jobs/{jobId}` | status, `periodResults[]` |
| POST | `/integrations/bctc-batch/preview-map` | raw file → preview Decision fields + unmapped |

`periodResults[]`: `{ periodId, status: OK\|FAILED\|GAP, missingCodes[], contentHash }`.

#### Map field tối thiểu (Decision pack)

Canonical codes = IMPORT-SCHEMAS §2.1. Vendor label → canonical:

| Canonical | Gợi ý nhãn PMKT / BCTC VN |
|-----------|---------------------------|
| `DT` | Doanh thu thuần / 01 B02 |
| `LNST` | LNST / lợi nhuận sau thuế TNDN |
| `EBIT` | LN trước lãi vay & thuế (hoặc tính từ B02) |
| `TS` | Tổng tài sản |
| `VCSH` | Vốn chủ sở hữu |
| `NO` | Nợ phải trả |
| `TS_NHANH` / `NO_NHANH` | Tài sản / Nợ ngắn hạn |
| `AR` / `AP` | Phải thu KH / Phải trả NCC (nếu có trên B01) |
| `TIEN` | Tiền và tương đương tiền |
| `WC` | TS_NHANH − NO_NHANH (derive nếu thiếu) |
| `B03_OCF` | LCTT từ HĐKD (nếu có B03) |

Dictionary vendor lưu SET-DATA (tab Map) — không hardcode 1 vendor trong core.

#### Validate (trước Publish nháp)

| Rule | Nội dung |
|------|----------|
| V-PMKT-01 | Meta: `orgTaxId`, `periodId`, `currency=VND`, `cheDoKeToan` |
| V-PMKT-02 | Pack Dupont/Z: đủ code bắt buộc V-BCTC-02 |
| V-PMKT-03 | `TS ≈ VCSH + NO` (tolerance cấu hình, mặc định 0,5%) |
| V-PMKT-04 | Bulk: gap kỳ giữa min–max đánh dấu GAP (không interpolate) |
| V-PMKT-05 | Không tạo CERT — chỉ nháp; CERT = GOV-01 / G5 |

#### UAT adapter

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-INT-BCTC-01 | File MISA map đủ | Job SINGLE | period OK → DATA-01 Đủ pack |
| UAT-INT-BCTC-02 | Thiếu `EBIT` | Job | FAILED kỳ; missingCodes chứa EBIT |
| UAT-INT-BCTC-03 | Bulk 8Q, 1 kỳ thiếu AR | Job BULK | 7 OK · 1 FAILED; GOV wizard bỏ kỳ fail |
| UAT-INT-BCTC-04 | Cùng hash import lại | Job | Idempotent — không nhân bản version |
| UAT-INT-BCTC-05 | Write-back thử | — | **Từ chối** — adapter In only |

#### DoD BA (A)

- [x] Contract API + map + validate trong product/14 §7.4  
- [x] Liên kết schema [`IMPORT-SCHEMAS`](../mock/IMPORT-SCHEMAS.md) §2.4  
- [ ] Dictionary MISA mẫu trong `mock/` (sprint engineering sau Scope)  
- [ ] Chọn vendor pilot với khách (MISA mặc định giả định)

### 7.5 Cấm khi khai thác hệ thống lớn

- Xây lại CoA editor / journal / bank rec 2 cột như sản phẩm chính  
- Đụng sâu HĐĐT quy trình KT  
- Đồng bộ 2 chiều ghi sổ về PMKT (write-back) ở MVP — chỉ đọc  

Scope: [10](./10-product-scope-boundary.md) · Định vị: [17](./17-dinh-vi-decision-analytics.md).

