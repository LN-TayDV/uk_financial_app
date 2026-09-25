---
name: rules-08-reference-ux
description: >-
  08.02 — Reference UX & IA. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 08.02 — Reference UX & IA

## Mục lục (§1…§5)

1. [Reference UX](#reference-ux)
2. [Focus Pattern](#focus-pattern)
3. [IA Placement](#ia-placement)
4. [Screen Role Map](#screen-role-map)
5. [Dashboard Screen Template](#dashboard-screen-template)

## §1 Reference UX

# SPA Reference UX — chuẩn triển khai (MAIN-CF-01)

**Document:** `SPA-REFERENCE-UX.md`  
**Path:** `.claude/rules/08-validation/SPA-REFERENCE-UX.md`  
**Authority:** FINAL-CONSTITUTION · Focus Pattern · Screen Template §0 · Role Map  
**Reference screen (ý tưởng UX):** `MAIN-CF-01` — Tiền & thanh khoản  
**SSOT markup:** `_src/screens/MAIN-CF-01/section.html`  
**Date:** 2026-07-25  

> **Chốt của product owner:** CF-01 chưa hoàn hảo về dữ liệu/polish, nhưng **ngữ pháp UX/UI đã đủ tốt** để làm chuẩn cho mọi màn mới.  
> Mục tiêu doc này: **triển khai được** và **phát triển ý tưởng** trên cùng một xương — không mỗi màn một layout.

---

## 1. Vì sao CF-01 là chuẩn

Người dùng học đọc theo thứ tự cố định:

```
(1) Đang trả lời câu hỏi gì?     → dd-header
(2) Đang đứng ở đâu (đo được)?   → dd-position (bảng 5 cột)
(3) Việc cần làm / thử gì?       → fd-primary-focus + 1 nút chính
(4) Kiểm chứng / đào sâu         → trend · tabs · table‖chart (support)
(5) Thử giả định                 → modal Sim (không phá L1)
```

Đó là **ý tưởng UX** cần nhân bản. Số liệu, chart, copy có thể cải thiện sau — **không** đổi xương khi thêm màn.

**R17 — Main đơn giản:** L1 chỉ (1)(2)(3) + tối đa **một** trend (`data-fd-l1="keep"`).  
(4)(5) evidence / kịch bản / bảng dài → modal **Số kiểm chứng** / **Thử** (`data-fd-park`).

---

## 2. Xương L1 (decision) — copy cấu trúc, đổi nội dung

```html
<section class="screen-section" id="MAIN-XX" data-dd-role="decision">
  <header class="topbar">
    <div class="crumbs"><strong>…DN…</strong> · Nhóm → Tên màn</div>
    <div class="right">
      <a class="badge badge-muted" href="#SET-SYS-05">Kỳ ✎</a>
      <span class="badge badge-cert">Minh họa</span>
      <span>Persona</span>
    </div>
  </header>

  <main class="content">
    <!-- (1) CÂU HỎI -->
    <header class="dd-header">
      <p class="dd-header__kicker">Câu hỏi đang xem</p>
      <h1>…một câu hỏi kinh doanh VN…</h1>
      <div class="dd-header__meta">
        <span>Kỳ dữ liệu: <strong>…</strong></span>
        <span>Phạm vi: <strong>…</strong></span>
        <span>Nguồn: <strong>… (minh họa)</strong></span>
      </div>
    </header>

    <!-- (2)+(3) VỊ THẾ + VIỆC CẦN LÀM -->
    <section class="dd-section" aria-label="Tình hình hiện tại">
      <h2 class="dd-section__title">…tình hình … hiện tại</h2>
      <div class="table-wrap">
        <table class="dd-position dd-position--focus">
          <thead>
            <tr>
              <th>Chỉ số</th><th>Giá trị</th><th>Ngưỡng</th>
              <th>Khoảng lệch</th><th>Trạng thái</th>
            </tr>
          </thead>
          <tbody><!-- 3–6 dòng đo được --></tbody>
        </table>
      </div>
      <aside class="fd-primary-focus" aria-label="Việc cần làm">
        <p class="fd-primary-focus__belong">Việc cần làm</p>
        <h3 class="fd-primary-focus__title">…một câu hành động…</h3>
        <p class="fd-primary-focus__body">…lý do ngắn…</p>
        <div class="fd-primary-focus__actions">
          <!-- Chỉ nút việc trên màn / mở modal — không href="#MAIN-…" -->
          <button type="button" class="btn btn-primary" data-fd-open-sim>Thử …</button>
          <button type="button" class="btn" data-fd-result>Kết quả</button>
          <button type="button" class="btn" data-fd-guide>Hướng dẫn</button>
        </div>
      </aside>
    </section>

    <!-- (4a) TREND — có thời gian thì có; park support OK -->
    <section class="dd-section" aria-label="Xu hướng" data-fd-park="support">
      <h2 class="dd-section__title">…đổi thế nào theo kỳ?</h2>
      <p class="fd-chart-caption">… (đơn vị)</p>
      <div class="chart-box"><div class="chart-host" id="ech-…"></div></div>
      <!-- Bảng cùng model với chart — bắt buộc nếu có chart trên L1 hoặc trong support -->
    </section>

    <!-- (5) SIM — panel ẩn, mở bằng data-fd-open-sim -->
    <section class="dd-sim" hidden
      data-fd-sim-panel
      data-fd-sim-title="Thử …"
      data-fd-sim-cta="Mở mô phỏng">
      <!-- controls + dd-impact Before/After/Δ + nghĩa nghiệp vụ -->
    </section>

    <!-- (4b) BẰNG CHỨNG — tabs = pack số cùng việc -->
    <h2 class="dd-section__title">Chi tiết &amp; bằng chứng</h2>
    <div class="tabs">…</div>
    <div class="panel show">
      <div class="fd-board-stack" data-fd-board="table-charts">
        <div class="fd-board-stack__table">…table…</div>
        <div class="fd-board-stack__charts">…chart cùng model…</div>
      </div>
    </div>

    <div class="ri-meta-row">Kỳ · Nguồn · Thời điểm số</div>
  </main>
</section>
```

**Không copy nguyên file CF-01** (có nợ KPI wall / số 0 dài / hash trong sim). Copy **xương §2**, rồi điền domain.

---

## 3. Ngữ pháp UX (bắt buộc giữ)

| # | Luật từ CF-01 | Triển khai |
|---|----------------|------------|
| 1 | Một câu hỏi / một màn | `dd-header h1` — không tiêu đề menu |
| 2 | Đo trước, kết luận sau | `dd-position` trước `fd-primary-focus` |
| 3 | Một CTA chính rõ việc | 1 `btn-primary` trong focus (thường mở Sim) |
| 4 | Thử giả định không phá L1 | `data-fd-open-sim` → modal; panel `data-fd-sim-panel` |
| 5 | Chart kiểm chứng bảng | Cùng model · caption · legend · đơn vị |
| 6 | Tab = pack bằng chứng | Tài khoản / nhóm / kỳ — **không** đổi màn |
| 7 | Table‖chart khi đào sâu | **Trái–phải 50/50** (`fd-viz-pair` / `fd-board-stack`) — **không** xếp trên–dưới khi ≥640px |
| 8 | Tiền đọc được | `FdMoney` / tỷ·triệu — tránh hàng chục số 0 trên L1 |
| 9 | Minh họa trung thực | `badge-cert` Minh họa · không “đã duyệt” |
| 10 | Sang màn khác = menu trái | Không CTA `href="#MAIN-…"` trên hàng nút L1 |
| 11 | ≥2 table trên **màn hoặc modal** (table · table‖chart · chart) | **tab-nav ‖ content** `.fd-vtable` (R21); content pair = table‖chart 50/50 (R4); không stack |
| 12 | Table/grid trong modal | **Rows vừa khung** (R23): `--fd-rows-visible` tính theo budget; đủ dòng không scroll tbody; thừa chỉ cuộn row |

Focus Pattern chi tiết: [`02_reference-ux/SKILL.md`](./02_reference-ux/SKILL.md) · Composition: [`07-screen-builder/SKILL.md`](../07-screen-builder/SKILL.md) §0.

---

## 4. Adapt theo role (cùng ngữ pháp, khác phần)

| Role | Giữ từ CF-01 | Đổi / bỏ |
|------|----------------|----------|
| **decision** | Full xương §2 | — |
| **decision-drill** | Header · table · tabs | Kicker “Đào sâu” · Position rút gọn OK |
| **rehearsal** | Header · controls · impact table | Position nhẹ; Sim có thể L1 (hub) |
| **intake** | Header mục đích · table status · tabs nguồn | **Không** Position 5 cột · **Không** Sim |
| **setting** | Header “Tham số nuôi…” · table ngưỡng · tabs pack · nút Thêm/Sửa | **Không** Position/Sim; note nuôi MAIN |
| **defer** | Header + table | Banner tham chiếu; CTA về decision qua menu |
| **modal** (Explain) | Nội dung 1 việc | Không nav; `openUiExplain` |

→ Ý tưởng mới (bất kỳ domain) vẫn **đọc được như CF-01**: hỏi → đo → việc → thử/đào sâu.

---

## 5. Recipe thêm màn mới (để phát triển ý tưởng)

```
1. Viết 1 câu hỏi / mục đích (VN) + chọn data-dd-role
2. Điền Gate 0–10 + Composition YAML (Template §0.4)
3. Copy xương §2 (đúng role §4) vào _src/screens/{ID}/section.html
4. Điền: 3–6 dòng position hoặc primary table · 1 focus CTA · tabs nếu ≥2 pack
5. Sim/Explain/Hướng dẫn → modal hooks (data-fd-*)
6. build-spa.ps1 · đọc 5s/30s/2m · Quality Report nếu material
```

**STOP** nếu: không có câu hỏi · không có primary table · CTA nhảy hash L1 · Chart không bảng · Setting gắn Position+Sim giả.

---

## 6. Nợ CF-01 (cải thiện sau — không nhân bản)

Khi lấy CF-01 làm chuẩn **ý tưởng**, cố ý **không** nhân các nợ sau:

- KPI wall lặp số đã có trên Position (panel overview)  
- Số VND đầy đủ chữ số trên L1 (dùng tỷ / `FdMoney`)  
- `href="#MAIN-…"` trong `data-fd-sim-actions` (chuyển gợi ý menu / modal “gợi ý”)  
- Quá nhiều tab tài khoản trên L1 trước khi user cần (ưu tiên 1 pack + “xem thêm” support)

---

## 7. Liên kết

| Doc | Việc |
|-----|------|
| [`01_gate/SKILL.md`](./01_gate/SKILL.md) | Gate #11 Reference · #13 Time-series |
| [`SPA-TIME-SERIES-INTERACTION.md`](./SPA-TIME-SERIES-INTERACTION.md) | periodId · asOf · RANGE · Main/Modal |
| [`07-screen-builder/SKILL.md`](../07-screen-builder/SKILL.md) | Composition + contract |
| [`SPA-SCREEN-ROLE-MAP.md`](./SPA-SCREEN-ROLE-MAP.md) | Role trước chrome |
| [`02_reference-ux/SKILL.md`](./02_reference-ux/SKILL.md) | Modal / nút / tab |
| [`../06-visual-system/JP-VISUAL-SYSTEM.md`](../06-visual-system/JP-VISUAL-SYSTEM.md) | Màu · 3 vùng modal |
| Runtime | `_src/screens/MAIN-CF-01/` · `FdTimeContext` |

---

## 8. Time-series trên xương CF-01 (Gate #13)

Khi màn đọc **nhiều kỳ**, chèn **một** `data-fd-timebar` làm **hàng 2** ngay dưới flow/tabs thao tác, trước Position:

```
Header → Flow (Kết quả · Thử · Số kiểm chứng · Hướng dẫn)
       → Timebar hàng 2 (asOf · range · preset · Áp dụng · status VN)
       → Position → …
```

**Áp dụng** → `FdTimeContext.set` + làm mới toàn bộ dữ liệu màn (`fd:data-refresh` · filter chuỗi · chart resize · `ProductModals.refresh`).

**R16:** Status = 1 câu tiếng Việt. **Không** path/`CT neo`/`RANGE · Position` trên L1.  
Neo CT: `data-fd-formula-refs` (attribute) + `title`/`Explain` — không chip `#n` ồn.

| Trên Main | Trong Sim modal |
|-----------|-----------------|
| Đổi RANGE → filter chuỗi table‖chart | Giả định local (slider…) |
| Position luôn = điểm `asOf` / cuối dải | Không đổi badge `periodId` im lặng |
| Status 1 dòng VN + `fd:time-change` | Mở lại sau khi Main đổi kỳ |

SSOT đầy đủ: [`SPA-TIME-SERIES-INTERACTION.md`](./SPA-TIME-SERIES-INTERACTION.md).  
Neo app: badge → `SET-SYS-05`. Catalog chrome: `UI-PERIOD-BAR`.

## §2 Focus Pattern

# Product Focus Pattern (locked)

**Mục tiêu:** Trình bày để **học đọc** — gọn, không thảm họa copy.  
**Visual SSOT:** [`../06-visual-system/JP-VISUAL-SYSTEM.md`](../06-visual-system/JP-VISUAL-SYSTEM.md)  
**Date:** 2026-07-25  

## Ngữ pháp đọc

```
(1) Câu hỏi (+ Kỳ · Nguồn) — gọn, không đoạn hướng dẫn
(2) Thanh nút tính năng (trái) · Nguồn (phải)
(3) Bảng vị thế — dòng Ưu tiên
(4) Kết quả / Hướng dẫn → modal khi cần
(5) Mô phỏng / kiểm chứng → modal
```

**L1 không chứa:** đoạn “cách đọc”, câu kết luận, metric copy.  
**Modal Hướng dẫn** = cách đọc. **Modal Kết quả** = câu kết luận.

## Cấm

- Copy dữ liệu đã có trong bảng sang panel “chi tiết”  
- Trộn số giả định lên L1 như đã chốt  
- Nhiều khối data cùng cấp không rõ thứ tự đọc  
- **Nút trên L1 nhảy màn / hash sang màn khác** (`href="#MAIN-…"`) — mỗi màn một tính năng; sang màn khác = menu trái  
- Metric hero + verdict + bảng cùng nói một số (vd. 45% × 3 lần)

## Hàng nút L1 (chỉ của màn đang mở)

| Loại | Ví dụ | Hành vi | Vị trí |
|------|--------|---------|--------|
| **Kết quả** | Kết quả | Modal câu kết luận Focus (1 lần, khi cần) | **Trái** (đầu hàng) |
| Tính năng chính | Xem khách cần siết · Thử thu chậm | Modal / focus **cùng màn** | **Trái** thanh tính năng |
| Kiểm chứng / hướng dẫn | Sổ kiểm chứng · Hướng dẫn | Modal support / cách đọc | **Trái** |
| Phụ | Nguồn / chi tiết | Giải thích nguồn | **Phải** (như 出力) |

**Cấm lặp kết quả:** không nhồi metric/kết luận lên L1, Hướng dẫn, Chi tiết, mọi modal — chỉ nút **Kết quả**.

**Sổ kiểm chứng nhiều dữ liệu:** tách **nhiều tab** — mỗi tab một bộ số + chart của bộ đó; không dump cả museum một scroll.
**Cấm chữ vô nghĩa trong modal làm việc:** banner giả định, hook “muốn thử…?”, note “đổi tab cập nhật” — tiêu đề + tab + bảng là đủ.

**Chart:** bảng ‖ chart khi còn chỗ ngang · không thì bảng → chart → chi tiết · thẳng hàng · không lặp tiêu đề.  
**Tiền VND:** bộ đơn vị chung `tỷ` / `triệu` / `nghìn` (`FdMoney`) — không để hàng chục số 0.

**Bảng:** igGrid — header **40px** · row **30px** · font **13px** thống nhất toàn màn.  
**Khối:** luôn có khoảng cách ≥16px giữa các khối — không dính sát.  
**Khung:** trong modal tối đa một lớp viền (header bảng) — không card + ig-grid + table chồng border.

**Không** đặt trên hàng nút: “Nếu… vì thu chậm → APAR”, “Đối chiếu CF-02”, “Mở công nợ”, “Làm mới DATA-…” — đó là đổi màn, user không hiểu. 

## Runtime

- L1: `ensureWorkspace` → `main`  
- Sim/support: `fd-mflow--main`  
- Nested: `openNested`  
- **Explain:** `ProductModals.openUiExplain` · template `#UI-EXPLAIN [data-fd-explain-template]` · `a[href="#UI-EXPLAIN"]` không đổi L1  

**Trước khi thêm màn:** điền Composition (Main · Tab · Modal · Table · Chart · Button) — [`07-screen-builder/SKILL.md`](../07-screen-builder/SKILL.md) §0 · Gate #10.  
**Xương UX:** [`SPA-REFERENCE-UX.md`](./SPA-REFERENCE-UX.md) (MAIN-CF-01) · Gate #11.

## §3 IA Placement

# SPA IA Placement — MAIN · Setting · Modal · Tab

**Document:** `SPA-IA-PLACEMENT.md`  
**Path:** `.claude/rules/08-validation/SPA-IA-PLACEMENT.md`  
**Authority:** FINAL-CONSTITUTION · ROLE-MAP · REFERENCE-UX (CF-01) · Gate  
**Updated:** 2026-07-25 — đệ quy 48 surfaces  

> Trả lời trước khi đưa / sửa màn vào SPA:  
> **(1)** Surface nào? MAIN decision · Setting · Intake · Modal · Chrome · Defer · Explore  
> **(2)** Nav tab (sidebar group) nào?  
> **(3)** Trong màn: in-screen tabs = pack bằng chứng nào?  
> Không đoán theo prefix `MAIN-` — đoán theo **câu hỏi + việc người dùng làm**.

---

## 1. Cây phán đoán (hiến định → surface)

```
Có trả lời 1 câu quyết định 30s trên L1?
  ├─ YES → có phải hub thử giả định?
  │         ├─ YES → rehearsal (MAIN-CFO-04)
  │         └─ NO  → có phải đào sâu từ màn khác?
  │                   ├─ YES → decision-drill
  │                   └─ NO  → lộ trình ngày? → decision : defer
  └─ NO  → người dùng đang NẠP / chốt tín hiệu?
            ├─ YES → intake
            └─ NO  → đang CHỈNH ngưỡng / map / master?
                      ├─ YES → setting
                      └─ NO  → việc phụ trên MAIN (giải thích / kết quả / hướng dẫn)?
                                ├─ YES → modal (không nav)
                                └─ NO  → shell topbar / period? → chrome
                                          else explore
```

**Prefix `MAIN-` ≠ luôn Decision.** FORM = setting · SIIF = explore · DATA = intake.

---

## 2. Nav tabs (sidebar) — SSOT

| Tab ID | Nhãn người dùng | Chứa surface |
|--------|-----------------|--------------|
| `home` | Tình hình DN | HOME-00 |
| `cf` | Tiền có đủ không? | CF-01/02 decision · CF-03 drill |
| `apar` | Tiền đang kẹt ở đâu? | APAR-01/02 |
| `cfo` | Có nên vay / xin hạn mức? | CFO-02/05/08 · CFO-01 drill |
| `rehearsal` | Nếu đổi giả định? | CFO-04 |
| `intake` | Đủ tín hiệu chưa? | DATA-* · GOV-01 · SET-SYS-05 |
| `set-cf` | Nuôi dòng tiền | SET-CF-01/02 |
| `set-apar` | Nuôi công nợ | SET-APAR-01 |
| `set-cfo` | Nuôi tín dụng / vốn | SET-CFO-01…04 |
| `set-data` | Nuôi nguồn / ánh xạ | SET-DATA-01…03 |
| `set-sys` | Hệ thống DN | SET-SYS-01…04,07 |
| `set-form` | Công thức | FORM-01/02 · SET-FORM-* |
| `defer` | Tham chiếu | CF-04 · CFO-03/06/07/09 · SET-CF-03 · SIIF |
| *(none)* | — | UI-EXPLAIN · UI-PERIOD-BAR · OBSERVE-00 |

---

## 3. Ma trận 48 — role · nav · modal · in-screen tabs

### 3.1 Decision MAIN (daily) — Reference UX CF-01

| ID | Nav tab | In-screen tabs (bằng chứng) | Modal trên màn |
|----|---------|-----------------------------|----------------|
| HOME-00 | `home` | (không / journey nhẹ) | Explain · Guide |
| MAIN-CF-01 | `cf` | Tổng quan · từng TK NH · +TK | Sim · Result · Guide · Explain |
| MAIN-CF-02 | `cf` | Tuần / kịch bản forecast | Sim · Result · Guide |
| MAIN-APAR-01 | `apar` | Aging · Top KH · (pack) | Sim · Result · Guide · Explain |
| MAIN-APAR-02 | `apar` | Lịch tuần · NCC | Sim · Result · Guide |
| MAIN-CFO-02 | `cfo` | Covenant · series | Sim · Guide · Explain |
| MAIN-CFO-05 | `cfo` | Facility · room | Sim · Guide |
| MAIN-CFO-08 | `cfo` | EFN sensitivity | Guide · Explain |

### 3.2 Decision-drill / Rehearsal

| ID | Nav tab | Ghi chú |
|----|---------|---------|
| MAIN-CF-03 | `cf` (đào sâu) | Hỗ trợ CF-01 — không cửa vào |
| MAIN-CFO-01 | `cfo` (đào sâu) | Dupont — mở khi ROE lệch |
| MAIN-CFO-04 | `rehearsal` | Hub thử; từ màn khác → modal OK |

### 3.3 Intake — không Decision chrome

| ID | Nav tab | Việc |
|----|---------|------|
| MAIN-DATA-01 | `intake` | Hub đủ tín hiệu? |
| MAIN-DATA-02 | `intake` | Nạp BCTC |
| MAIN-DATA-03 | `intake` | Nạp NH / tiền |
| MAIN-DATA-04 | `intake` | Nạp công nợ mở |
| MAIN-DATA-05 | `intake` | Nạp giả định / kế hoạch (data, không ngưỡng) |
| MAIN-DATA-06 | `intake` | Bulk đa kỳ |
| MAIN-GOV-01 | `intake` | Chốt số kỳ (minh họa) |
| SET-SYS-05 | `intake` | Đổi kỳ đang xem (setting đặt ở intake vì spine kỳ) |

### 3.4 Setting — nuôi MAIN (first-class)

| ID | Nav tab | Nuôi MAIN | Không phải |
|----|---------|-----------|------------|
| SET-CF-01 | `set-cf` | CF-01/02 | Decision |
| SET-CF-02 | `set-cf` | CF-02 kịch bản | Decision |
| SET-APAR-01 | `set-apar` | APAR-01 R4 | Decision |
| SET-CFO-01 | `set-cfo` | CFO-03/WACC | Decision |
| SET-CFO-02 | `set-cfo` | CFO-02 | Decision |
| SET-CFO-03 | `set-cfo` | CFO-05 sổ hạn mức | Decision (master TCTD) |
| SET-CFO-04 | `set-cfo` | CFO-06 VB-15 | Decision |
| SET-DATA-01…03 | `set-data` | DATA hub | Intake nạp |
| SET-SYS-01…04,07 | `set-sys` | Shell DN | Decision |
| MAIN-FORM-01/02 | `set-form` | Công thức / Dupont | Decision |
| SET-FORM-01/02 | `set-form` | Biến / test CT | Decision |
| SET-CF-03 | `defer` | CF-04 FX | Daily setting — **defer nav** |

### 3.5 Defer / Explore

| ID | Nav tab | Vì sao không daily MAIN |
|----|---------|-------------------------|
| MAIN-CF-04 | `defer` | FX — không lộ trình ngày |
| MAIN-CFO-03 | `defer` | NPV dự án |
| MAIN-CFO-06 | `defer` | M&A |
| MAIN-CFO-07 | `defer` | Peer ngành |
| MAIN-CFO-09 | `defer` | Cổ tức SME |
| MAIN-SIIF-00 | `defer` | Explore ngoài MVP |

### 3.6 Modal / Chrome — **không** nav, **không** giả MAIN

| ID | Surface | Cách vào SPA |
|----|---------|--------------|
| UI-EXPLAIN | **modal** | Click / hash → `openUiExplain` |
| UI-PERIOD-BAR | **chrome** | Topbar badge kỳ — không full-screen |
| OBSERVE-00 | **chrome** | Hồ sơ hỗ trợ — giữ L1; sau có thể modal “Hồ sơ” |

**Không tạo hash-screen mới** cho: Kết quả · Hướng dẫn · Sim · Explain — chỉ `data-fd-*` trên MAIN.

---

## 4. Phán đoán dễ lệch (đã chốt)

| Nghi ngờ | Chốt | Lý do hiến định |
|----------|------|-----------------|
| FORM là MAIN vì prefix MAIN- | **setting** | Không câu quyết định ngày; nuôi công thức |
| SET-CFO-03 là Decision vì “xem hạn mức” | **setting** | Master TCTD nuôi CFO-05; đọc quyết định ở CFO-05 |
| DATA-05 là Setting vì “giả định” | **intake** | Nạp kế hoạch/drivers = tín hiệu, không chỉnh ngưỡng hệ |
| SET-SYS-05 là Setting-only nav | **intake tab** | Kỳ = spine đọc mọi MAIN |
| CF-03 / CFO-01 là daily MAIN | **drill** | Đào sâu — không cửa vào |
| CF-04 / NPV / M&A là daily | **defer** | Giữ corpus; không giả journey ngày |
| UI-EXPLAIN / Period / Observe là MAIN | **modal/chrome** | Focus Pattern |
| Thêm màn “Kết quả” riêng | **CẤM** | Modal trên MAIN đang mở |

---

## 5. In-screen tab vs Nav tab

| | Nav tab (sidebar) | In-screen tab |
|--|-------------------|---------------|
| Đổi | **Câu hỏi / lớp corpus** | **Pack số cùng một việc** |
| Ví dụ | `cf` vs `apar` | VCB · TCB · BIDV trên CF-01 |
| Cấm | Tab sidebar = mở modal | Tab in-screen = `href="#MAIN-…"` |

Reference: CF-01 evidence tabs · Template §0 · Focus Pattern.

---

## 6. Checklist đưa màn vào SPA

```
□ Câu hỏi / mục đích (VN)
□ Chạy cây §1 → data-dd-role
□ Chọn Nav tab §2 (hoặc none nếu modal/chrome)
□ Composition §0.4 + Reference UX xương CF-01
□ Khai feedsMain (nếu setting/intake)
□ Khai in-screen tabs (nếu ≥2 pack)
□ Modal hooks: sim|result|guide|explain — không hash-screen mới
□ Gate 0–11 PASS → _src → build-spa
```

---

## 7. Liên kết

- Role vocabulary: [`SPA-SCREEN-ROLE-MAP.md`](./SPA-SCREEN-ROLE-MAP.md)  
- Reference UX: [`SPA-REFERENCE-UX.md`](./SPA-REFERENCE-UX.md)  
- Nav runtime: `_src/chrome/sidebar.html`  
- Canvas: `canvases/spa-ia-placement.canvas.tsx`

## §4 Screen Role Map

# SPA Screen Role Map — 48 surfaces

**Authority:** FINAL-CONSTITUTION §2 · §6 · §8 · Focus Pattern · Accumulation Lock  
**Ops:** [`../../RULES.md`](../../RULES.md) · Gate [`01_gate/SKILL.md`](./01_gate/SKILL.md)  
**Updated:** 2026-07-25  

> Khi đưa / đại tu từng màn vào SPA: **chọn role trước**, rồi mới chọn chrome và cách biểu diễn.  
> Role ≠ xếp hạng “có giá / bỏ đi”. **Mọi role trong taxonomy đã nghiên cứu đều là corpus hợp lệ** — Decision đọc tình huống; Intake nạp tín hiệu; Setting khai thác & nuôi ngưỡng; Modal giải thích; Defer giữ tham chiếu.  
> Không mặc định gắn Decision Header + Position + Sim cho mọi hash — và **không** đánh Setting/Intake là “ngoài sản phẩm”.

---

## 0. Corpus layers (không dư thừa)

```
Policy/Macro/Industry → Intake (DATA) → Setting (ngưỡng/tham số/ánh xạ)
                                      ↓
                         Decision / Rehearsal / Drill (MAIN)
                                      ↓
                         Explain modal · Evidence · Defer atlas
```

| Lớp | Việc làm | Giá trị nghiên cứu |
|-----|----------|-------------------|
| **decision** | Trả lời 1 câu 30s | Đọc & chuẩn bị quyết định |
| **intake** | Nạp / đủ tín hiệu chưa? | Toàn bộ dữ liệu khai thác được theo kỳ |
| **setting** | Ngưỡng · map · WACC · hạn mức | Bộ tham số nuôi cảnh báo & mô hình |
| **rehearsal** | Thử giả định | Exploration có nghĩa |
| **modal** | Explain / Hướng dẫn / Kết quả | Hiểu chỉ số không rời L1 |
| **defer / explore** | Atlas tham chiếu | Giữ nghiên cứu, không giả daily |

**Accumulation Lock** = không nhồi Decision chrome giả lên Setting — **không** = xóa Setting.

---

## 1. Role vocabulary

| Role | Là gì | Nav | Chrome | Biểu diễn mặc định |
|------|--------|-----|--------|---------------------|
| **decision** | Trả lời 1 câu hỏi quyết định (30s) | MAIN menu | Header → Position → Trend → Sim→**modal** → Evidence | Bảng vị thế 5 cột · chart‖table · FdMoney |
| **decision-drill** | Đào sâu từ decision (không cửa vào) | Secondary / từ HOME | Giống decision nhưng kicker = “Đào sâu” | Table-first · ít KPI wall |
| **rehearsal** | Thử giả định (CFO-04…) | MAIN (1 hub) | Header + controls → Impact bảng | Before/After/Δ · labeled rehearsal |
| **intake** | Nạp / kiểm đủ tín hiệu | DATA menu | Header mục đích · status · upload | Bảng trạng thái nguồn · không sim quyết định |
| **setting** | Tham số nuôi MAIN · khai thác ngưỡng | SET menu | Header mục đích · form/bảng ngưỡng · note “nuôi …” | Form + threshold table · **không** Position/Sim giả · **không** banner “ngoài hành trình” |
| **modal** | Một việc phụ trong MAIN | **Không** nav | Modal chrome (Hướng dẫn / Kết quả / Explain) | 1 bảng hoặc 1 giải thích |
| **chrome** | Thành phần shell | **Không** nav | Gắn topbar / period | Không “màn” |
| **defer** | Giữ trong SPA, ngoài lộ trình hàng ngày | Ẩn hoặc nhóm “Tham chiếu” | Header + cảnh báo DEFER | Table minh họa · CTA về decision |
| **explore** | Ngoài MVP / nghiên cứu | Explore | Labeled minh họa | Không trộn journey nội địa |

---

## 2. Classification (48)

### A. Decision — daily path (keep MAIN · full contract)

| ID | Câu hỏi (rút) | Data shape |
|----|---------------|------------|
| HOME-00 | DN đang ở đâu — việc nào trước? | Position matrix · journey (không chart museum) |
| MAIN-CF-01 | Đủ tiền chi cam kết kỳ tới? | Position ‖ trend chart · sim **modal** |
| MAIN-CF-02 | Đủ dòng tiền 13 tuần? | Position · forecast table‖chart · sim modal |
| MAIN-APAR-01 | Siết thu nhóm nào trước? | Aging table‖chart · sim modal |
| MAIN-APAR-02 | Lịch trả có dồn tuần gần? | Schedule table‖chart · sim modal |
| MAIN-CFO-02 | Xin hạn mức khi cam kết sát ngưỡng? | Covenant position · series |
| MAIN-CFO-05 | Còn dư địa huy động? | Facility table · room |
| MAIN-CFO-08 | Tăng trưởng có tạo EFN vượt chịu đựng? | EFN sensitivity table · chart |

### B. Decision-drill (MAIN · không cửa vào)

| ID | Note | Data shape |
|----|------|------------|
| MAIN-CF-03 | LCTT B03 — hỗ trợ CF-01 | RANGE table · waterfall · **không** KPI wall |
| MAIN-CFO-01 | Dupont — mở khi ROE/biên lệch | Dupont tree + series table · sim → CFO-04 |

### C. Rehearsal hub

| ID | Note | Data shape |
|----|------|------------|
| MAIN-CFO-04 | Hub thử giả định | Controls → Impact table · **modal** khi từ màn khác |

### D. Defer (MAIN hash giữ · nav phụ / banner DEFER)

| ID | Vì sao defer | Nên |
|----|--------------|-----|
| MAIN-CF-04 | FX · không lộ trình CFO ngày | Giữ · CTA SET-CF-03 · table exposure |
| MAIN-CFO-03 | NPV dự án · tham chiếu | Form dự án + NPV table · không ép daily |
| MAIN-CFO-06 | M&A | Synergy table · VB-15 |
| MAIN-CFO-07 | Benchmark ngành · cần peer thật | Percentile table‖chart |
| MAIN-CFO-09 | Cổ tức / mua lại · DEFER SME | Payout series table |

### E. Intake (prefix MAIN-DATA / GOV — **không** Decision sim)

| ID | Mục đích | Data shape |
|----|----------|------------|
| MAIN-DATA-01 | Hub đủ tín hiệu? | Status table nguồn · checklist |
| MAIN-DATA-02…06 | BCTC / NH / AR-AP / drivers / bulk | Upload + preview table · periodId |
| MAIN-GOV-01 | Chốt số kỳ | Workflow form + lock table |

### F. Setting (SET-* — form/ngưỡng) — **first-class data surface**

Nuôi Decision; lộ toàn bộ tham số / ánh xạ / hạn mức có thể khai thác. Chrome Setting ≠ Decision — giá trị corpus = đầy đủ.

| ID | Nuôi | Data shape |
|----|------|------------|
| SET-CF-01…03 | CF feeds / kịch bản / FX TCTD | Form + danh mục table |
| SET-CFO-01…04 | WACC / covenant / TCTD / VB-15 | Param form + threshold table |
| SET-APAR-01 | Hạn mức KH → APAR-01 R4 | Threshold table + lịch sử kỳ |
| SET-DATA-01…03 | Provider / map / stale | Form + mapping table |
| SET-SYS-01…05,07 | DN / thuế / TKNH / quyền / kỳ / locale | Form (SYS-04 = matrix table) |
| SET-FORM-01…02 · MAIN-FORM-* | Biến / test CT | Form — nuôi thư viện công thức |

### G. Misplaced as “MAIN screen” → **modal / chrome / setting**

| ID | Hiện | **Đúng role** | Hành động |
|----|-------|---------------|-----------|
| UI-EXPLAIN | Full screen | **modal** Explain | Click / `#UI-EXPLAIN` → **modal** (template `data-fd-explain-template`); không L1 |
| UI-PERIOD-BAR | Full screen | **chrome** | Chỉ component topbar; hash demo OK |
| OBSERVE-00 | Screen | **chrome** / gỡ nav | Không catalog quyết định |
| MAIN-FORM-01 | MAIN | **setting** hoặc modal tham chiếu | Đổi nhóm nav → SET/Tham chiếu |
| MAIN-FORM-02 | MAIN | **setting** (admin) | Không journey CFO |
| MAIN-SIIF-00 | MAIN | **explore** | Ngoài MVP · tách Explore |

---

## 3. Rules khi “đưa màn vào SPA”

1. **Chọn role** trong bảng trên (hoặc Gate STOP).  
2. **Điền Composition checklist** (Template §0.4 · Gate #10): Main · Tab · Modal · Table · Chart · Button — khớp ma trận role.  
3. **Decision only** mới bắt buộc Position 5 cột + Trend nếu có thời gian.  
4. **Sim / Kết quả / Hướng dẫn / Explain** → **modal** (Focus Pattern) — không nhồi L1.  
5. **Setting / Intake** → chrome đúng lớp (nuôi / nạp); **không** Sim quyết định giả; **không** gate “ngoài sản phẩm”.  
6. **Table:** igGrid chuẩn 40/30/13 · Position = 5 cột cố định · tiền qua `FdMoney`.  
7. **Chart:** chỉ khi đổi quyết định / chuỗi kỳ; luôn có detail table cùng model.  
8. **Tab:** nhiều pack số cùng việc — không dùng tab để đổi màn.  
9. **Button:** việc trên màn / mở modal — cấm hash-jump L1.  
10. **Defer / Explore:** banner trung thực · không giả daily path.  
11. Accumulation: làm sạch chrome theo role — **giữ** corpus Setting/Intake/Defer đã nghiên cứu.

---

## 4. Target nav shape — **đã áp dụng** `_src/chrome/sidebar.html`

SSOT chi tiết (cây phán đoán · 48 hàng · in-screen tabs): [`SPA-IA-PLACEMENT.md`](./SPA-IA-PLACEMENT.md)

```
home     → HOME-00
cf       → CF-01, CF-02 · drill CF-03
apar     → APAR-01, APAR-02
cfo      → CFO-02, CFO-05, CFO-08 · drill CFO-01
rehearsal→ CFO-04
intake   → DATA-* · SET-SYS-05 · GOV-01
set-cf | set-apar | set-cfo | set-data | set-sys | set-form
defer    → CF-04 · CFO-03/06/07/09 · SET-CF-03 · SIIF
(none)   → UI-EXPLAIN (modal) · UI-PERIOD-BAR · OBSERVE-00 (chrome)
```

---

## 5. Markup contract

```html
<section class="screen-section" id="…" data-dd-role="decision|decision-drill|rehearsal|intake|setting|modal|chrome|defer|explore">
```

Gate / build audits đọc `data-dd-role` để chọn checklist đúng loại.

## §5 Dashboard Screen Template

# SPA Dashboard Screen Template

**Document:** `07-screen-builder/SKILL.md` (SPA chrome archive)  
**Path:** `.claude/rules/07-screen-builder/SKILL.md`  
**Aliases:** `SPA-DASHBOARD-TEMPLATE.md` (same content)  
**Authority:** FINAL-CONSTITUTION §7–8 · Continuous Validation · Accumulation Lock · Focus Pattern  
**Reference implementation:** MAIN-CF-01 · MAIN-CF-02 (principles, not copy-paste)  
**Date:** 2026-07-25  

---

## Product rule

SPA = one Product Screen System.  
**Before chrome:** assign role in [`SPA-SCREEN-ROLE-MAP.md`](./SPA-SCREEN-ROLE-MAP.md) · stamp `data-dd-role` on `<section>`.

| Role | Full Decision chrome? |
|------|------------------------|
| `decision` / `decision-drill` / `rehearsal` | Yes (Sim/Kết quả → **modal** per Focus Pattern) |
| `intake` / `setting` | Purpose header + form/status table — **no** fake Position/Sim |
| `modal` / `chrome` | Not a nav screen |
| `defer` / `explore` | Honest banner · secondary nav |

Domain fills **contract fields** only for its role. Presentation chrome is shared.

Markup classes (Cash reference): `.dd-header` · `.dd-position` · `.dd-section` · `.dd-sim` · `.dd-actions` · section `data-dd-role`

**Chuẩn ý tưởng UX (toàn SPA):** [`SPA-REFERENCE-UX.md`](./SPA-REFERENCE-UX.md) — lấy **MAIN-CF-01 (Tiền & thanh khoản)** làm xương triển khai mọi màn mới. Composition §0 bên dưới = checklist; Reference UX = ngữ pháp đọc + skeleton HTML.

---

## 0. Composition parts (bắt buộc trước khi thêm / sửa màn)

Mọi màn mới hoặc đại tu phải **cân nhắc từng phần** — không lắp tùy tiện.  
SSOT hành vi: [`02_reference-ux/SKILL.md`](./02_reference-ux/SKILL.md) · role: [`SPA-SCREEN-ROLE-MAP.md`](./SPA-SCREEN-ROLE-MAP.md).

### 0.1 Vocabulary

| Part | Là gì | Không phải |
|------|--------|------------|
| **Main (L1)** | Khối đọc chính trong `<main>` — 1 việc / 1 câu hỏi | Bảo tàng KPI · copy hướng dẫn dài |
| **Tab** | Nhiều **bộ số / pack** cùng một việc trên **cùng màn** | Điều hướng sang màn khác · giả menu |
| **Modal** | Focus / Sim / Kết quả / Hướng dẫn / Explain / sửa form | Full-screen giả màn · dump museum |
| **Table** | Bảng vị thế / danh mục / preview / impact | Card lặp lại cùng một số |
| **Chart** | Chuỗi thời gian / phân bổ **cùng model** với bảng | Chart trang trí · không table |
| **Button** | Việc **trên màn này** (mở modal / lưu / thử) | `href="#MAIN-…"` nhảy màn trên L1 |
| **Table‖Chart** | Cặp bảng + chart cùng model trong **một** vùng chứa | Hai khối xếp dọc “tình cờ”; cột lệch (1.4fr / 320px) |

**Layout bắt buộc — Table‖Chart:** vùng chứa = **50% | 50%** (`repeat(2, minmax(0,1fr))`).  
Class: `fd-board-stack[data-fd-board=table-charts]` · `fd-viz-pair` · `grid-2.fd-table-chart`.  
Mobile ≤960px: xếp 1 cột. Reference: **MAIN-CF-03** dual view.

### 0.2 Ma trận theo role — `R` required · `A` if applicable · `—` forbidden/omit · `M` prefer modal

| Part | decision | decision-drill | rehearsal | intake | setting | defer | explore | modal* |
|------|----------|----------------|-----------|--------|---------|-------|---------|--------|
| **Main** header (câu hỏi / mục đích) | R | R | R | R | R | R | R | template only |
| **Main** Position 5 cột | R | A | A | — | — | A | — | — |
| **Table** primary | R | R | R (impact) | R (status/preview) | R (ngưỡng/danh mục) | R | A | 1 bảng |
| **Chart** ‖ table cùng model | A | A | A | — | —† | A | A | A |
| **Tab** (nhiều pack số) | A | A | A | A | A | A | A | A in modal |
| **Button** L1 tính năng | R | A | R | A (upload/chốt) | A (thêm/sửa/lưu) | A | A | — |
| **Button** Kết quả / Hướng dẫn | M | M | M | — | — | — | — | — |
| **Modal** Sim / thử | M | M | M (hoặc L1 hub) | — | — | — | — | — |
| **Modal** Explain | M | M | M | A | A | A | A | self |
| **Modal** edit / form phụ | A | A | A | A | A | A | A | — |
| Hash nhảy màn trên L1 | — | — | — | — | —‡ | — | — | — |

\* `modal` / `chrome` role = không phải nav screen.  
† Setting: chart chỉ khi chuỗi kỳ **đổi ngưỡng** (vd. lịch sử hạn mức) — không bắt buộc.  
‡ Setting/Intake: link “đang nuôi MAIN” trong role-note OK; **không** đặt CTA nhảy màn làm nút chính hàng L1.

### 0.3 Quy tắc đặt chỗ (thống nhất)

```
L1 Main:
  Header → (Button row) → Position/Table → [Tab packs] → [Chart‖Table nếu A]
Modal:
  Sim | Kết quả | Hướng dẫn | Explain | Edit form | Support tabs
Cấm:
  Copy cùng số lên L1 + modal + tab
  Tab = đổi màn
  Chart không có bảng cùng model
  Decision chrome (Position+Sim) trên intake/setting
  Table‖Chart lệch cột (1.4fr / sidebar 320px) — phải 50/50
```

### 0.4 Checklist điền trước khi build (Gate #10)

```yaml
screenId: …
data-dd-role: decision|decision-drill|rehearsal|intake|setting|defer|explore|modal|chrome
main:
  header: "…"          # câu hỏi hoặc mục đích
  primaryTable: …      # bắt buộc hầu hết role
  position5col: yes|no # chỉ decision*
  chart: none|{id, pairsWithTable}
  tabs: none|[{id, pack}]
buttons:
  l1: [{label, opens: modal-sim|modal-result|modal-guide|modal-explain|action-same-screen}]
  forbiddenHashJump: true
modals:
  - {kind: sim|result|guide|explain|edit|support, trigger: …}
feedsMain: null|#MAIN-…   # setting/intake nên khai
```

**STOP** nếu checklist trống hoặc mâu thuẫn ma trận §0.2.

### 0.5 Time controls (Gate #13)

Khi màn khai thác **chuỗi / nhiều kỳ**, thêm vào checklist:

```yaml
time:
  periodId: sync-SET-SYS-05|local-label
  asOf: date|null          # bắt buộc aging / snapshot
  grain: D|W|M|Q|Y
  mode: SINGLE|RANGE|COMPARE
  range: { from, to, presets: […] }   # nếu mode=RANGE
  mainVsModal: inherit-on-open|local-only
```

Luật ngắn: Position = **điểm**; chuỗi = **RANGE**; Sim = **local**. Chi tiết: [`SPA-TIME-SERIES-INTERACTION.md`](./SPA-TIME-SERIES-INTERACTION.md).

---

## A. Decision Header

**Purpose:** Người dùng đang xem vấn đề gì?

| Field | Required |
|-------|----------|
| Câu hỏi kinh doanh | Yes — one sentence VN (decision*) · mục đích (intake/setting) |
| Kỳ phân tích | Yes — sync period spine |
| Phạm vi | Yes — e.g. 13 tuần · danh mục NH · 12 quý |
| Kicker theo role | decision: “Câu hỏi đang xem” · setting: “Tham số nuôi quyết định” · intake: “Nạp tín hiệu” |

Example: *Dòng tiền có đủ duy trì hoạt động trong 13 tuần tới không?*

Do **not** replace this with a long conclusion banner.

---

## B. Position Section

**Current Position Table** (not conclusion banner) — **decision\*** only:

| Chỉ số | Giá trị | Ngưỡng | Khoảng cách | Trạng thái |

Measurable state first. Status labels: Ổn · Cần theo dõi · Cảnh báo (VN).

---

## C. Trend / Analysis

If domain has time dimension → mandatory on decision*:

- Chart (business title · unit · period · threshold mark)  
- Time-series  
- Tooltip  
- Detail table (same model as chart)  

| Domain | Typical series |
|--------|----------------|
| Cash | 13 tuần / weekly balance |
| AR | Aging / overdue by month |
| Debt / AP | Payment schedule |
| Credit | Utilization / headroom by period |

---

## D. Simulation Section

Answers: *Nếu thay đổi điều gì thì chuyện gì xảy ra?*  
**Prefer modal** (`data-fd-open-sim`) — không nhồi L1 trừ rehearsal hub.

```
Input → Calculation → New KPI → Chart update → Table update → Impact explanation
```

**Mandatory when simulation exists — ImpactComparison:**

| | Before | After | Change |
|---|--------|-------|--------|
| KPI chính | … | … | Δ |

Prefer class `.dd-impact` (shared). Chart **must** update from the same model.

Labeled rehearsal only — never TruthStore / approval.  
**Forbidden** on `intake` / `setting`.

---

## E. Possible Actions (Buttons)

Business actions **on this screen**, not vague navigation. See §0.

| Bad | Good |
|-----|------|
| Xem công nợ khách (`#MAIN-APAR-01` trên L1) | Menu trái · hoặc modal “gợi ý” |
| Xem thêm | Kiểm tra lịch phải trả có dồn chi tuần gần (cùng màn / modal) |
| Kết quả nhồi L1 | Nút **Kết quả** → modal |

---

## F. Evidence Detail

Below the fold **only for secondary detail** — Progressive disclosure:

- Data table (secondary)  
- Source · kỳ · đơn vị  
- Assumptions · formula  

**Rebuild rule:** Position, primary trend, and ImpactComparison **must not** live inside accordion.

---

## Screen Contract skeleton

```yaml
screenId: MAIN-XX
data-dd-role: decision
decisionQuestion: "..."
composition:   # §0.4 — bắt buộc
  main: { header: true, position5col: true, primaryTable: position }
  chart: { id: trend, pairsWithTable: trendDetail }
  tabs: none
  buttons: [{ label: "Thử…", opens: modal-sim }]
  modals: [sim, result, guide]
metrics: []
charts: []
tables: []
simulation: { controls: [], updates: [] }
actions: [{ intent, label, opens }]
evidence: { source, period, disclose: true }
pattern: DecisionHeader → Position → Trend → Sim(modal) → Evidence
```

### CF-01 (reference fill)

```yaml
screenId: MAIN-CF-01
data-dd-role: decision
decisionQuestion: "Tiền hiện tại có đủ an toàn để chi trả kỳ tới?"
composition:
  main: { position5col: true, primaryTable: position }
  chart: { id: cashTrend, pairsWithTable: cashTrendDetail }
  tabs: none
  buttons: [{ label: "Thử thu chậm / chi tăng", opens: modal-sim }]
  modals: [sim, result, guide]
metrics: [cashBalance, minBalance, safetyGap, weeksCover, pressure]
charts: [cashTrend]
tables: [position, cashTrendDetail]
simulation: { controls: [inflowDelay, expenseBump], updates: [KPI, chart, table, explanation] }
```

### SET-APAR-01 (setting fill)

```yaml
screenId: SET-APAR-01
data-dd-role: setting
purpose: "Ngưỡng hạn mức khách nào đang nuôi cảnh báo công nợ (R4)?"
composition:
  main: { position5col: false, primaryTable: limitCatalog }
  chart: none
  tabs: [hanmuc, agingReadonly]
  buttons:
    - { label: "Thêm đối tác", opens: action-same-screen }
    - { label: "Sửa", opens: action-same-screen }
  modals: [explain]
feedsMain: "#MAIN-APAR-01"
```

### Support screens (GOV / Period / SET)

May omit Trend / Simulation but **must** declare composition §0.4: why exists · feeds which MAIN · tables · tabs · buttons.

---

### HOME-00 (router fill)

```yaml
screenId: HOME-00
data-dd-role: decision
decisionQuestion: "Doanh nghiệp đang ở đâu — việc nào cần chú ý trước?"
composition:
  main: { position5col: true, primaryTable: position }
  chart: none
  tabs: none
  buttons: [{ label: "…", opens: action-same-screen }]
  modals: [explain, guide]
pattern: DecisionHeader → Position → Actions → Evidence(ops)
chromeClass: dd-home
```

### APAR-01 (content plug-in fill)

```yaml
screenId: MAIN-APAR-01
data-dd-role: decision
decisionQuestion: "Siết thu nhóm khách nào trước để nới vốn lưu động?"
composition:
  main: { position5col: true, primaryTable: position }
  chart: { id: agingStack, pairsWithTable: aging }
  tabs: none
  buttons: [{ label: "Thử nếu thu chậm thêm", opens: modal-sim }]
  modals: [sim, result, guide, explain]
chromeClass: dd-ar
```

---

## Screen types (unified chrome)

| Type | Screens | Required chrome |
|------|---------|-----------------|
| **Decision** | HOME · MAIN-CF/APAR/CFO (analysis) | §0 matrix decision · `.dd-header` · `.dd-position` · Sim→modal |
| **Intake / Data** | MAIN-DATA-* · MAIN-GOV-* | §0 intake · status/preview table · upload/chốt |
| **Utility / Setting** | SET-* · MAIN-FORM-* | §0 setting · ngưỡng/danh mục · tabs OK · nuôi MAIN |
| **Explore / Defer** | SIIF · defer MAIN | §0 defer/explore · honest banner |
| **Modal surface** | UI-EXPLAIN | Template → `openUiExplain` · không nav |

All types: Vietnamese · badge **Minh họa** when mock · no fake `approved/verified`.

---

## Relationship

- **Reference UX (CF-01):** [`SPA-REFERENCE-UX.md`](./SPA-REFERENCE-UX.md) — xương triển khai  
- Role map: [`SPA-SCREEN-ROLE-MAP.md`](./SPA-SCREEN-ROLE-MAP.md)  
- Focus: [`02_reference-ux/SKILL.md`](./02_reference-ux/SKILL.md)  
- Enforced by: [`01_gate/SKILL.md`](./01_gate/SKILL.md) · Continuous Validation · Accumulation Lock  
- Domain content: `07-screen-builder/DOMAIN-SCREEN-TEMPLATE.md` (if present)
