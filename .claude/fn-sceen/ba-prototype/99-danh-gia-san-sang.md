# 99 — Đánh giá sẵn sàng BA (v1.17)

> **Ngày:** 15/07/2026  
> **Thay đổi so với v1.16:** Đóng **E1+E2** (HOME CTA + màu KPI + CF locked alert) và **G11-A** spec `BctcBatchFeed` (PMKT).  
> Gap: [`_GAP-REVIEW.md`](../financial-screens/screens/_GAP-REVIEW.md) **v1.8**

---

## Verdict

| Thấu kính | Điểm /5 | Ghi chú |
|-----------|:-------:|---------|
| A. ERP FI-CO | **2,2** | Out |
| B. Decision / SoI | **4,97** | Hub quyết định + governance dải + intake PMKT |
| Per-screen deliverable | **4,92** | HOME A · CF-02 E2 · GOV G5 |
| Scope clarity | **4,9** | |
| Formula leverage | **4,7** | |
| Integration (G11) | **4,6** | A BA xong; B–D mở |

**G1 Scope signed** vẫn Pending (đủ walkthrough).

---

## Checklist

```text
[x] 1. In/Out SoI — E1/E2/G11-A không mở ACC
[x] 2. HOME CTA đúng 1 · CF chỉ locked
[x] 3. BctcBatchFeed contract + IMPORT §2.4
[x] 4. Chấm B → 4,97
[x] 5. Gates
[x] 6. 1.16 → 1.17
[x] 7. Gap v1.8
```

---

## Thay đổi chính

1. **E1:** `PrimaryDecision` priority + ngưỡng màu KPI (§8 HOME).  
2. **E2:** `HomeAlertPayload` · API `home-alert` · unlock cắt HOME.  
3. **G11-A:** jobs API · vendor map · V-PMKT-* · UAT-INT-BCTC-*.

---

## Gaps còn lại

| ID | Mức | Việc |
|----|:---:|------|
| Gate Scope | — | Walkthrough + ký |
| G11-B | P1 | BankBalanceSnapshot |
| E4–E6, E8 | P1 | DATA/SET-CFO/TS/FORM |
| G8 | P1 | Tag `#n` |

---

## Gates

```text
G0  Docs + mocks     [Done]
G1  Scope signed      [Pending — sẵn sàng ký sau walkthrough]
G2  Walkthrough HTML  [Ready: HOME→CF-02→GOV→CFO]
G3  Engineering       [After Scope]
```

---

## Khuyến nghị bước tiếp

1. **Ký Scope G1** sau walkthrough mock  
2. Engineering: dictionary MISA mẫu *hoặc* BA **G11-B** NH  
3. Không mở SET-MKT folder trước E5 stub  

*v1.17 — Decision hub + CERT dải + intake PMKT BA đủ cho kickoff.*
