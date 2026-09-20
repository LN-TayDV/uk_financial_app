# SPA UX Compliance — đệ quy 48 màn vs Reference UX

**Authority:** [`SPA-REFERENCE-UX.md`](./SPA-REFERENCE-UX.md) · Gate **#0–26** · Recursive **R0–R26**  
**Corpus:** `10-domain/` + formulas-map · runtime `fn-screen/`  
**Recursive law:** [`../01-constitution/SPA-RECURSIVE-DEPLOYMENT-CONSTITUTION.md`](../01-constitution/SPA-RECURSIVE-DEPLOYMENT-CONSTITUTION.md)  
**Updated:** 2026-07-26  

Status: `PASS` = xương đúng role · `PARTIAL` = đủ khung, thiếu polish · `NEXT` = việc đệ quy tiếp

> Mỗi Wave: Recursive §3 (**R0–R26**) → sửa `fn-screen/` → `build-spa.ps1`.  
> Playbook: [`SPA-RECURSIVE-UX-SKILL.md`](./SPA-RECURSIVE-UX-SKILL.md) · skill [`agent-skills/spa-recursive-ux`](./agent-skills/spa-recursive-ux/SKILL.md).  
> **R17 SSOT:** H1 → Vùng 1 Chức năng màn → Vùng 2 timebar → Position → Focus (không định nghĩa lại ở đây).

---

## Wave R18-fetch — Timebar phân bổ theo ma trận (PASS 2026-07-26)

| Check | Status |
|-------|--------|
| Ma trận controls CF/APAR/CFO (8 màn decision) | PASS |
| `.fd-timebar__fetch` + tên VN / kind / vai trò | PASS |
| Không form rời · Apply sát cụm · preset→range sync | PASS |
| Gate `_gate-timebar-matrix.js` 8/8 · build-spa | PASS |
| Control Grammar §4 + Constitution R18 cập nhật | PASS |

## Wave L1-bone — R17 Vùng1→timebar→Position→Focus (PASS 2026-07-26)

| Hạng mục | Status |
|----------|--------|
| R17: Vùng 1 Chức năng màn **dưới H1, trước timebar** | PASS |
| Primary = Sim · Guide/Nguồn = utils | PASS |
| slim topbar + meta Kỳ/Nguồn · ẩn Phạm vi jargon | PASS |
| R18: mode/grain ẩn khi không trong `data-fd-controls` | PASS |
| hide blank Position cols · museum sections park | PASS |
| Gate `_gate-l1-bone.js` decision batch | PASS |
| Control Grammar layout + Constitution R17 cập nhật | PASS |

---

## Wave R26 — Spec Pack Screen/Modal (honest PASS 2026-07-26)

| Hạng mục | Status |
|----------|--------|
| Recursive **R26** + Gate #26 + `SPA-SCREEN-SPEC-PACK.md` | PASS |
| **111** bodies (`*-doc` + `*-content`) | PASS |
| **Gold** Critical+Visual | **5** — `FIN009` + `FIN009A–D` |
| **BASELINE** reviews | **106** — scaffold; gold on touch |
| `_RECURSIVE-DEPTH-5.md` counts + semantics | PASS (honest — không claim 111 gold) |
| Skills `generate-screen-*` + Cursor rule | PASS |
| Visual Quality mandatory (law + gold FIN009*) | PASS |

---

## Wave R25× — Tab sát panel + R20 vùng dữ liệu (PASS 2026-07-26)

| Wave | Focus | Status |
|------|--------|--------|
| 1 | R25 CSS: live--vtable pad 0 · nav flush | PASS |
| 2 | R20: dialog không board border lồng | PASS |
| 3 | Runtime `fd-live--vtable` + board theo vùng | PASS |
| 4 | Promote R25 Constitution/Gate/JP | PASS |
| 5 | build-spa | PASS |

Smoke: APAR-02 → Số kiểm chứng → tab dọc sát mép trái khung live.

---

## Wave 10× — Đệ quy ổn định toàn SPA (PASS 2026-07-26)

| Wave | Focus | Status |
|------|--------|--------|
| 1 | R17 bone + park | PASS |
| 2 | R18 timebar hàng 2 + Apply refresh · markers MAIN-* | PASS |
| 3 | R20 border chỉ khi cần chia | PASS |
| 4 | R21 vtable + labels pair/stack | PASS |
| 5 | R4 + R23 fit shell/rows | PASS |
| 6 | R24 equal gaps | PASS |
| 7 | R5 neutralize hidden hash-btn · L1 peek · audit smart | PASS |
| 8 | R15 ECharts no-regression | PASS |
| 9 | R19 modal lock no-regression | PASS |
| 10 | Promote Gate #20 · Recursive UX skill · Quality log | PASS |

