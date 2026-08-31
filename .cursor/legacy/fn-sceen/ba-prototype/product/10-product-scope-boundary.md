# 10 — Product Scope Boundary (MVP / Phase 2 / Out)

> **SSOT phạm vi sản phẩm.** Mọi epic/màn mới phải đối chiếu file này trước khi BA OK.  
> **Định vị cốt lõi:** **CFO Decision Analytics & Financial Insight (Việt Nam)** — phân tích và ra quyết định.  
> **Không phải:** phần mềm hỗ trợ thao tác hàng ngày của nhân viên kế toán (sổ sách / hạch toán / đối chiếu như sản phẩm chính).

| | |
|--|--|
| **Phiên bản** | **1.3** |
| **Ngày** | 15/07/2026 |
| **Sản phẩm** | Phân tích & Ra quyết định Tài chính Doanh nghiệp — VN |

---

## 0. Nguyên tắc định vị (bắt buộc đọc)

| Lớp | Vai trò trong sản phẩm | Ví dụ phân hệ |
|-----|------------------------|---------------|
| **Core (trọng tâm)** | Insight, mô hình, kịch bản, bảng×time-series đa kỳ | HOME, CFO, **TS**, FORM, CF, APAR |
| **Signal — DATA (first-class)** | Intake BCTC/NH/AR-AP/drivers/**bulk lịch sử**/readiness | DATA-01…**06**, SET-DATA |
| **Thin ops** | **Đã cắt UI** — không mặc định | — |
| **Out** | Nhật ký, bank rec workstation, CoA, khóa sổ kiểu FI | ACC/EXP full |

```text
Quyết định (CFO/GD)
        ↑
   Mô hình & KPI (#1–510, scenario, alert)
        ↑
   Time-series & snapshot
        ↑
   Dữ liệu tín hiệu: Import BCTC/NH/AR-AP  (+ nhập tay tối thiểu)
        ↑
   Hệ thống kế toán / ngân hàng / HĐĐT bên ngoài  ← ưu tiên
```

**Hệ quả thiết kế UI:** màn Core phải “đáng tiền demo”; màn ACC/EXP chỉ đủ để có số — ưu tiên **chế độ B (import)** hơn xây workspace kế toán viên.

---

## 1. Tuyên bố sản phẩm (1 đoạn)

Sản phẩm giúp **CFO, Ban giám đốc và KTT (vai trò phân tích)** hiểu sức khỏe tài chính, thanh khoản, vốn lưu động, rủi ro (Z/covenant), chi phí vốn và phương án đầu tư/what-if — dựa trên **Ross / thư viện `#1–510`**, dữ liệu Việt Nam (VAS/BCTC, thị trường, ngành).  

Sản phẩm **không** nhằm thay thế công cụ hạch toán hàng ngày của KT viên; dữ liệu sổ sách **ưu tiên lấy từ phần mềm kế toán / file BCTC / feed ngân hàng** sẵn có.

---

## 2. Persona — ai là khách hàng chính?

| Persona | Mức độ | Mục tiêu trong sản phẩm |
|---------|--------|-------------------------|
| **CFO** | ★ Primary | Dupont, Z, NPV/WACC, dự báo tiền, what-if, covenant, command |
| **GD / TGĐ** | ★ Primary (consume) | HOME insight + cảnh báo quyết định |
| **KTT** | ◆ Secondary | Cấu hình kỳ/TT, xác nhận số liệu import, hạn mức chiến lược |
| **KT viên** | ◦ Minimal / không phải user chính | Không thiết kế journey “làm sổ mỗi ngày” |
| **NV vận hành** | ◦ Optional | EXP chỉ nếu client cần vòng duyệt chi phục vụ kiểm soát quyết định |
| **QTV** | ◆ | Setting hệ thống |

---

## 3. In scope — MVP (Phase 1) — xếp theo độ ưu tiên sản phẩm

### 3.1 Core — Phân tích & quyết định (bắt buộc)

