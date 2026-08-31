# FORMULA W4 — ADR (BA-parity IDs)

**Verdict: KEEP-LOCAL for A/B/C. D = fixture input (đã có). → không NEW-ID, không đụng Vue.**

Không ép `#96` `#166` `#238` `#257`. Z″ không trong phạm vi NEW-ID (user chưa đưa hệ số 6.56/3.26 + vàng 2.71 vào ADR như yêu cầu NEW-ID).

---

## A) CFO-006 synergy NPV 27,2 tỷ

| | |
|--|--|
| **BA model** | Inputs: 4 bucket synergy (20+15+8+5.4 = **48,4 tỷ**) + Premium = Giá đề xuất − Standalone (185−163,8 = **21,2 tỷ**). Output: **NPV = Σsynergy − Premium = 27,2 tỷ**. Không cộng Standalone vào NPV. |
| **Catalog hiện** | `#238` `synergyNpv(pvSynergies, acquisitionPremium) = pvSynergies − acquisitionPremium` (`native/valuation.py`). |
| **MATCH / KHÁC** | **MATCH** đại số (cùng phép trừ). Với params `{pvSynergies: 48.4e9, acquisitionPremium: 21.2e9}` → 27.2e9. |
| **Đề xuất** | **KEEP-LOCAL** — policy W4 cấm `evaluate(#238)`; NEW-ID chỉ là alias phép trừ, không đáng catalog 511+. |

---

## B) CFO-004 FCFE theo slider DSO/DPO/vay

| | |
|--|--|
| **BA model** | `wcCash = (Rev/365)·((DPO−DPO₀)−(DSO−DSO₀))`; `netBorrow = (DV−DV₀)·IC`; **FCFE = FCFE₀ + wcCash + netBorrow**. Vàng tại baseline (45/30/35%): FCFE = **18 tỷ**. Slider đổi DSO/DPO/vay → cộng delta WC + delta vay. |
| **Catalog hiện** | `#166` / `#120` `freeCashFlowToEquity(fcff, interest, taxRate, netBorrowing) = FCFF − interest·(1−t) + netBorrowing`. |
| **MATCH / KHÁC** | **KHÁC** — `#166` là FCFE textbook từ FCFF; BA là **what-if WC + đòn bẩy** trên baseline cố định, không có EBIT/FCFF/interest path. |
| **Đề xuất** | **KEEP-LOCAL** — mô hình màn/sim, không phải FCFE chuẩn; chart sync cần local. Không NEW-ID `fcfeWcSlider` trừ khi product sau này muốn catalog hoá hằng số màn. |

---

## C) CFO-004 PV thuế theo năm

| | |
|--|--|
| **BA model** | `laiVayĐượcShield = min(lãi vay thực tế, trần 30% EBITDA)`; **lá chắn năm = laiVayĐượcShield × t** (t=20%). Flow **một năm**, cộng vào MaxAPV minh hoạ — không chiết khấu vĩnh viễn. |
| **Catalog hiện** | `#96` `presentValueTaxShield(taxRate, debt) = t·D` (MM perpetual PV). `#95` `interestTaxShield(debt, taxRate) = D·t` — cùng họ perpetual/stock, **không** phải interest×t năm. |
| **MATCH / KHÁC** | **KHÁC** — BA = annual interest allowed × t; `#96` = t×Debt face (không lãi vay, không trần NĐ132/EBITDA). |
| **Đề xuất** | **KEEP-LOCAL** — không ép `#96`. NEW-ID annual shield chỉ copy `interest×t` + min(cap); chưa cần catalog. |

---

## D) insight WACC: fixture vs stub

| | |
|--|--|
| **BA / runtime** | WACC là **INPUT** cho capital charge / spread — không phải công thức màn. Vàng **0.1115** (11,15%). |
| **Catalog hiện** | `#88` WACC(weights, Kd, Ke, …) — **không** dùng làm nguồn insight trừ khi đủ E/D/Ke/Kd **và** kết quả ≈ 0.1115 (policy). |
| **MATCH / KHÁC** | N/A formula — nguồn số: `fixtureData("cfo-wacc-params").derived.waccPct/100` rồi `WACC_STUB=0.1115`. Fixture registry đã có `waccPct: 11.15`. |
| **Đề xuất** | **PARAM-ONLY / fixture** — giữ `_waccInput()`: fixture trước stub; **không** gọi `#88` trong insight. Không NEW-ID. |

---

## Z″ (ngoài NEW-ID)

BA Z″ UI 2.71 + hệ số 6.56/3.26 ≠ catalog `#256/#257`. **Không NEW-ID** trong W4 (user chưa yêu cầu ghi hệ số+vàng vào ADR để mở ID).

---

## Gate

| Mục | Quyết định |
|-----|------------|
| A | KEEP-LOCAL |
| B | KEEP-LOCAL |
| C | KEEP-LOCAL |
| D | fixture (done) |

→ **Dừng Vue / MAX+=n.** Chỉ cập nhật residual W3 = won't fix + xác nhận fixture path.
