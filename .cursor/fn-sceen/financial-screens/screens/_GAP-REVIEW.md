# Gap + Portfolio review — v1.8

> **15/07/2026** · Đóng **E1+E2** + **G11-A** (`BctcBatchFeed`).  
> 99: **v1.17** · [`product/14`](../../ba-prototype/product/14-integrations.md) §7.4

---

## 0. Kết luận nhanh

| | |
|--|--|
| Keep ~28 · Thin/Merge/Defer ~8 | Giữ |
| Enrich còn | E4–E8 (E1–E3 Done) |
| G5 · E1 · E2 · G11-A | **Done** |
| Không mở ACC/EXP | — |

---

## 1. Gap P0

| # | Gap | TT |
|---|-----|:--:|
| G1–G5, G7 | Period · aging · B03 · drivers · HTML CT · **CERT wizard** | **Done** |
| **E1** | HOME CTA 1 nút + ngưỡng màu KPI | **Done** |
| **E2** | CF-02 khóa → HOME alert (+ Feed APAR) | **Done** |
| **G11-A** | Spec `BctcBatchFeed` PMKT | **Done** (BA) |
| G11-B | NH `BankBalanceSnapshot` | Open P1 |
| G6 | SET-MKT stub SET-CFO | Soft |
| G8 | Tag `#n` | P1 |
| G10 | Portfolio merge | Chốt BA |

---

## 2. Enrich còn lại

| # | Màn | Việc | TT |
|---|-----|------|:--:|
| E1 | HOME-00 | CTA + màu KPI | **Done** |
| E2 | CF-02 → HOME | Alert khóa | **Done** |
| E3 | GOV-01 G5 | Bulk CERT | **Done** |
| E4 | DATA-01 | Copy pack sẵn sàng | Open |
| E5 | SET-CFO-01 | Rf/ERP/β + stale | Open |
| E6 | TS-01 | COMPARE/YoY/TTM | Open |
| E7 | CFO-04 | Preset APV | Soft |
| E8 | FORM-01 | evaluate-range | Open |

---

## 3–5. Thin / Keep / Cặp dư

*(Giữ v1.6–1.7.)*

---

## 6. Việc tiếp

1. **Walkthrough** HOME CTA → CF-02 → GOV wizard → CFO + **ký Scope G1**  
2. G11-B NH snapshot *hoặc* E5 SET-CFO stub  
3. Dictionary MISA mẫu (engineering sau Scope)  

---

## 7. G11 tóm tắt

| | Adapter | TT |
|--|---------|:--:|
| A | `BctcBatchFeed` | **BA Done** — 14 §7.4 + IMPORT §2.4 |
| B–D | NH · Market · Multi-entity | Backlog |