Smoke: `#MAIN-CF-01` · `#MAIN-CF-03` · APAR-02 → Số kiểm chứng.  
Skill cập nhật: `skills/rules/08-validation/SPA-RECURSIVE-UX-SKILL.md`.

---

## Wave 0–2 · L · 3–5 — DONE

Phân loại · kicker/focus · decision daily · table‖chart 50/50 · drill/intake/defer hash strip — xem Quality Report.

---

## Wave T — Time-series (PASS khung 2026-07-25)

SSOT: [`SPA-TIME-SERIES-INTERACTION.md`](./SPA-TIME-SERIES-INTERACTION.md) · Gate #13 · RULES §15 corpus

| Màn | Grain | Preset | asOf | CT neo (`formulas-map`) | Status |
|-----|-------|--------|------|-------------------------|--------|
| MAIN-CF-01 | W | 13W | Y | #12 · #13 | PASS ref |
| MAIN-CF-02 | W | 13W | Y | #12 · #173 | PASS |
| MAIN-APAR-01 | M | **24M** | **Y** | **#17 · #97** | PASS |
| MAIN-APAR-02 | M | **24M** | **Y** | **#19 · #97** | PASS |
| MAIN-CFO-01 | Q | **8Q** | Y | #30 · #22–25 · #141 | PASS |
| MAIN-CFO-02 | Q | **8Q** | Y | **#399 · #236 · #397** | PASS |
| MAIN-CFO-08 | Q | **8Q** | Y | #146 SGR / EFN | PASS |
| SET-SYS-05 | — | periodId | asOf+grain | neo app | PASS |
| CF-03 | Y | **5Y** / 3Y | **Y** | **#4 · #10** | **PASS** |

Runtime: `FdTimeContext` · preset `12M/24M/4Q/8Q/4W/13W/90D/3Y/5Y` · `data-fd-formula-refs` (attribute only) · `paintTimeSeriesViews`.

---

## Wave T+ — CF-03 · CT tooltip · APAR filter (PASS 2026-07-25)

| Hạng mục | Status |
|----------|--------|
| CF-03 `data-fd-timebar` 5Y/3Y + neo #4/#10 | PASS |
| Position neo CT (title/`data-fd-ct`, không chip L1) | PASS |
| APAR-01/02 chuỗi `data-period` lọc theo from/to | PASS |

---

## Wave R16 — L1 VN · timebar chỉnh thể (PASS 2026-07-25)

| Hạng mục | Status |
|----------|--------|
| Bỏ `data-fd-formula-note` / path formulas-map trên L1 | PASS |
| Status 1 câu VN (không RANGE·Position·CT) | PASS |
| Timebar rows: controls → presets → status (8 màn) | PASS |
| Ẩn Độ hạt (theo preset) · nhãn Cách xem / Số tại ngày | PASS |
| Chip `#n` → `title` + `data-fd-ct` | PASS |

---

## Wave M — Main xương · dư → modal (PASS 2026-07-25)

| Hạng mục | Status |
|----------|--------|
| R17 + `applyMainBonePark` (CF/APAR/CFO Decision) | PASS |
| Evidence / kịch bản / B03 / tabs → `data-fd-park` · nút **Số kiểm chứng** | PASS |
| ≤1 trend `data-fd-l1="keep"` trên Main | PASS |
| CF-01 ẩn KPI wall trùng Position · CF-02 1 CTA sim · CFO-02 default covenant | PASS |

---

## Wave C — Control grammar theo nghiệp vụ (PASS 2026-07-25)

| Hạng mục | Status |
|----------|--------|
| `SPA-CONTROL-GRAMMAR.md` + R18 | PASS |
| `data-fd-controls` CF=preset+asOf+range · APAR month-range · CFO preset | PASS |
| Date-range `.fd-daterange` ngang (Từ→Đến) | PASS |
| `applyControlGrammar` ẩn mode khi không khai báo | PASS |

---

## Wave H — HOME KPI dedupe · DATA/GOV/SET R17 (PASS 2026-07-26)

| Hạng mục | Status |
|----------|--------|
| HOME-00: ops → `data-fd-park` · pulse bỏ KPI trùng Position (tiền / CCC) | PASS |
| MAIN-DATA-* / MAIN-GOV-*: status/dropzone L1 · tabs·KPI·hub·panel → park | PASS |
| SET-*: form/`ix-panel` đầu L1 · tabs/panel phụ → park | PASS |
| `hasSupportContent` + `collectSupportPacks` mở rộng HOME/DATA/GOV/SET | PASS |

---

## Wave W — Modal width theo nội dung thật · R19 (PASS 2026-07-26)

