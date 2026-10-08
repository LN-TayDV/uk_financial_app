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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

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

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

