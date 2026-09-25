---
name: rules-09-decision-spine
description: >-
  09.03 — Decision Spine. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 09.03 — Decision Spine

## Mục lục (§1…§3)

1. [17-dinh-vi-decision-analytics](#17-dinh-vi-decision-analytics)
2. [18-risk-intelligence-vn-spine](#18-risk-intelligence-vn-spine)
3. [19-decision-graph-vn](#19-decision-graph-vn)

## §1 17-dinh-vi-decision-analytics

# 17 — Định vị sản phẩm: Decision Analytics (không phải Kế toán vận hành)

> **2026-07-24:** Định vị nghiệp vụ **đang chuyển** sang SSOT mới  
> Living law: **this** [`SKILL.md`](./SKILL.md) §2–§3 (Risk Intelligence spine + Decision Graph).  
> Legacy filenames `18-risk-intelligence-vn-spine.md` / `19-decision-graph-vn.md` = **merged here** — không mở file lẻ.  
> Product BA: [`../SKILL.md`](../SKILL.md) · Router Lane **B**.
> File 17 **giữ làm lịch sử** thông điệp “không làm sổ / SoI”. Roadmap cũ gỡ — dùng [DECISION-PACK-P0-P1.md](../../../fn-sceen/DECISION-PACK-P0-P1.md) (not law).

---

## Một câu

**Chúng ta bán khả năng phân tích và ra quyết định tài chính (CFO/BGĐ), không bán phần mềm làm sổ cho nhân viên kế toán.**

*(Bổ sung theo spine 18: trọng tâm = rủi ro & vận hành đa kỳ + truyền dẫn chính sách VN, không chỉ pack Ross/Dupont.)*

---

## Đối chiếu

| | Sản phẩm kế toán vận hành | **Sản phẩm của chúng ta** |
|--|---------------------------|---------------------------|
| User chính | KT, KTT thao tác | **CFO, GD**, KTT phân tích |
| Job hàng ngày | Nhập CT, đối chiếu, khóa sổ | Đọc insight, scenario, quyết định |
| Giá trị | Tuân thủ & sổ đúng | **Quyết định đúng hơn / sớm hơn** |
| Nguồn số | Tự tạo trong app | **Import / tích hợp** ưu tiên |
| Đối thủ tư duy | MISA, Fast, SAP FI | Cubeware/Board/Anaplan-ish + CFO pack + Ross localized |
| ACC/EXP trong suite | Core | Signal hoặc Thin ops tùy chọn |

---

## Màn hình “đáng tiền”

1. HOME decision hub  
2. CFO Dupont / Z / NPV / Command  
3. FORM `#CT` + WACC/params  
4. CF-02 forecast & liquidity gap  
5. APAR aging & DSO/DPO insight  

---

## Không tối ưu công sức vào

- Grid nhật ký kế toán hoàn hảo  
- Bank rec 2 cột như sản phẩm chính  
- OCR hóa đơn quy trình KT dày  
- CoA editor phức tạp  

*(Giữ stub/import đủ để model có số.)*

---

## Prototype & sprint nên đảo ưu tiên

```
P0  SYS đọc số (TT, thuế model, locale) + import BCTC stub
P1  FORM + SET-CFO (WACC) + fixture BCTC
P2  CFO-01 Dupont + CFO-02 Z
P3  CFO-03 NPV
P4  CF-02 forecast (+ CF-01 viewer)
P5  APAR insight (DSO/aging)
P6  HOME hub + covenant alerts
P7  CFO-04 Command
P8  Thin ops EXP (optional)
P9  ACC chỉ nếu chế độ A
```

Playbook P0–P10 kiểu “ops trước” trong README prototype dùng khi demo full suite; **product backlog** theo thứ tự trên.

## §2 18-risk-intelligence-vn-spine

# 18 — Spine BA: Risk Intelligence Doanh nghiệp Việt Nam

> **SSOT định vị mới (Phase 0 — 2026-07-24).**  
> File này **không xóa** [17-dinh-vi-decision-analytics.md](./17-dinh-vi-decision-analytics.md) — 17 giữ lịch sử “Decision Analytics / không làm sổ”.  
> Mọi thiết kế nghiệp vụ mới đối chiếu **file này trước**, rồi mới tới product/10 và catalog.  
> Roadmap: [`DECISION-PACK-P0-P1.md`](../../../fn-sceen/DECISION-PACK-P0-P1.md).

---

## 1. Một câu

**Sản phẩm là nền tảng phân tích rủi ro & vận hành DN theo chuỗi thời gian cho người Việt:** thu thập tín hiệu (BCTC, vận hành, thị trường, **luật & chính sách chỉ huy**), chạy time-series, để nhà phân tích / CFO / chủ DN thấy DN đang chạy thế nào, nợ–đòn bẩy–vỡ nợ đâu, chính sách vĩ mô đang đụng chỗ nào, và danh mục / dự án nào cần giữ hay đảo — **không** thay phần mềm sổ kế toán.

---

## 2. Vì sao tồn tại (khoảng trống thị trường)

| Có sẵn ở VN | Còn thiếu |
|-------------|-----------|
| Phần mềm sổ (MISA/Fast/…) | Lớp **phân tích rủi ro** & sức khỏe đa kỳ |
| Excel rời + cảm tính | Kho tín hiệu thống nhất + explain |
| Tin vĩ mô / văn bản luật rời | **Truyền dẫn chính sách chỉ huy → DN** |
| Báo cáo một kỳ | Time-series + radar rủi ro sớm |

VN **không** vận hành như thị trường tự do Mỹ: tín hiệu gốc thường là nghị quyết / kế hoạch / room tín dụng / ưu đãi / đầu tư công / phép — không chỉ Fed → giá tài sản. Module luật–chính sách phải model **trên → dưới**.

---

## 3. Ba vòng nhìn (output người phân tích)

| Vòng | Tên | Câu trả lời |
|------|-----|-------------|
| 1 | **Operating Pulse** | DN đang chạy nóng / ổn / chậm ở đâu? |
| 2 | **Risk Radar** | Chỗ nào có thể gãy (tiền, đòn bẩy, vỡ nợ, WC, tập trung)? |
| 3 | **Transmission + Portfolio** | Chính sách/vĩ mô đụng đâu? Danh mục/dự án Keep–Trim–Exit? |

Tránh một “điểm rủi ro tổng” che mất chỗ gãy. Mỗi đèn radar → drill chuỗi thời gian + nguồn + độ tin.

---

## 4. Tám họ rủi ro (mọi công cụ cắm vào đây)

| Mã | Họ | Ưu tiên dựng |
|----|-----|----------------|
| R1 | Thanh khoản | P0–P3 |
| R2 | Đòn bẩy & cấu trúc vốn | P3–P5 |
| R3 | Vỡ nợ / distress | P3–P5 |
| R4 | Vốn lưu động & tập trung | P0–P3 |
| R5 | Lãi suất & chi phí vốn (kể cả room tín dụng) | P5–P6 |
| R6 | FX / ngoại tệ | P5–P6 |
| R7 | Truyền dẫn **chính sách chỉ huy** → DN | P6 |
| R8 | Đảo danh mục / dự án | P7 |

Thêm công cụ = đào sâu trong họ, không mở menu mới lung tung.

---

## 5. Input Hub — gói tín hiệu (time-series first)

| Gói | Nội dung | Ghi chú |
|-----|----------|---------|
| **G0** | Luật & chính sách VN (hạng 1) | Tầng VB, kênh A–F, hiệu lực, độ trễ, độ chắc |
| G1 | Vĩ mô số (GDP, CPI, lãi, tín dụng nền…) | Phụ sau G0 khi xung đột diễn giải |
| G2 | Ngành | Khi có dữ liệu; không giả median |
| G3 | Thị trường vốn / FX | Rf, lãi vay thực, tỷ giá quản lý |
| G4 | BCTC DN đa kỳ | Nền bắt buộc |
| G5 | Vận hành: AR/AP/NH/vay | Nền bắt buộc |
| G6 | Ngân sách / kế hoạch nội bộ | **In** cho chiến lược (Plan vs Actual) |

Mọi số gắn `periodId`. Actual / Forecast / Budget / Policy-event tách nhãn. Chưa CERT → không lên board mặc định.

---

## 6. Năm câu hỏi quyết định (neo thẻ hành động)

1. Đủ tiền / thanh khoản tới đâu?  
2. Sức khỏe TC đang tốt lên hay xấu đi?  
3. Vốn lưu động có nuốt tăng trưởng không?  
4. Nên đầu tư / giữ / dừng gì?  
5. Rủi ro nào đang lớn dần (nợ, lãi, FX, chính sách, tập trung)?  

Thẻ chiến lược = rule-based + bằng chứng chuỗi (AI chỉ diễn giải sau).

---

## 7. In / Out (tinh thần — chi tiết vẫn đối chiếu product/10)

**In (xương):** Input Hub G0–G6 · Pulse · Radar R1–R4 trước · truyền dẫn chính sách VN · Plan vs Actual mỏng · đảo danh mục khung · công cụ tỷ số/distress có explain.

**Out / sau:** Workstation sổ KT · thay MISA · full Basel/IFRS9 NH · Monte Carlo/VaR sớm · SIIF outbound (explore riêng) · 510 CT làm KPI mặc định.

**Ross / FORM:** Thư viện tham chiếu — **không** phải định vị sản phẩm.

---

## 8. Hai thang đánh giá (thay một điểm ~5/5)

| Thang | Ý nghĩa | Kỳ vọng hiện tại (2026-07-24) |
|-------|---------|--------------------------------|
| A. Tầm nhìn / khoảng trống | Ý tưởng đúng thị trường VN thiếu tool | **Cao** |
| B. Độ đúng nghiệp vụ VN + tin cậy mô hình | Pháp lý, schema, radar, policy | **Trung bình — đang sửa theo roadmap** |

Không dùng điểm “Decision Analytics 4,97/5” làm chứng nhận sẵn sàng thị trường.

---

## 9. Persona

| Vai | Vai trò |
|-----|---------|
| Chủ DN / GD | Consume Pulse + Radar + 3 việc ưu tiên |
| CFO / người phân tích TC | Primary — đào sâu họ rủi ro + chính sách |
| KTT | Secondary — chất lượng số, CERT, map BCTC |
| KT viên | Không phải user chính (SoR ngoài) |

---

## 10. Đọc tiếp

0. [`DECISION-PACK-P0-P1.md`](../../../fn-sceen/DECISION-PACK-P0-P1.md) — phase / priority product  
1. **[§3 decision graph](#19-decision-graph-vn) — Decision Graph SSOT (đơn vị thiết kế = quyết định, không phải màn)**  
2. [10-product-scope-boundary.md](./10-product-scope-boundary.md) — sẽ cập nhật dần theo roadmap  
3. Canvas: `vn-decision-graph.canvas.tsx` · Risk Intelligence map · VN directed macro policy  
4. **Catalog 46 vs spine:** [`../CATALOG_46_REEVAL_RISK_INTELLIGENCE.md`](../CATALOG_46_REEVAL_RISK_INTELLIGENCE.md) — 46 màn = viewport trên Decision Graph

## §3 19-decision-graph-vn

# 19 — Decision Graph SSOT: Tài chính cho người Việt

> **Ngày:** 2026-07-25  
> **Vai trò:** Đơn vị thiết kế cốt lõi **không còn là Module/Màn hình** — mà là **Đồ thị quyết định (Decision Graph)**.  
> **Đối chiếu:** [§2 spine](#18-risk-intelligence-vn-spine) (vẫn đúng tầm nhìn sản phẩm) · Catalog 46 = **góc nhìn UI** trên đồ thị này.  
> **Nguyên tắc:** Quyết định → Thông tin → Phân tích → Lập luận → Độ tin → Hành động. UI luôn là lớp cuối.

---

## 0. Một câu (định vị nghiên cứu)

**Bloomberg sinh ra cho thị trường vốn đã định hình.**  
**Hệ này sinh ra để hiểu người Việt đang quyết định tiền bạc như thế nào** — trong nền kinh tế chịu **chính sách chỉ huy / điều hành** mạnh — rồi mới dựng công cụ hỗ trợ quyết định đó.

Không hỏi: “Màn nào cần làm?”  
Hỏi: **“Quyết định nào đang thiếu chỗ đứng?”**

---

## 1. Người Việt ra quyết định tài chính thế nào? (giả thuyết nghiên cứu)

### 1.1 Khác Mỹ / Bloomberg ở đâu

| Giả định Mỹ–Thị trường vốn | Thực tế VN (cần kiểm chứng liên tục) |
|----------------------------|--------------------------------------|
| Giá tài sản phản ánh thông tin công khai nhanh | Thông tin **phân mảnh**; tín hiệu mạnh thường là **VB / nghị quyết / room / phép** |
| Nhà đầu tư tổ chức + mô hình DCF/multiples chuẩn | NĐT/CFO SME: **tiền mặt + quan hệ TCTD + hạn mức + lịch trả** nặng hơn “định giá thị trường” |
| Credit = PD/LGD/ECL bank-grade | Tín dụng DN: **TSBĐ, quan hệ, ngành ưu tiên/hạn chế, room** |
| Macro = Fed / rates / CPI | Macro = **điều hành lãi, tỷ giá quản lý, đầu tư công, thuế, đất, giấy phép** |
| Decision unit = ticker / portfolio | Decision unit = **DN + ngân hàng + ngành + chính sách** cùng lúc |

### 1.2 Năm kiểu quyết định phổ biến (persona-cross)

| Mã | Quyết định (câu hỏi người dùng) | Ai hỏi nhiều nhất |
|----|----------------------------------|-------------------|
| **D1** | Tuần/tháng này **đủ tiền trả** không? | Chủ DN, CFO, KTT |
| **D2** | **Sức khỏe** đang tốt lên hay xấu đi — có nên siết bán chịu / vay thêm? | CFO, chủ DN |
| **D3** | **Chính sách mới** đụng ngành/DN mình thế nào, trễ bao lâu? | CFO, NĐT, nghiên cứu |
| **D4** | **Xin / giữ hạn mức** NH có hợp lý không? NH sẽ nhìn gì? | CFO ↔ cán bộ tín dụng |
| **D5** | **Giữ / cắt / đảo** dự án–danh mục–khách hàng nào? | Chủ DN, NĐT, HĐQT |

Mọi module/UI phải gắn ≥1 trong D1–D5. Không gắn → ứng viên CUT.

### 1.3 Chuỗi lập luận VN (backbone đồ thị)

```text
Chính sách / điều hành (G0)
        │
        ▼
Phân bổ vốn & room (NH · đầu tư công · ưu đãi)
        │
        ▼
Ngành / cụm DN bị ảnh hưởng
        │
        ▼
DN cụ thể (doanh thu · WC · nợ)
        │
        ▼
BCTC + vận hành time-series (G4/G5)
        │
        ▼
Dòng tiền & khả năng trả nợ (R1–R3)
        │
        ▼
Định giá / EFN / Keep–Trim–Exit (mỏng trước)
        │
        ▼
Hành động + độ tin + kịch bản thay thế
```

**Không** bắt đầu từ BCTC rồi “gắn macro Mỹ”. BCTC là **nút giữa**, không phải gốc.

---

## 2. Decision Graph — đơn vị thiết kế

### 2.1 Định nghĩa

Một **Decision Graph (DG)** gồm:

| Thành phần | Ý nghĩa |
|------------|---------|
| **Decision node** | Câu hỏi quyết định (D1–D5 hoặc mở rộng) |
| **Evidence nodes** | Tín hiệu cần có (G0–G6, tỷ số, sự kiện) |
| **Inference edges** | “Vì A → suy ra B” (có độ tin / trễ / điều kiện) |
| **Action nodes** | Việc làm được (siết AR, xin HM, hoãn CAPEX…) |
| **Persona views** | Cùng đồ thị, khác góc nhìn (CEO vs NH vs NĐT) |
| **UI surfaces** | Màn hình = *viewport* lên đồ thị, không phải silo |

### 2.2 Năm đồ thị lõi (P0–P6)

#### DG-A · “Đủ tiền không?” (D1)

- **Evidence:** NH/quỹ (G5), forecast 13w, AP schedule, AR tập trung, covenant lãi/gốc  
- **Inference:** gap tuần → nguồn bù (thu AR / kéo DPO / rút HM / hoãn chi)  
- **Actions:** gọi KH top; đàm phán NCC; đề xuất giải ngân; khóa chi  
- **UI hiện có:** HOME Pulse tiền, CF-01, CF-02, APAR-02, DATA-03  
- **Gap spa:** explain viewport chưa port  
- **FIRDE C1:** [`../../../fn-screen/research/d1-liquidity-explain-firde.md`](../../../fn-screen/research/d1-liquidity-explain-firde.md) — Explain Graph + waterfall W+3; drawdown **ineligible** khi D3/D4 khóa; seed [`../../../fn-screen/research/d1-seed/`](../../../fn-screen/research/d1-seed/); quality FAIL min&lt;9

#### DG-B · “Sức khỏe & chỗ gãy” (D2)

- **Evidence:** Pulse đa kỳ, Radar R1–R4, Z″ SME, DSCR/ICR, CCC/DSO, PlanΔ  
- **Inference:** xu hướng xấu + tập trung KH + sát covenant → ưu tiên việc  
- **Actions:** siết bán chịu; trả nợ; what-if; chốt CERT trước khi tin board  
- **UI:** HOME, CFO-02, APAR-01, CFO-04, GOV-01  
- **Gap spa:** propagation edges chưa port (lamps còn gần như cô lập)  
- **FIRDE C1:** [`../../../fn-screen/research/d2-risk-propagation-firde.md`](../../../fn-screen/research/d2-risk-propagation-firde.md) — Propagation Graph R7→R5→R1; seed [`../../../fn-screen/research/d2-seed/`](../../../fn-screen/research/d2-seed/); **cấm** composite score; quality FAIL min&lt;9

#### DG-C · “Chính sách → DN” (D3) — **khác biệt cạnh tranh**

- **Evidence:** VB/NQ (G0), kênh A–F, trễ, độ chắc, ngành, room, thuế, đất, phép  
- **Inference:** sự kiện CS → ngành → DN trong ngành → DT/CF/nợ → định giá/hành động  
- **Actions:** cập nhật giả định vay; cảnh báo R5/R7; không dùng median ngành bịa  
- **UI mỏng:** HOME G0 teaser, DATA-01 Policy inbox  
- **Gap lớn:** chưa có **traverser** Decision Graph (click CS → danh sách DN/impact); chưa knowledge graph entity  
- **RKE Cycle 4:** [`../../../fn-screen/research/d3-policy-transmission-rke.md`](../../../fn-screen/research/d3-policy-transmission-rke.md) — design frozen; FAIL live CFO  
- **Live-field kit:** [`../../../fn-screen/research/live-field/`](../../../fn-screen/research/live-field/) (session-d3-cfo) — 0 sessions logged → spa cấm  
- Artifacts: [`../../../fn-screen/research/d3-seed/`](../../../fn-screen/research/d3-seed/)  





#### DG-D · “Xin / giữ hạn mức” (D4) — góc NH + CFO

- **Evidence:** dư nợ TCTD, room VB phía NH, covenant DN, TSBĐ (thiếu), EFN, Plan  
- **Inference:** NH nhìn tập trung + trả nợ + ngành ưu tiên; CFO nhìn headroom + G0 siết  
- **Actions:** đề xuất HM; trả nợ TCTD X; không đụng trần VB-11 như trần DN  
- **UI:** CFO-05, SET-CFO-03, CFO-02, CFO-08  
- **Gap:** persona **cán bộ tín dụng** chưa có view trong spa; checklist hồ sơ đang ở research seed  
- **FIRDE Cycle 1–3:** [`../../../fn-screen/research/d4-credit-limit-firde.md`](../../../fn-screen/research/d4-credit-limit-firde.md) — Dual-persona + CIC + surrogate; seed [`../../../fn-screen/research/d4-seed/`](../../../fn-screen/research/d4-seed/)  
- **Live-field kit:** [`../../../fn-screen/research/live-field/session-d4-dual.md`](../../../fn-screen/research/live-field/session-d4-dual.md) — 0 sessions → spa cấm · quality FAIL min&lt;9

#### DG-E · “Giữ / cắt / đảo” (D5)

- **Evidence:** LN–rủi ro–thanh khoản theo KH/dự án; shock CS; SGR/EFN  
- **Inference:** Keep / Trim / Exit / Hoãn  
- **Actions:** cắt top KH xấu; hoãn CAPEX; M&A (DEFER)  
- **UI:** CFO-04 what-if, CFO-08, CFO-03/06 DEFER  
- **Gap spa:** KTE chưa first-class  
- **FIRDE C1:** [`../../../fn-screen/research/d5-keep-trim-exit-firde.md`](../../../fn-screen/research/d5-keep-trim-exit-firde.md) — KTE Matrix; seed [`../../../fn-screen/research/d5-seed/`](../../../fn-screen/research/d5-seed/); Trim MegaBuild → D1 cover #1; quality FAIL min&lt;9

---

## 3. Map 46 màn → Decision Graph (không phải danh sách module)

| Quyết định | Màn = viewport | Vai trò trên đồ thị |
|------------|----------------|---------------------|
| D1 | CF-01, CF-02, CF-03, DATA-03, APAR-02 | Evidence + inference tiền |
| D2 | HOME, CFO-01, CFO-02, APAR-01, CFO-04, GOV-01 | Pulse/Radar + CERT |
| D3 | DATA-01 G0, HOME G0, (thiếu POL traverser) | Transmission — **cần dựng thêm** |
| D4 | CFO-05, SET-CFO-02/03, CFO-08 | Room / covenant / EFN |
| D5 | CFO-04, CFO-08, CFO-03/06/09 DEFER | Portfolio / dự án |
| Setting | SET-* | Tham số đồ thị, không phải quyết định |
| Tham chiếu | FORM-*, EXPLAIN | Cạnh Explain, không định vị SP |
| Explore | SIIF | Ngoài đồ thị DN nội địa |

**Phán quyết:** Catalog 46 là **kho năng lực**. Roadmap tiếp theo = **làm đầy cạnh còn thiếu trên DG-C và DG-E**, không thêm màn Ross.

---

## 4. Entity / Knowledge Graph (tối thiểu)

```text
PolicyEvent ──affects──► Industry
PolicyEvent ──channel──► CreditRoom | Tax | FX | PublicCapex | License | Land
Industry ──contains──► Enterprise
Enterprise ──has──► PeriodSnapshot (CERT)
PeriodSnapshot ──has──► Statement | AR | AP | Bank | Loan | Plan
Enterprise ──exposedTo──► PolicyEvent (lag, certainty)
Loan ──with──► BankCounterparty
RadarLamp ──supportedBy──► Evidence[]
Decision ──recommends──► Action (confidence, scenario)
```

AI native: mỗi cạnh suy luận có `because`, `confidence`, `lagMonths`, `alternatives[]`.

---

## 5. Phản biện persona (self-critique)

| Persona | Dùng được hôm nay? | Thiếu gì trên Decision Graph? |
|---------|-------------------|-------------------------------|
| **Chủ DN / CEO** | Có (HOME 60s) | Ín định ngôn ngữ “việc làm”; ít jargon Z″ |
| **CFO** | Có (drill R1–R5) | DG-C traverser; AI explain chuỗi CS→CF |
| **KTT** | Có (GOV/DATA) | Workflow CERT gắn “board chỉ đọc CERT” rõ hơn |
| **Cán bộ tín dụng NH** | Yếu | View D4 phía NH; TSBĐ; ngành ưu tiên |
| **NĐT** | Yếu–TB | Peer thật; định giá mỏng có disclaimer |
| **Nhà nghiên cứu / CS** | Yếu | DG-C đầy đủ; xuất chuỗi truyền dẫn |
| **Giảng viên** | TB | FORM tham chiếu OK; thiếu case crisis |

**Khủng hoảng:** Khi room siết + AR xấu đồng thời — hệ phải **cấm** kịch bản “vay thêm dễ” (đã có G0 teaser) và buộc đi DG-A + DG-D cùng lúc.

---

## 6. Học thế giới (hiểu, không copy)

| Nguồn | Triết lý lấy | Không lấy |
|-------|--------------|-----------|
| Bloomberg/FactSet | Time-series + terminal workflow | Giả định thị trường vốn Mỹ |
| OpenBB | Provider / schema trước UI | Universe CK toàn cầu làm mặc định |
| MSME distress tools | Ít tỷ số bank-grade + xu hướng | Điểm hộp đen 0–100 |
| FP&A (Burnless/openfpa) | Plan vs Actual mỏng | EPM tập đoàn nặng |
| Credit/IFRS9 research | Explain PD/SICR | Full Basel cho SME mặc định |
| Decision intelligence / KG | Cạnh suy luận có explain | UI dashboard-first |

---

## 7. Vòng nghiên cứu tiếp (recursive — chưa dừng vì UI đẹp)

1. **Phỏng vấn giả định:** 5 quyết định D1–D5 có đủ cho SME sản xuất VN không? (thêm D6 thuế/BHXH/tuân thủ?)  
2. **DG-C prototype:** 1 PolicyEvent thật → 1 ngành → 3 DN demo → impact CF/nợ (wireframe + entity).  
3. **DG-D bank view:** checklist hồ sơ tín dụng VN (không copy Basel slide).  
4. **Crisis playbook:** siết tín dụng 2011-like / COVID-like — đồ thị nào gãy trước?  
5. **Cấm thêm màn** trừ khi gắn Decision node mới có bằng chứng người dùng.

---

## 8. Stop condition (theo prompt Recursive Ultimate)

**Không dừng** vì spa.html nhìn ổn.  
**Chỉ tạm dừng một vòng** khi:

- Mọi màn Core map được vào D1–D5 / DG-A…E, **và**  
- Gap DG-C (Policy→DN traverser) có spec + prototype mỏng, **và**  
- Phản biện 5 persona còn lỗ hổng đã ghi nhận (không giả vờ xong).

Trạng thái 2026-07-25: **UI Wave A–D xong như viewport**; **Decision Graph SSOT mới mở** — đây mới là xương nghiên cứu “Tài chính cho người Việt”.

---

## 9. Đọc tiếp

- Spine sản phẩm: [§2 spine](#18-risk-intelligence-vn-spine)  
- Catalog UI: [`../CATALOG_46_REEVAL_RISK_INTELLIGENCE.md`](../CATALOG_46_REEVAL_RISK_INTELLIGENCE.md)  
- Roadmap / priority: [`DECISION-PACK-P0-P1.md`](../../../fn-sceen/DECISION-PACK-P0-P1.md)  
- Canvas: `canvases/vn-decision-graph.canvas.tsx`  
- **Research before UI:** [`rules/08-validation/06_agent-skills/05_firde/SKILL.md`](../../../08-validation/06_agent-skills/05_firde/SKILL.md) · memos [`../../../fn-screen/research/`](../../../fn-screen/research/) · Gate [`.claude/rules/08-validation/01_gate/SKILL.md`](../../../08-validation/01_gate/SKILL.md)  
  (legacy name `vn-fi-recursive-research` was removed — use `firde`)
