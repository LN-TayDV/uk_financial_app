# Decision Pack P0/P1 — Thuật toán → Màn (#CT)

> **31/07/2026** · SoT chọn thuật toán lên insight.  
> Nguồn: `catalog/formulas-map.md` §8 · `MASTER.md` · pipeline Knowledge→Decision→Screen.  
> Runtime stub: `InsightAppService` · `VERTICAL-SLICE.md`.

**Quy tắc:** Không đưa #CT lên màn nếu thiếu câu quyết định + field CERT + thẻ Explain.

---

## 0. Đã có trên stub (ship)

| #CT | Quyết định | Màn | Inputs | API stub |
|-----|------------|-----|--------|----------|
| **#25 / #30** | ROE / DuPont 3 nhân tố | CFO-01 → HOME | DT, LNST, TS, VCSH | `dupont`, `home-pulse` |
| **#257-UI Z″** | Distress vùng? | CFO-02 → HOME | WC, RE, EBIT, VCSH, NO, TS | `zscore`, `home-pulse` |
| **#399/#128/#397** | Covenant headroom | CFO-02 → HOME R2 | stub SET thresholds | `covenant` |
| **UI:CERT** | Kỳ đã chốt? | GOV → HOME | period status | `certify`, `periods` |
| **UI:CF_13W** | Đáy tiền / lock | CF-02 → HOME | stub weeks | `cf/forecast`, `cf/lock` |
| **#17 + UI:AGING** | DSO / % quá hạn | APAR-01 → HOME R4 | stub aging | `apar/aging` |
| **#11 / #12** | Current / Quick | CF-01 → HOME teaser | TS_NHANH, NO_NHANH, TIEN, AR | `liquidity`, `home-pulse` |
| **#234 / #233 / #141** | ROIC / spread / EVA | CFO-01 tab Kinh tế | EBIT, IC, WACC stub | `roic`, `explain` |
| **UI:HOME_E1/E2** | 1 CTA + CF alert khóa | HOME | priority §8.1/§8.3 | `home-pulse.primaryDecision` / `.cfLiquidityAlert` |
| **UI:DEMO_PACK** | Nạp mẫu 6Q | DATA-06 | schema 1.1 | `bctc/import-demo` |
| **UI:APAR_OPEN** | Open items → %QH | APAR-01 → HOME R4 | 5 HĐ stub | `apar/aging.openItems` |

---

## 1. P0 — làm tiếp (ưu tiên tuần này)

| # | #CT | Câu quyết định | Màn chủ | HOME | Inputs BCTC/khác | VN wrapper | API stub kế tiếp |
|---|-----|----------------|---------|------|------------------|------------|------------------|
| 1 | **#256/#257 Z″** | Có nguy cơ distress? | **CFO-02** | Pulse Z + vùng | WC, LN_GIU_LAI, EBIT, VCSH, NO, TS (, DT) | **Cấm #236** DN chưa NY; ngưỡng 2.9 / 1.1 | `POST …/zscore` |
| 2 | **#399 DSCR** | Còn headroom covenant? | CFO-02 tab | R2 radar | EBITDA, Capex?, lãi+gốc (stub SET) | ngưỡng min 1.25 (SET-CFO-02) | `POST …/covenant` |
| 3 | **#128 TIE / #397 Debt/EBITDA** | Đòn bẩy / trả lãi | CFO-02 tab | headroom strip | EBIT, lãi; Nợ, EBITDA | ICR≥3; D/EBITDA≤3.5 | cùng `covenant` |
| 4 | **#11 Current** | Thanh khoản ngắn hạn | CF-01 / HOME | KPI phụ | TS_NHANH, NO_NHANH | — | derive từ periods |
| 5 | **#12 Quick** | Thanh khoản nhanh | CF-01 | — | TS_NHANH−tồnkho, NO_NHANH | không gắn nhầm #11 | CF-01 sau |
| 6 | **#97 CCC** | Vốn kẹt bao lâu? | APAR strip / HOME | KPI | DSO+#98 DIO−#19 DPO | DIO thiếu → CCC=N/A | khi có tồn kho |
| 7 | **#4 / #10** | OCF / FCF | CF-03 | — | B03_OCF, CapEx | — | CF-03 wire |
| 8 | **#234 / #233 / #141** | ROIC vs WACC / EVA | CFO-01 tab Kinh tế | — | NOPAT, IC, WACC stub | WACC từ SET-CFO | mở rộng `dupont` tab |

---

