---
name: rules-08-recursive-ux-playbook
description: >-
  08.05 — Recursive UX Playbook. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 08.05 — Recursive UX Playbook

## Mục lục (§1…§2)

1. [Recursive UX Playbook](#recursive-ux-playbook)
2. [Recursive Depth-5](#recursive-depth-5)

## §1 Recursive UX Playbook

# SPA Recursive UX (10-wave playbook)

**Authority:** `.claude/rules/01-constitution/02_recursive-deployment/SKILL.md`  
**Gate:** `.claude/rules/08-validation/01_gate/SKILL.md`  
**Body:** `.claude/archive/fn-screen/` (`src/{FIN}/` + `spa/`) → `spa/_tools/build-spa.ps1`

## Meta (học từ sai lầm)

Sau mỗi wave: ghi **1 dòng** Before/After vào Quality Report.  
Pattern lặp ≥2 lần → thăng Recursive Constitution §3 / Gate.  
**Cấm:** mẹo chỉ trong chat; sửa tay `spa.html`.

### Bài học session (ổn định dần)

| Sai lầm đã học | Luật / hành động |
|----------------|------------------|
| Thêm panel border trong layout đã chia (vtable) | **R20** — border chỉ khi *cần chia*; đã chia → chỉ table |
| Timebar rơi đáy sau workspace | **R18** — `ensureTimebarRow2` · `data-fd-row=2` · `data-fd-l1=keep` |
| Padding L≠R vì scrollbar / pad kép content | **R24** — `scrollbar-gutter: stable both-edges`; inset = live only |
| Shell vtable kẹt 280/62vh | **R23** — prefer height theo rows+chart |
| Vtable chỉ vài host | **R21** — mọi screen-section + explode grid cards |
| Áp dụng chỉ set context | Apply → `fd:data-refresh` + `ProductModals.refresh` |
| Audit báo R5 trên `dd-actions` hidden | Audit bỏ hidden/park; convert → `button` + `data-fd-nav-hint` |
| PowerShell nuốt `node -e` regex | Viết `_tools/*.js` rồi `node` file |
| UI đã ổn mà mở feature mới | **R13** — chỉ siết runtime/CSS/audit/skill |
| Tab dọc cách panel border quá xa (pad kép live+nav) | **R25** — `fd-live--vtable` pad 0 · nav L/R 0 · inset xs |
| Thêm panel chỉ vì “có table” | **R20** — panel khi màn lớn chia nhiều vùng loại khác |

## 10 vòng mặc định (toàn SPA)

Mỗi vòng: audit → sửa `fn-screen/` (src/{FIN} + spa chrome/runtime/CSS) → build → 1 dòng QR. Không regression R17/R20–R24 trên CF-01 / APAR-02 / CF-03.

| Wave | Focus | STOP nếu |
|------|--------|----------|
| **1** | R17 bone + park | L1 museum / evidence lộ |
| **2** | R18 timebar hàng 2 + Apply refresh | Timebar đáy màn |
| **3** | R20 border grammar | Hộp trong vtable / live |
| **4** | R21 vtable ≥2 khối | Stack museum |
| **5** | R4 + R23 fit shell/rows | Clip nửa hàng / chart nén |
| **6** | R24 equal gaps | L≠R inset |
| **7** | R5 + R16 | Hash-jump CTA L1 · jargon timebar |
| **8** | R15 ECharts | CSS fake chart |
| **9** | R19 modal lock | Size nhảy khi đổi tab |
| **10** | Promote + skill | Pattern mới chưa vào §3 |

## Checklist mỗi wave

1. Đọc Recursive §3 (**R0–R26**) + Gate dòng liên quan (#0–26)
2. Đọc [`01-constitution/06_financial-decision-intelligence/SKILL.md`](../../01-constitution/06_financial-decision-intelligence/SKILL.md) §1/§5/§29 — màn đang sửa có trả lời được "vấn đề tài chính gì / quyết định gì" không, hay chỉ KPI+chart+table trang trí không có công thức/mô hình đứng sau
3. Chạy `node fn-screen/spa/_tools/_audit-r-recursive.js` (nếu có) + `node fn-screen/spa/_tools/_audit-decision-grammar.js` (ngữ pháp quyết định: dd-header/dd-position/1 CTA chính/hash-jump/chart-table)
4. Sửa `fn-screen/src/{FIN}/` và/hoặc `spa/` (`product-modals.js` · CSS) — **cấm** tay `spa.html`
5. Build: `node fn-screen/spa/_tools/build-spa.js` (máy không có pwsh — dùng bản Node port; `build-spa.ps1` vẫn là bản gốc nếu có pwsh)
6. Smoke: `#MAIN-CF-01` · `#MAIN-CF-03` · APAR-02 → Số kiểm chứng
7. Quality Report 1 dòng + cập nhật Compliance nếu PASS wave

## Khi UI đã ổn định

Không mở domain mới (R13). Chỉ:

- Siết runtime (host/collect/fit)  
- Siết CSS token  
- Thăng luật / cập nhật skill này bằng bài học mới  

## Output sau 10 vòng

- Quality Report entry «10-wave recursive»  
- Gate #20+#21 khớp R20/R21 wording mới  
- Skill này có bảng «Bài học session» cập nhật

## §2 Recursive Depth-5

# R26 Spec Pack — Depth=5 status (honest)

**Law:** [`SPA-SCREEN-SPEC-PACK.md`](../04_spec-pack/SKILL.md) · Gate **#26** · Recursive **R26**  
**Updated:** 2026-07-26

## Counts (SSOT)

| Layer | Count | Path |
|-------|------:|------|
| Bodies (`*-doc` + `*-content`) | **111** | `.claude/archive/fn-screen/src/FIN*/` |
| Reviews total | **111** | `.claude/rules/fn-screen/reviews/` |
| **Gold** Critical+Visual (≥5 rounds + 2 clean) | **5** | `FIN009` · `FIN009A–D` |
| **BASELINE** scaffold (not gold) | **106** | remaining `*-review.md` with `Status: BASELINE` |

> User shorthand “105 BASELINE” ≈ 106 − rounding; **canonical = 106**.

## PASS semantics (honest)

| Claim | Truth |
|-------|--------|
| R26 law + Gate #26 | **PASS** |
| 111 independent body packs | **PASS** |
| Gold depth=5 on all 111 | **FAIL / not claimed** — only FIN009* gold |
| Every surface has a review file | **PASS** (baseline or gold) |
| Baseline = Critical+Visual complete | **No** — deepen via `generate-screen-review` on touch |

## Wave log (architecture)

| Wave | Note | Status |
|------|------|--------|
| 1–4 | Migrate M### → FIN### bodies | DONE |
| 5 | Gold FIN009* + baseline coverage | DONE — no consistency gap in **paths**; depth gap intentional until touch |
| Next | On-touch gold replace BASELINE | Open |

## Stop

Không báo “R26 Depth=5 PASS toàn SPA” khi chỉ có 5 gold. Báo đúng: **111 body · 5 gold · 106 BASELINE**.