| Hạng mục | Status |
|----------|--------|
| Đo chỉ panel hiện · bỏ legacy/hidden/chart giả | PASS |
| `needPx` → sm/md/lg/xl/screen (cap 1280) · mặc định md 640 | PASS |
| CF-02 Cơ sở (tóm tắt) → hẹp; không cột trống legacy | PASS |
| Đổi tab → `refitSupportDialogSize` | SUPERSEDED (W-lock) |
| Promoted Recursive **R19** | PASS |

---

## Wave W-lock — Modal size cố định sau khi chốt (R19) (PASS 2026-07-26)

| Hạng mục | Status |
|----------|--------|
| Mở → `measureSupportSession` (max mọi pack/pane) → lock | PASS |
| `data-fd-size-locked` + `.fd-dialog--size-locked` (height cố định) | PASS |
| Đổi tab ngang / tab dọc → **không** refit W×H | PASS |
| Đóng / mở modal khác → unlock | PASS |
| Recursive R19 / Control Grammar §5 / Gate #19 cập nhật | PASS |

---

## Wave B — Border grammar · 1 khung (R20) (PASS 2026-07-26)

| Hạng mục | Status |
|----------|--------|
| JP-VISUAL §3d: lúc nào có/không border | PASS |
| Modal: chỉ `.fd-mflow__live` viền · x-card = hairline | PASS |
| Xóa legacy chart/table CF-02 (Accumulation DELETE) | PASS |
| Promoted Recursive **R20** | PASS |
| L1 `.fd-l1-board` quanh table‖chart (CF-01 trend…) · `ensureL1BoardPanels` | PASS |

---

## Wave V — Tab dọc mọi khối số (R21) (PASS 2026-07-26)

| Hạng mục | Status |
|----------|--------|
| `ensureVerticalTableTabs` khi pack ≥2 khối (table · pair · chart) | PASS |
| CFO-08 EFN: Tham số / Độ nhạy / EFN 8Q = 3 tab dọc | PASS |
| Đổi tab dọc → `refitSupportDialogSize` | SUPERSEDED (W-lock: size cố định) |
| APAR-02: Aging / Lịch / DPO pair / spark = tab dọc (không stack · không cột 3) | PASS |
| Scope: **mọi** pack kiểm chứng (không chỉ APAR-02) | PASS |
| Promoted Recursive **R21** (table · table‖chart · chart) | PASS |
| Đệ quy **mọi** `screen-section` + host `home-board` / panel live / `data-fd-vtable-label` / explode `grid-2>.card` | PASS |
| Empty support → hoist `.grid-2.fd-table-chart` vào L1 keep (CF-03…) | PASS |

---

## Wave G2 — Gap bằng nhau R24 (PASS 2026-07-26)

| Hạng mục | Status |
|----------|--------|
| `.fd-mflow__live` padding đối xứng `--fd-gap-sm` (hết `3px` lệch phải) | PASS |
| `scrollbar-gutter: stable` thay vì ăn padding | PASS |
| vtable nav/content padding L=R=T=B cùng token | PASS |
| Promoted Recursive **R24** + JP §3e Equal gaps | PASS |

---

## Wave P — Table‖chart trái–phải 50/50 (R4 enforce) (PASS 2026-07-26)

| Hạng mục | Status |
|----------|--------|
| CFO-02 covenant: `fd-viz-pair` markup | PASS |
| `ensureTableChartFiftyFifty` tách chart khỏi `.table-wrap` | PASS |
| Modal CSS: 2 cột ≥640px | PASS |
| Tab dọc **không** tách board/pair (R4 > R21) · pane giữ 50/50 | PASS |
| L1 CF-01: trend bảng‖chart trong `fd-viz-pair` (không orphan dọc) | PASS |
| `ensureTableChartFiftyFifty` trên mọi refresh L1 | PASS |

---

## Wave G — Gap grammar · mọi khối có khoảng cách (R22) (PASS 2026-07-26)

| Hạng mục | Status |
|----------|--------|
| Token `--fd-gap*` (xs→xl) · stack flex/grid gap L1 + modal | PASS |
| Pair/board/card-b/live padding · cấm dính sát | PASS |
| APAR-02: `data-fd-evidence` park đúng + gap trong modal | PASS |
| Promoted Recursive **R22** · JP §3e · Gate #22 | PASS |

---

## Đệ quy tiếp (theo Recursive Constitution §4)

1. Sim modal — checklist Control Grammar §6  
2. Explain modal = chỗ hiện CT `#n`  

Pattern mới lặp ≥2 lần → thăng Recursive Constitution §3 + Gate.

---

## Rule

Mỗi màn sửa → Gate · Recursive §3 · formulas-map · build-spa · Quality Report.
