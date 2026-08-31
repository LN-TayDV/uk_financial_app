# 16 — Data Lineage & UAT Matrix (Decision Analytics MVP)

> Đã loại case EXP/ACC. Bổ sung P0: import schema, certify, explain, CF version.

---

## 1. Data lineage (chart → nguồn)

| UI | Bước 1 | Bước 2 | Nguồn |
|----|--------|--------|-------|
| HOME tiền khả dụng | CF-01 | bank sample / feed | `cash.balance` |
| HOME AR quá hạn | APAR-01 | AR import lines | aging |
| HOME AP 7 ngày | APAR-02 | AP import | |
| HOME covenant | SET-CFO-02 | measures | headroom |
| HOME / bất kỳ KPI | **UI-EXPLAIN** | `#CT` + inputs | CERT id |
| CF-02 tuần âm | breakdown | AR/AP/loan version | scenario **locked** |
| CF-03 | B03 import | DATA | `#4/#10` |
| Dupont ROE | 3 nhân tố | BCTC fields | `#30` + CERT |
| Z | Xi | BCTC | `#236` |
| NPV | CF dự án | WACC CERT/hash | `#62/#88` |
| DSO/DPO | `#17/#19` | AR/AP + DT | |

---

## 2. Formula lineage

```
Import samples → publish nháp (DATA)
        → Chốt số kỳ (GOV-01) → KpiSnapshot + certificationId
        → FormulaEngine #n
        → Chart + UI-EXPLAIN
```

---

## 3. UAT matrix (active)

| ID | Actor | Given | When | Then |
|----|-------|-------|------|------|
| UAT-SYS-01 | QTV | Locale VN | Hiển thị tiền | `###.### ₫` |
| UAT-DATA-01 | KTT | File `bctc_q2_2026.json` | Import + publish nháp | Đủ field Dupont/Z |
| UAT-DATA-02 | KTT | Thiếu `EBIT` | Publish | Bị chặn V-BCTC-02 |
| UAT-DATA-03 | KTT | AR sample | Import | Σ open = aging total |
| UAT-GOV-01 | KTT | Nháp OK | **Chốt số kỳ** | CERT id; HOME badge Đã chốt |
| UAT-GOV-02 | KTT | Đã chốt | Import BCTC mới | KPI chốt **không** đổi |
| UAT-GOV-03 | KTT | Đã chốt | Mở lại + lý do | Về Nháp |
| UAT-GOV-05 | KTT | 8Q: 6 Đủ + 1 Warn + 1 Thiếu | Wizard G5 + AcceptStale | 7 CERT; 1 skip |
| UAT-GOV-06 | KTT | Bulk 1 kỳ fail mid | Chạy job | Partial OK; report lỗi |
| UAT-GOV-07 | KTT | Deep-link bulkFrom/To | Mở GOV-01 | Tab wizard bước 1 |
| UAT-EXPLAIN-01 | CFO | ROE | Mở ? | Hiện `#30` + 3 nhân tố + nguồn file |
| UAT-EXPLAIN-02 | GD | Current | Mở ? | `#11` + TS_NHANH/NO_NHANH |
| UAT-CF-VER-01 | CFO | Chạy Base | Lưu phiên bản | version+1 |
| UAT-CF-VER-02 | CFO | Version nháp | Khóa | LockStatus=Đã khóa |
| UAT-CF-VER-03 | HOME | Có version khóa thiếu hụt | Load alert | Dùng bản khóa |
| UAT-CF-01 | CFO | bank_cash.json | CF-01 | Tổng = 154,23 tỷ |
| UAT-CF-02 | CFO | 3 scenario | Đổi tab | Closing đổi |
| UAT-AR-01 | CFO | ar sample | Aging | Σ bucket = tổng |
| UAT-CFO-01 | CFO | BCTC CERT | Dupont | ROE ≈ tích 3 nhân tố |
| UAT-CFO-02 | CFO | Đổi Rf | WACC | Đổi; sau chốt cần CERT mới |
| UAT-CFO-03 | CFO | NPV>0 IRR>WACC | Tính | Nên đầu tư |
| UAT-CFO-04 | CFO | Headroom <90% | | HOME warning |
| UAT-FORM-01 | CFO | #17 | Evaluate | OUT ngày |
| UAT-HOME-01 | GD | Alert stale/CERT | Click | Đúng màn |
| UAT-HOME-05 | CFO | CF khóa + breach | Mở HOME | CTA thiếu hụt · alert #1 CF |
| UAT-HOME-06 | CFO | CF breach nháp | Mở HOME | Không alert CF |
| UAT-INT-BCTC-01 | KTT | File MISA đủ | Job BctcBatch | Pack Đủ DATA |

**Đã loại:** UAT-EXP-*, UAT-ACC-*, SOD duyệt chi, khóa sổ JE.

---

## 4. Regression `#CT`

| #CT | UAT |
|-----|-----|
| #17 #19 | AR/AP + EXPLAIN |
| #30 #236 | CFO + CERT |
| #62 #88 | NPV/WACC |
| #4 #10 #11 | CF / HOME |

---

## 5. DoD UAT

- [ ] 100% ID §3 Pass staging  
- [ ] SME KTT ký biên bản chốt số mẫu  
- [ ] Không reopen EXP/ACC trong scope  