| Capability | Phân hệ | Ghi chú |
|------------|---------|---------|
| CFO Decision pack | CFO-01…04, SET-CFO-* | Dupont/Z/NPV/WACC/Command — **RANGE đa kỳ mặc định** |
| Multi-period workspace | HOME-00 (`#home00-multiseries/-matrix/-compare2`) | Bảng metric×kỳ, YoY/TTM/CAGR — TS giải thể 19/07/2026, chuyển vào HOME-00, xem [09](../../financial-screens/TS/README.md) (hồ sơ lịch sử) |
| Formula intelligence | FORM | Catalog `#CT`, evaluate, **evaluate-range** |
| Liquidity decision | CF-01…03 | Forecast & gap; horizon D/W + B03 5Y |
| Working capital insight | APAR-01/02 | Aging + **DSO/DPO 24M** |
| Executive hub | HOME-00 | KPI + spark/bảng 12M + alert |
| Market & industry | SET-CFO + SET-MKT/IND | Rf, ERP, β, peer (P1 official) |
| Localization đọc số VN | SYS-* | TT, thuế model, format |

### 3.2 Signal — Phân hệ DATA (bắt buộc, đặc tả riêng)

Không gộp “import” vào CFO. Phải có đủ:

- MAIN-DATA-01 Ma trận sẵn sàng pack × nguồn (+ tab lịch sử / lỗ kỳ)  
- MAIN-DATA-02 BCTC · 03 NH · 04 AR/AP · 05 Drivers · **06 Nạp lịch sử đa kỳ**  
- SET-DATA-01/02/03  
- Schemas + samples (kể cả `bctc_history_*.json`) trong `ba-prototype/mock/`  
- Rule UI: [`00-quy-tac-bang-time-series-da-ky.md`](../../financial-screens/00-quy-tac-bang-time-series-da-ky.md)

| Capability | Cách làm |
|------------|----------|
| BCTC B01/B02/B03 | DATA-02 import một kỳ |
| BCTC nhiều kỳ | **DATA-06** bulk `periods[]` |
| Số dư & GD NH | DATA-03 |
| Open AR/AP | DATA-04 |
| Vay / định kỳ | DATA-05 |
| Thị trường / ngành | SET-CFO / SET-MKT / SET-IND (chứng nhận qua DATA-01) |

### 3.3 Thin ops

**Đã cắt khỏi đặc tả UI v3.0** (EXP, ACC workstation, HĐĐT, nhắc nợ).  
Nếu khách hàng sau này yêu cầu — mở lại scope tường minh, không mặc định.

---

## 4. Chế độ triển khai (cập nhật ưu tiên)

| Chế độ | Mô tả | Khuyến nghị |
|--------|-------|-------------|
| **B — Analytics-first (mặc định)** | Import BCTC/AR/AP/NH; product = insight + quyết định | ★ Chọn mặc định |
| **A — Ops-lite kèm theo** | Thêm EXP/ACC mỏng khi thiếu hệ thống nguồn | Chỉ khi khách bắt buộc |
| Full bookkeeping | Sổ chính thay KT | **Out** — không định vị |

---

## 5. Phase 1.1 (cùng DNA phân tích)

| Hạng mục | Vì sao (quyết định) |
|----------|---------------------|
| Loan schedule + payroll stub | Forecast CF tin cậy hơn → quyết định thiếu hụt |
| SET-MKT lịch sử + stale warning | WACC/NPV không “số chết” |
| SET-IND peer | Quyết định tương đối ngành |
| Scenario packs / stress nhẹ | CFO-04 + CF-02 |
| Lineage “Explain this number” | Tin số trước khi quyết định |

*(Audit đầy đủ chứng từ ops chỉ bắt buộc nếu Thin ops được bật.)*

---

## 6. Phase 2 — Mở rộng **đúng hướng analytical**

| Ưu tiên Phase 2 (analysis) | Không ưu tiên (ops kế toán) |
|----------------------------|-----------------------------|
| Driver-based FP&A, board pack | PO / 3-way match / TSCĐ / kho như sản phẩm chính |
| Peer/benchmark enrichment | Tờ khai thuế thay thế đại lý |
| Credit analytics nâng cao | Workspace KT full |
| Monte Carlo / simulation productized | Hạch toán chi tiết đa sổ |
| Multi-entity **consolidation analytics** | Intercompany booking ops |

