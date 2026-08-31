---
name: rules-01-recursive-deployment
description: >-
  01.02  ERecursive Deployment (R0–R26). Numbered rules leaf  Esingle SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 01.02  ERecursive Deployment (R0–R26)

## Mục lục (§1…§1)

1. [Recursive Deployment Constitution](#recursive-deployment-constitution)

## §1 Recursive Deployment Constitution

# SPA Recursive Deployment Constitution

**Document:** `02_recursive-deployment/SKILL.md`  
**Path:** `skills/rules/01-constitution/02_recursive-deployment/SKILL.md`  
**Authority:** Subordinate to [`01_final/SKILL.md`](../01_final/SKILL.md) · Ops [`../../RULES.md`](../../RULES.md) · Pack [`../README.md`](../README.md)  
**Status:** **Mandatory** for mọi đềEquy SPA (sửa / thêm / polish màn)  
**Date:** 2026-07-25  

> **Trigger:** User nói **«đềEquy»** / recursive = **Lane E**  Eđọc **Best-First** [`../05_best-first-recursive/SKILL.md`](../05_best-first-recursive/SKILL.md) **trước**, rồi checklist R0–R26 file này ↁEtriển khai `fn-screen/` ↁESPA.  
> **Không** áp dụng khi sửa Vue `uk.fn` (Lane C/D)  Exem `fn-router.mdc`.  
> **Meta-luật:** Pattern học được **≥ 2 lần** qua đềEquy ↁE**thăng** vào file này (hoặc Gate/SSOT nó trềEtới).  
> ĐềEquy tiếp theo **không được quên**  EBest-First đến TERMINATION + checklist §3 trước khi code.

Không cạnh tranh FINAL. Không viết lại dài báo cáo. ChềE**chốt lặp lại**.

---

## 1. Meta-luật thăng cấp

```
Quan sát lặp (Wave N, N+1, …)
  ↁEGhi 1 dòng Quality Report (trước/sau)
  ↁENếu vẫn cần nhắc ềEWave sau ↁEthêm vào §3 checklist này
  ↁEWire Gate / RULES pointer (không copy nguyên văn dài)
```

**Cấm:** đềE“mẹo session EchềEtrong chat  Emất khi sang agent khác.

---

## 2. Chuỗi đọc mỗi lần đềEquy (bắt buộc)

1. [`../05_best-first-recursive/SKILL.md`](../05_best-first-recursive/SKILL.md)  E**Best-First · SEALED baseline · FRONTIER · TERMINATION**  
2. [`../../RULES.md`](../../RULES.md) §3 + §15 E6 · [`../README.md`](../README.md)  
3. File này (§3 checklist)  Egồm **R-BF** + **R26 Spec Pack** khi đụng tài liệu Screen/Modal  
4. Gate [`../../08-validation/01_gate/SKILL.md`](../../08-validation/01_gate/SKILL.md)  
5. **Một** SSOT cần cho việc đang làm (Reference UX / Time-series / IA / Template §0)  
6. Corpus: domain README + formulas-map · Package `fn-screen/`  
7. Sửa `fn-screen/src/{FIN}/` (+ spa chrome) ↁE`build-spa.ps1` ↁE1 dòng Quality Report  

---

## 3. Checklist đềEquy (STOP nếu bềEtrống)

Mỗi màn / mỗi batch Wave  Etrả lời rồi mới commit thay đổi:

| # | Luật đã lặp lại | Làm gì | SSOT |
|---|-----------------|--------|------|
| R-BF | **ĐềEquy = Best-First + EXPAND đến TERMINATION** | FRONTIER T1–T6 · P0 override · ANALYZE→M*→SEAL→EXPAND · cấm hỏi A/B · cấm END khi còn T5≥1 | [`../05_best-first-recursive/SKILL.md`](../05_best-first-recursive/SKILL.md) |
| R0 | **Role trước chrome** | `data-dd-role` + nav tab đúng IA | Role Map · IA · Gate #0/#12 |
| R1 | **Một câu hỏi / một màn** | `dd-header` kicker đúng role | Reference UX · Gate #1/#11 |
| R2 | **Xương CF-01** | hỏi ↁEđo (Position/table) ↁEviệc ↁEthử/đào sâu | Reference UX |
| R3 | **Composition** | Main · Tab · Modal · Table · Chart · Button | Template §0 · Gate #10 |
| R4 | **Table‖Chart = 50/50 trái–phải** | Ưu tiên tuyệt đối trên **L1 + modal** khi đủ chềE(≥640px). Position+Focus không ghép chart. Trend keep = `fd-viz-pair` nếu có bảng chuỗi. **ChềE* dùng xếp dọc / cách khác khi không đủ chềEhoặc ≥3 viz không ghép được. Runtime `ensureTableChartFiftyFifty` mỗi refresh | Template §0 · CSS · product-modals |
| R5 | **Không hash-jump L1** | CTA = việc trên màn / modal; sang màn = **menu trái** | Focus Pattern |
| R6 | **Sim / Kết quả / Guide / Explain ↁEmodal** | không phá L1 | Focus Pattern |
| R7 | **Ba trục thời gian** | `periodId` ≠ `asOf` ≠ RANGE; Position = **điểm** | Time-series · Gate #13 |
| R8 | **Timebar đúng domain** | CF=13W · APAR=24M+asOf · CFO=8Q | Time-series §7 |
| R9 | **Neo công thức** | `data-fd-formula-refs` / `#n` từ formulas-map  Ekhông bịa | formulas-map · RULES §15 |
| R10 | **Intake/Setting = corpus** | không “ngoài sản phẩm E không Position+Sim giả | Role Map |
| R11 | **Defer trung thực** | banner / role-note tham chiếu | Role Map |
| R12 | **Tiền đọc được** | tỷ / triệu trên L1  Ekhông hàng chục sềE0 | Reference UX nợ |
| R13 | **Accumulation** | không domain mới khi core chưa PASS; ưu tiên DELETE | Accumulation Lock |
| R14 | **SSOT markup** | Package `fn-screen/`: sửa `src/{FIN}/` (+ `spa/` chrome/runtime) ↁE`build-spa.ps1`; **cấm** tay `spa.html` | RULES · ADR package |
| R15 | **Chart = ECharts** | Mọi biểu đềEmới/sửa: `echarts` + `.chart-host` · **cấm** CSS bar/waterfall làm chart chính | RULES §17 |
| R16 | **L1 = tiếng người dùng** | Timebar/status: câu VN ngắn · **cấm** path/`CT neo`/jargon trên L1. Neo CT: attribute + Explain. **Cấm museum builder-note** (`.dd-note` / toolbar mô tả layout · FILING/G4/UI-PERIOD · «Sang màn menu trái» · meta kỳ tĩnh)  EchềEgiữ Focus/cảnh báo nghiệp vụ 1 câu VN | Reference UX · RULES §18 · Control Grammar |
| R17 | **Main xương · dư ↁEmodal** | L1 = **hỏi ↁEVùng 1 Chức năng màn ↁEVùng 2 timebar ↁEPosition ↁEFocus** (+≤1 trend keep). Vùng 1 ngay dưới H1 (trước timebar); Focus không nút trùng. Evidence ↁEpark / modal. **ÁEchú thích dài ↁEnút «Chi tiết» ↁEmodal gạch đầu dòng** (Gate #28). **Thêm/Sửa/Xóa ↁEmodal form** (Gate #29 · `fd-crud.js`)  EL1 không nhập liệu danh mục | product-modals · Reference UX · Gate #28 · Gate #29 |
| R18 | **Control theo nghiệp vụ · một khối lấy sềE* | Chọn đúng tập theo **sềEđang lấy** (ma trận §3)  Ekhông dump, không bềEsai. Mỗi control: **tên VN · loại · vai trò**. Layout = `.fd-timebar__fetch` (preset · asOf · range · Áp dụng) + status  E**cấm** form rời / Apply trôi. Preset ↁErange sync readonly. **Nút Chi tiết** = control chuẩn (cùng chiều cao); không tooltip cho nội dung dài | [`SPA-CONTROL-GRAMMAR.md`](../08-validation/SPA-CONTROL-GRAMMAR.md) · Gate #28 |
| R19 | **Modal size = nội dung · rồi khóa** | Khi mềE đo max nhu cầu table‖chart (mọi pack/tab). Snap sm→screen. **Khóa W×H** (`data-fd-size-locked`). Đổi tab **không** refit. Cấm “to cho đẹp E Modal Chi tiết: khóa sau render nhóm gạch đầu dòng | Control Grammar §5 · product-modals · Gate #28 |
| R20 | **Border = chia vùng dữ liệu** | Panel border **chềEkhi** màn lớn cần tách **nhiều vùng** khác loại (table‖chart · table · khối nút…). Modal = 1 khung `.fd-mflow__live`. L1 = `.fd-l1-board` khi ≥2 vùng / pair lone. **Đã chia** (`.fd-vtable` · trong live · trong board) ↁE**không** khung thừa | JP §3d |
| R21 | **≥2 table ↁEtab-nav  Econtent** | **Mọi màn L1 + mọi pack modal:** ≥2 khối **table** / **table‖chart** / **chart** ↁE`.fd-vtable` = **nav  Econtent**. Marker `data-fd-vtable-label` · explode `grid-2>.card` · host `main`/`home-board`/mọi `.panel` live. Shell support rỗng ↁEhoist pair L1. `refresh` đềEquy **mọi** `screen-section`. Pair tab = 50/50 (R4) | product-modals · Reference UX |
| R22 | **Gap grammar** | Mọi khối L1/modal có khoảng cách 4 phía theo token `--fd-gap*` (xs8/sm12/16/lg20/xl24). Stack = flex/grid `gap`  E**cấm** dính sát / margin:0 nuốt khoảng. Pair/board/card-b/live đều có gap+padding | [`JP-VISUAL-SYSTEM.md`](../06-visual-system/JP-VISUAL-SYSTEM.md) §3e |
| R23 | **Shell hug-content · scroll chềEkhi overflow** | `prefer` = cao theo rows thật (+ inset). `prefer ≤ avail` ↁEheight hug / max-height none  E**cấm** ép viewport/softCap/min 440. `prefer > avail` ↁEmaxHeight=avail, cuộn trong pane. `overflow-y:auto` chềEkhi scrollHeight>clientHeight. Pair/chart không kéo shell cao giả. Resize/tab ↁEtính lại | product-modals |
| R24 | **Gap bằng nhau** | Trong **cùng một khung** (live / vtable / board / pair): padding L=R=T=B **cùng 1 token**; `gap` giữa các con **cùng 1 token**. **Lồng khung:** inset ngoài→trong đều 4 cạnh. `scrollbar-gutter: stable both-edges`. **Cấm** pad lệch / bảng hẹp lệch phải | JP §3e · spa-product.css |
| R25 | **Tab-nav sát panel** | `.fd-vtable`: live có vtable ↁE`fd-live--vtable` pad **0**; nav pad L/R **0** · inset content = `--fd-gap-xs`. **Cấm** pad kép live+nav làm tab cách border quá xa | JP §3d · spa-product.css |
| R26 | **Spec Pack + Critical + Visual** | Package: `fn-screen/`  Emỗi FIN (Main+Modal) = **Screen Detail** doc+content+`section.html`+`screen.js`+`screen.css`; `spa/` = shared chrome+build only. Reviews: `fn-screen/reviews/`. Skills: `generate-screen-doc\|content\|review`. Critical≥5 + Visual. Item `{FIN}-NNN`. **Cấm** Rule/Prompt/Review trong `fn-screen/` · sửa tay `spa.html` · CSS nghiệp vụ màn trong global spa | [`SPA-SCREEN-SPEC-PACK.md`](../08-validation/04_spec-pack/SKILL.md) · [ADR](./04_generation-and-adr/SKILL.md) · [`.claude/skills/fn-screen/README.md`](.claude/skills/.claude/skills/fn-screen/README.md) |

---

## 4. Thứ tự Wave mặc định (khi user nói “đềEquy tiếp E

Nếu user không chềEWave cụ thềE làm theo:

```
T (time-series / CT) ↁEpolish Position tooltip #n
  ↁESetting form (optional)
  ↁEHOME dedupe KPI
  ↁESTOP nếu chềEcòn beauty / domain expansion
```

Tracker: [`../08-validation/SPA-UX-COMPLIANCE.md`](../08-validation/SPA-UX-COMPLIANCE.md).

---

## 5. Khi phát hiện pattern mới lặp lại

1. Đặt tên ngắn (vd. “Table‖Chart 50/50 E.  
2. Thêm **một hàng** vào §3 (hoặc sửa hàng đã có).  
3. TrềESSOT chi tiết  Ekhông nhồi toàn bềEvào hiến định này.  
4. Cập nhật Gate checkbox nếu cần STOP/GO.  
5. Quality Report: `Promoted to Recursive Constitution §3-Rn`.

---

## 6. Liên kết

| Doc | Việc |
|-----|------|
| FINAL §9 | Continuous Validation + **file này** |
| Continuous Validation | Loop + living docs |
| RULES §16 | Bắt buộc checklist §3 mỗi đềEquy |
| Gate | #0 E3 + Recursive pass |
| Compliance | Wave tracker |