## 2. P1 — sau P0 xanh

| # | #CT | Câu quyết định | Màn | Inputs | Ghi chú |
|---|-----|----------------|-----|--------|---------|
| 9 | **#88 WACC** | Chi phí vốn dùng discount | SET-CFO-01 → CFO-03 | Rf, ERP, β, Rd, Tc | SET trước |
| 10 | **#62–67** | Dự án có NPV+? | CFO-03 | CF array, WACC | Scenario |
| 11 | **#81 / #87** | Ke (CAPM) | SET-CFO-01 | Rf, β, ERP | Feed WACC |
| 12 | **#133 / #146** | SGR vs tăng trưởng DT | CFO-01 banner | ROE, retention, ΔDT | đã có banner mock |
| 13 | **#173–174** | Burn / runway | CF / HOME | cash burn | startup-ish |
| 14 | **#1 / #2 NWC** | Δ vốn lưu động | CF-03 | WC series | |
| 15 | **#456–495** | Cơ cấu vốn / APV | CFO-04 tab | D/E, tax shield | Phase 5 — tab, không màn mới |
| 16 | **#19 DPO** | Trả NCC | APAR-02 | AP stub | đối xứng APAR-01 |

---

## 3. Out / FORM-only (không lên Decision)

YTM · Greeks · IFRS-16 full · NIM · ESG · Monte Carlo VaR · Markowitz #496–510 · Academic #406–430 · LBO · Merger accretion · Journal/ops · **#236 Altman public** cho DN TNHH chưa NY.

---

## 4. Thẻ thuật toán chuẩn (template 1 dòng / CT)

```text
#CT | Quyết định | Công thức ngắn | Inputs | Missing→— | Ngưỡng | Màn | Explain 1 câu VN
```

Ví dụ Z″:

```text
#257 Z″ | Distress? | 6.56·X1+3.26·X2+6.72·X3+1.05·X4
Inputs: WC, RE, EBIT, BVE, TL (=NO), TA
Missing pack → missing=true
Ngưỡng: ≥2.9 An toàn · ≥1.1 Cảnh báo · <1.1 Nguy hiểm
Màn: CFO-02 · HOME teaser
Explain: Điểm Z″ (sổ sách) cho DN chưa niêm yết — không dùng giá CP.
```

---

## 5. Thứ tự triển khai stub (một CT / PR)

```text
Done  #25/#30 DuPont
Done  #257-UI Z″ + #399 DSCR (+ ICR / Debt-EBITDA stub)
Next  #11/#12 CF-01 current/quick
Then  #234 ROIC tab CFO-01
Then  #88→#62 CFO-03
```

Mỗi bước: thẻ → `InsightAppService` method → WS path → FE mount 1 màn → HOME teaser nếu có.

---

## 6. Map màn ↔ pack (checklist mật độ)

| Màn | P0 #CT tối thiểu | Trạng thái stub |
|-----|------------------|-----------------|
| HOME | ROE, Z, CF đáy, DSO%, CERT, DSCR | **live stub** · view-vm PASS |
| CFO-01 | #25/#30 (+#234) | DuPont+ROIC live · view-vm PASS |
| CFO-02 | #257-UI + #399/#128/#397 | **Z + covenant live** · view-vm PASS |
| CF-02 | UI forecast | lock live · view-vm PASS |
| APAR-01 | #17 | aging live · view-vm PASS |
| DATA/GOV | UI intake/CERT | live · view-vm PASS |
| FORM | library | func evaluate sẵn |

> **VERIFY 2026-07-31:** `npm run uk -- test --view-vm --filter home001,cfo001,cfo002,data006,gov001,cf002,apar001` → 7/7 PASS. NỢ: #97 CCC · SET-CFO · CFO-03/04 (ADR).
>
> **VERIFY 2026-08-01 (wave FE+BE):** toàn bộ `--view-vm` **45/45 PASS** · `:func.app:test` 12 test PASS.
> Siết stub: #12 Quick không mượn #11 · Explain không trả nhầm #30 cho #17/#19/#97/#399 · ngưỡng covenant + DSO + ngưỡng tiền CF lấy từ InsightStore · CTA HOME một nguồn quy tắc. Chi tiết: [ADR-BLOCKED-NODES §Wave 2026-08-01](../agents/projects/financial-app/ADR-BLOCKED-NODES.md).


---

*Cập nhật file này mỗi khi thêm KPI insight. Đồng bộ `formulas-map.md` §2–§3 §8.*