Module ops (PUR/INV/FA/TAX filing) chỉ mở nếu chiến lược sản phẩm đổi — phải **sửa lại** file scope này và định vị.

---

## 7. Out of scope (nhấn mạnh)

- Sản phẩm **hỗ trợ nhân viên kế toán** làm việc hàng ngày (nhập chứng từ hàng loạt, đối chiếu NH như core job)  
- Thay thế MISA / Fast / SAP FI /Oracle Financials cho sổ sách  
- PO, kho, TSCĐ, CRM bán hàng như module chính  
- Core banking  

Vẫn **Out** các mục trước đây: HRIS full, WMS, nộp thuế tự động thay thế tư vấn thuế, v.v.

---

## 8. Ma trận quyết định sprint

| Câu hỏi | Làm trong Core MVP? |
|---------|---------------------|
| CFO/GD dùng để **quyết định** trong 30–60s? | Có → ưu tiên |
| Chỉ phục vụ KT ghi sổ mỗi ngày? | Không → Out hoặc Thin tối đa |
| Có thể **import** thay vì build màn nhập? | Prefer import |
| Gắn `#CT` Ross / scenario / alert? | Có → Core |

---

## 9. Hệ quả với đặc tả màn `financial-screens` (v3.2 → portfolio v1.7)

| Nhóm | Trạng thái |
|------|------------|
| HOME, CFO-01…03, CF-02, APAR, FORM-01, **GOV-01 (+G5 wizard)**, DATA-01/02/04/06, UI-* | **Core Keep** |
| CFO-04, CF-01/03, TS-01, SET-CFO | **Keep + Thin** (xem `_GAP-REVIEW` §3) |
| TS-03, SET-SYS-03, SET-FORM-02 | **Merge** vào màn cha |
| TS-02, FORM-02, SET-DATA hub | **Thin / Defer UI sprawl** |
| SET-MKT/IND, GOV-02 folder | **Defer P2** — stub SET-CFO-01 / **wizard đã có trên GOV-01** |
| Tích hợp hệ thống lớn (PMKT/NH/…) | **G11** — [`14-integrations`](./14-integrations.md) §7 |
| DATA (gồm DATA-06) | **Signal — bắt buộc** |
| EXP, ACC, SET-SYS-06, SET-APAR-02 | **Đã xóa** |

SSOT quyết định màn: [`screens/_GAP-REVIEW.md`](../../financial-screens/screens/_GAP-REVIEW.md) **v1.8**.

Wireframe ops không còn trong catalog UI active.

**Sau mỗi sửa scope/màn:** chạy [`../00-quy-tac-danh-gia-lai-ba.md`](../00-quy-tac-danh-gia-lai-ba.md) → cập nhật [`../99-danh-gia-san-sang.md`](../99-danh-gia-san-sang.md).

---

## 10. Tiêu chí chấp nhận phạm vi

- [ ] PO + CFO sponsor xác nhận §0–§1 (định vị analytical)  
- [ ] Chọn **B mặc định** hoặc biện minh A  
- [ ] Backlog sprint sắp theo Core trước Thin ops  
- [ ] Không mở epic “làm sổ cho KT” trước khi Core CFO+FORM+forecast đạt UAT  

---

## 11. Liên kết

| Tài liệu | Vai trò |
|----------|---------|
| [11-domain-model.md](./11-domain-model.md) | Entity — signal vs decision |
| [14-integrations.md](./14-integrations.md) | Import-first |
| [15-r2r-bctc-and-phase2-modules.md](./15-r2r-bctc-and-phase2-modules.md) | BCTC là tín hiệu |
| [99-danh-gia-san-sang.md](../99-danh-gia-san-sang.md) | Đánh giá lại theo định vị mới |
| [`financial-screens`](../../financial-screens/README.md) | UI — phân lớp Core/Signal/Thin |
