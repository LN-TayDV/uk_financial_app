---
name: rules-08-gate
description: >-
  08.01 — Constitution Gate (#0–29). ARCHIVE SPA Lane E only — not for Vue uk.fn.
  Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 08.01 — Constitution Gate (#0–29)

> **Lane E only (Archive SPA).** Không áp dụng khi sửa Vue `uk.fn/**/view/**` (Lane C/D).  
> Product router: `.claude/fn-router.md` · SoT UI = `.claude/LAW.md` + U0/U1.

## Mục lục (§1…§3)

1. [Constitution Gate](#constitution-gate)
2. [Accumulation Lock](#accumulation-lock)
3. [Hypothesis Register](#hypothesis-register)

## §1 Constitution Gate

# Constitution Gate

**Ops:** [`../../RULES.md`](../../RULES.md) · **Law:** FINAL §9 · Continuous Validation · [`02_recursive-deployment/SKILL.md`](../01-constitution/02_recursive-deployment/SKILL.md)  
**Composition SSOT:** [`07-screen-builder/SKILL.md`](../07-screen-builder/SKILL.md) (SPA chrome archive)

Before generating, expanding, or materially editing any **SPA / fn-screen** screen (Lane E), answer every line. **Any blank → STOP.** **Do not run this gate for Vue Lane C/D.**

| # | Check |
|---|--------|
| 0 | **Role** assigned? (`SPA-SCREEN-ROLE-MAP.md` · `data-dd-role`) — MAIN vs SET vs modal/chrome |
| 1 | Business question / mục đích? (30s manager test) — N/A for pure `chrome` |
| 2 | Hypothesis registered? (decision / drill / rehearsal) |
| 3 | Truth vs illustration labeled? |
| 4 | Evidence real (no invented primary)? |
| 5 | Sim = rehearsal + meaning + hard wall? (decision* only; prefer **modal**) |
| 6 | Experience VN · 5s/30s/2m? |
| 7 | Visual weight / table‖chart / not slide-first? |
| 8 | Screen contract matches **role** (not one chrome for all)? |
| 9 | **Delete test** — helps corpus layer (decision *or* intake/setting feed)? Else DELETE / defer / modal |
| **10** | **Composition checklist** điền đủ ([Template §0.4](../07-screen-builder/SKILL.md) _(template file removed — use screen-builder + Lane E)_): **Main · Tab · Modal · Table · Chart · Button** — mỗi phần khớp ma trận role; không hash-jump L1; chart có bảng cùng model |
| **11** | **Reference UX** — [`SPA-REFERENCE-UX.md`](./SPA-REFERENCE-UX.md): xương đọc giống MAIN-CF-01 = **R17** (hỏi → Vùng 1 Chức năng màn → Vùng 2 timebar → Position → Focus); Evidence/Sim → modal; không KPI wall thay Position trên L1 |
| **12** | **IA placement** — [`SPA-IA-PLACEMENT.md`](./SPA-IA-PLACEMENT.md): surface (MAIN/setting/modal/…) + **nav tab** + in-screen tabs; không đoán theo prefix `MAIN-` |
| **13** | **Time-series** — [`SPA-TIME-SERIES-INTERACTION.md`](./SPA-TIME-SERIES-INTERACTION.md): `periodId` · `asOf` · RANGE tách bạch; Main vs Modal cascade; grain đúng domain |
| **14** | **Recursive pass** — đã chạy checklist **R0–R26** ([Recursive Constitution](../01-constitution/02_recursive-deployment/SKILL.md) §3)? Pattern mới lặp ≥2 → thăng §3 |
| **15** | **Chart = ECharts** — mọi chart mới/sửa dùng `echarts` + `.chart-host`; không CSS waterfall/bar giả làm viz chính |
| **16** | **L1 VN-only** — timebar/status không path/`CT neo`/jargon kỹ thuật; layout timebar thống nhất (R16) |
| **17** | **L1 bone** — **R17:** hỏi → **Vùng 1** Chức năng màn (dưới H1) → **Vùng 2** timebar → Position → Focus; Evidence/Sim/Guide → modal/park |
| **18** | **Control grammar** — [`SPA-CONTROL-GRAMMAR.md`](./SPA-CONTROL-GRAMMAR.md): ma trận controls từng màn; tên VN+loại+vai trò; **một khối lấy số** (không form rời); date/month-range ngang; Apply sát cụm |
| **19** | **Modal size = nội dung · khóa** — R19: đo max table‖chart khi mở → snap → `data-fd-size-locked`; đổi tab không nhảy W×H |
| **20** | **Border = chia vùng dữ liệu** — R20: panel chỉ khi màn lớn tách nhiều vùng (table‖chart · table · nút…). Modal = `.fd-mflow__live`. **Đã chia** (vtable/live/board) → không khung thừa ([JP §3d](../06-visual-system/JP-VISUAL-SYSTEM.md)) |
| **21** | **≥2 table → tab-nav ‖ content** — R21: **L1 + modal**; ≥2 khối table / table‖chart / chart → `.fd-vtable`; content pair = 50/50; không stack museum. Chuẩn đúng: `MAIN-APAR-02` (`data-fd-vtable-label` trên khối `.fd-viz-pair`/`.fd-viz-spark`, xem `product-modals.js` §`applyVerticalTableTabs`). Vi phạm đã biết (2026-07-27, chưa sửa): `MAIN-CFO-08` tab "EFN & Pro forma" — panel lồng trong `.tabs>.panel` bên trong `.fd-l1-board` không khớp selector `:scope >` hiện có của `pushL1NumberHosts` → xếp chồng 3 bảng không qua vtable |
| **22** | **Gap grammar** — R22: mọi khối có gap/padding theo `--fd-gap*`; cấm dính sát / last-child nuốt khoảng |
| **23** | **Rows / shell vừa khung** — R23: max-height shell + `--fd-rows-visible` theo budget; pair vừa live/viewport |
| **24** | **Gap bằng nhau** — R24: trong cùng khung, padding L=R=T=B cùng token; `gap` đồng nhất; cấm padding lệch vì scrollbar |
| **25** | **Tab sát panel** — R25: vtable trong live → `fd-live--vtable` pad 0; nav L/R 0; inset content `--fd-gap-xs`; cấm pad kép làm tab xa border |
| **26** | **Spec Pack + Critical + Visual** — R26: `*-doc` + `*-content` + `*-review` gồm UX Critical **và** Visual Quality (Layout/Scroll/Spacing/Hierarchy…); mỗi Visual issue đủ 8 trường; stop khi **2 vòng** không issue mới (Critical và Visual); không gộp Main↔Modal ([SPA-SCREEN-SPEC-PACK](../04_spec-pack/SKILL.md)) |
| **27** | **Ngôn ngữ nghiệp vụ Việt** — SSOT [`thuat-ngu/dictionary.json`](../../05-experience/thuat-ngu/dictionary.json): mọi chữ user-facing lấy từ từ điển (có nguồn VN); cấm EN trần / viết tắt kỹ thuật / mã nội bộ làm nhãn. Máy quét `fn-screen/_tools/gate-vn-terms.py` chạy cùng `build-spa.ps1` — **build FAIL** nếu còn vi phạm. Ký hiệu quốc tế chỉ trong ngoặc sau tên Việt. Nơi tra cứu: `UI-EXPLAIN` (FIN046). |
| **28** | **Nội dung dài → «Chi tiết» → modal gạch đầu dòng** — Ô bảng / chú thích vượt ngưỡng (~60 ký tự hoặc ≥3 ý) phải rút thành **1 kết luận ngắn** + nút **Chi tiết**; modal theo nhóm (Nguồn · Cách tính · Ngưỡng · Ảnh hưởng · Việc nên làm), mỗi ý 1 `<li>`, tiếng Việt. Helper `fd-chi-tiet.js` · khóa kích thước modal (R19). Máy quét `gate-chi-tiet.py` — **build FAIL** nếu còn nhồi chuỗi dài. Bổ sung R17 (dư → modal) · R16 · Control Grammar. |
| **29** | **Thêm/Sửa/Xóa → modal form** — L1 chỉ xem số + bấm nút. Mọi tạo/sửa/xóa/nhân bản mở modal khuôn cố định (`fd-crud.js`): tiêu đề · dải nguồn · ô nguồn chỉ đọc · ô điều chỉnh + Δ · kỳ · validate chặn Lưu · xem trước ảnh hưởng · Hủy/Lưu nháp. Sau lưu: bảng + biểu đồ + KPI đổi. Cấm `prompt()` / sửa inline ô / form nhập trên L1 kèm nút Thêm. Máy quét `gate-crud.py` — **build FAIL**. |

**Composition quick pass (Gate #10):**

- [ ] Main: 1 header đúng kicker role + 1 primary table (trừ chrome)  
- [ ] Tab: chỉ khi ≥2 pack số **cùng việc** — không dùng tab để đổi màn  
- [ ] Modal: Sim / Kết quả / Hướng dẫn / Explain / Edit — đúng role  
- [ ] Table: primary trên L1; không card lặp số  
- [ ] Chart: có ↔ không? nếu có → **ECharts** (R15) · `pairsWithTable` · vùng chứa **50/50** (`fd-table-chart` / `fd-board-stack` / `fd-viz-pair`)  
- [ ] Button: việc trên màn / mở modal — **cấm** `href="#MAIN-…"` làm CTA L1  

**Reference UX quick pass (Gate #11):**

- [ ] Xương = **R17:** H1 → Vùng 1 Chức năng màn → Vùng 2 timebar → Position → Focus  
- [ ] Evidence/Sim/Guide → modal/park — không KPI wall thay Position trên L1  
- [ ] Role khác decision: vẫn cùng ngữ pháp, đúng ma trận §4 Reference UX  

**Time-series quick pass (Gate #13):**

- [ ] Ba trục rõ: periodId (neo) · asOf (ảnh số) · RANGE (chuỗi) — không gộp 1 control mơ hồ  
- [ ] Position = điểm cuối / asOf — **không** trung bình dải  
- [ ] Sim modal: kế thừa kỳ lúc mở · local giả định · không ghi periodId im lặng  
- [ ] Grain + preset khớp domain (CF=W/D · APAR=M+asOf · CFO=Q…)  
- [ ] Đổi control → cascade `fd:time-change` / status 1 dòng đọc được  
- [ ] `data-fd-formula-refs` / `#n` từ formulas-map khi có KPI chuỗi  

**Recursive quick pass (Gate #14):**

- [ ] **R0–R26** đã xét (bone · park · ECharts · control · width · border · vtable · gap · tab · **Spec Pack**)  

**Ngôn ngữ nghiệp vụ quick pass (Gate #27):**

- [ ] Thuật ngữ mới đã có trong [`thuat-ngu/dictionary.json`](../../05-experience/thuat-ngu/dictionary.json) kèm nguồn VN  
- [ ] Nhãn màn = `label_vi` (+ `symbol` trong ngoặc nếu có) — không EN trần  
- [ ] `python fn-screen/_tools/gate-vn-terms.py` → 0 vi phạm (cùng `build-spa.ps1`)  
- [ ] Định nghĩa dài → `UI-EXPLAIN` / nơi tra cứu, không nhồi L1  

**Chi tiết → modal quick pass (Gate #28):**

- [ ] Ô / chú thích dài đã rút còn 1 câu kết luận + nút **Chi tiết**  
- [ ] Modal: tiêu đề đúng dòng · nhóm gạch đầu dòng · không đoạn văn dài · không API làm nội dung chính  
- [ ] `python fn-screen/_tools/gate-chi-tiet.py` → 0 · modal có `data-fd-size-locked` sau mở  

**CRUD modal quick pass (Gate #29):**

- [ ] Thêm/Sửa/Xóa mở `FdCrud` (hoặc modalMask form đủ ô) — không `prompt` / không nhập L1  
- [ ] Validate chặn Lưu · xem trước ảnh hưởng khi nuôi cảnh báo  
- [ ] Sau lưu: bảng + chart + trạng thái nháp đổi  
- [ ] `python fn-screen/_tools/gate-crud.py` → 0  
- [ ] Không chỉ “mẹo chat” — luật mới lặp lại đã ghi vào Recursive Constitution §3  

**Accumulation:** [§2 Accumulation Lock](#accumulation-lock) (cùng file — không còn `ACCUMULATION-LOCK.md` lẻ)  
After material **SPA** change → `fn-screen/quality/` (Lane E)  
One-shot audits → archive (not Gate criteria).

## §2 Accumulation Lock

# Accumulation lock

**Ops:** [`../../RULES.md`](../../RULES.md) · **Law:** FINAL-CONSTITUTION §9 · Continuous Validation §17

## Diagnosis (locked)

SPA must answer: **what must the manager decide in 30 seconds?**  
Not: showcase every analysis capability.

| Prefer | Avoid |
|--------|--------|
| One decision question | Capability museum |
| Position + gap + evidence | Orphan cards / narrative-only |
| Delete surplus | Keep “because it exists” |
| Same pattern across domains | Domain expansion while surplus remains |

## Rules

1. Không được giữ component chỉ vì đã tạo.  
2. Until core pattern is clean: **no** AR/Credit expansion, **no** new chrome features.  
3. After material delete/simplify: update `fn-screen/quality/` Quality Report (Lane E).

Detail history (not law): `_archive/validation-reports/`.

## §3 Hypothesis Register

# SPA Financial Hypothesis Register

**Authority:** Continuous Validation (thin) · FINAL-CONSTITUTION §2 · Gate  
**Updated:** 2026-07-25 — recursive unify: **48/48** screens have `.dd-header` + business question

Every screen must have a Business Question. Analysis screens need full hypothesis; Utility/Setting may use Role notes.

---

## Decision (PASS chrome)

### HOME-00
```
Business Question: Doanh nghiệp đang ở đâu và cần chú ý việc gì trước?
Hypothesis: Công nợ quá hạn và cam kết vay sát ngưỡng siết khả năng xin hạn mức trước tăng trưởng.
Validation: PASS chrome · PARTIAL density
```

### MAIN-CF-01
```
Business Question: Doanh nghiệp có đủ tiền để chi trả các cam kết trong kỳ tới không?
Validation: PASS — reference Decision pattern
```

### MAIN-CF-02
```
Business Question: Doanh nghiệp có đủ dòng tiền để đáp ứng nghĩa vụ trong 13 tuần tới không?
Validation: PASS
```

### MAIN-CF-03
```
Business Question: Chuỗi LCTT (B03) đang nói gì về khả năng tạo tiền từ hoạt động?
Validation: PASS Header · Position · Trend · Sim/Impact (rehearsal labeled → CF-02)
```

### MAIN-CF-04
```
Business Question: Rủi ro tỷ giá đang đe dọa dòng tiền và cam kết vay thế nào?
Validation: PASS chrome + Position + Trend + Sim (DEFER · → SET-CF-03)
```

### MAIN-CFO-01 … MAIN-CFO-09
```
CFO-01: PASS Position + Trend + Sim (→ CFO-04)
CFO-02: PASS (reference)
CFO-03: PASS Position + Trend + Sim (→ CFO-04)
CFO-04/05: PASS (reference)
CFO-06…09: PASS Position + Trend + Sim (labeled · Accumulation: no expand)
```

---

## Intake / Governance

| Screen | Business Question | Note |
|--------|-------------------|------|
| MAIN-DATA-01…06 | Đủ tín hiệu / BCTC / NH / công nợ / drivers / lịch sử? | Intake · labeled minh họa |
| MAIN-GOV-01 | Kỳ đã đủ đồng bộ để chốt số? | Theatrical chốt — minh họa |
| MAIN-FORM-01/02 | Công thức tham chiếu? | Không cửa vào SP |

---

## Utility / Setting / UI

| Screen | Business Question |
|--------|-------------------|
| SET-* | Tham số / ngưỡng / kỳ / quyền đang nuôi quyết định nào? |
| UI-EXPLAIN | Chỉ số nghĩa gì · nguồn · độ tin? |
| UI-PERIOD-BAR | Period spine neo thế nào? |

---

## Explore

| Screen | Business Question | Note |
|--------|-------------------|------|
| MAIN-SIIF-00 | SIIF có liên quan quyết định nội địa kỳ này? | Ngoài MVP · minh họa |
| OBSERVE-00 | Thông tin DN nào cần nắm trước quyết định? | Support shell |

---

## Register rule

New screen → add entry **before** build. Blank question → Gate **STOP**.  
Next deepen (not expand): migrate PARTIAL Decision screens to full Position → Trend → Sim → Impact.
