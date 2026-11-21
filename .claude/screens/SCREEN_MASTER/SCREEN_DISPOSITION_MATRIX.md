# SCREEN DISPOSITION MATRIX — P1 (72 groups)

> Recommendation only (KEEP / REWORK / MERGE / SPLIT / DELETE / REVIEW / UNKNOWN).
> No action executed. Basis: `PROTOTYPE_INVENTORY` completeness + `MISMATCH`/`DUPLICATE`
> registers + financial-layout fit (s4 chain + FINANCIAL_PATTERN_CATALOG).
> Per-context rollup table below; per-row rationale in registers.

## Rollup (72 groups)

> ⚠️ **WP6 (2026-11-06): 5 gate đã CLOSED at `audit/DECISIONS.md`** — P1 recommendation
> dưới vẫn là *P1 audit*; nơi nó mâu thuẫn DECISIONS, DECISIONS thắng: **CFN SPLIT
> (M-06) deferred → P5** (re-derive ALGO↔SPEC trước, ghi M-13); **SYS/107 DELETE**
> (M-02 confirmed); **AUTH/001 REGISTER** (M-03 confirmed); **D-01 CAS owns, D-04 FRM owns**.

| Context | Groups | KEEP | REWORK | MERGE | SPLIT | DELETE | REVIEW/UNKNOWN |
|---|---|---|---|---|---|---|---|
| PFL | 2 (001,002×6var) | 002(c,d) | 001, 002(a,b,e,f) | — | — | — | — |
| SEC | 3 | 001,003 | 002(b chart SoT w/ TSX) | — | — | — | — |
| ORD | 2 | — | 001,002 (**M-01 HIGH**) | — | — | — | — |
| ACC | 6 | 005,101,102 | 001 (**D-01**),002,003 | — | — | — | — |
| ANL | 2 | — | 001 (mixed tabs),002 (**D-05**) | — | — | — | — |
| APA | 5 | 002,003,101,102 | 001 (filter layout) | — | — | — | — |
| CAS | 5 | 001 (SoT owner after D-01) | 002,003,101,102 | — | — | — | — |
| CFN | 6 | 101 | **001–004 SPLIT** (M-06) | — | 001,002,003,004 | — | 102 (D-04) |
| DAT | 14 | 001–006,101–104 | — | **200–202 → 001/002** | — | — | 007 (new) |
| FRM | 4 | 001,002 | 101,102 (D-04) | — | — | — | — |
| GOV | 2 | 001 | 002 (thin) | — | — | — | — |
| HOM | 1 | 001 | 001 (**D-06 clarify**) | — | — | — | — |
| SET | 4 | 001 | 002,003,004 | — | — | — | — |
| SYS | 7 | 101–106 | 103–106 (Tier-3 tokens) | — | — | **107 (M-02, missing)** | — |
| TAX | 2 | 001,002 | — | — | — | — | — |
| TSX | 8 | 001,101,102 | 002b heatmap (F-B-02),003 | **001/002 review** | — | — | 001b,c |
| UID | 2 | 001,002 | — | — | — | — | — |
| AUTH | 1 | — | — | — | — | — | **001 (M-03)** |

## Totals
- **KEEP ≈ 22** (provisioned + tested + financial-fit).
- **REWORK ≈ 38** (structure exists; debt = layout/control (F-B), Tier-3 tokens, i18n, or domain-semantic (ORD)).
- **MERGE ≈ 5** (DAT/200–202 → DAT/001,002; ACC/001↔CAS/001 metric SoT).
- **SPLIT ≈ 5** (CFN/001–004 each need own layout for DuPont/ROIC/FCFF/WACC).
- **DELETE = 1** (SYS/107 — missing on disk, dead registry row).
- **REVIEW/UNKNOWN ≈ 5** (AUTH/001 unregistered; TSX/001b,c; DAT/007; CFN/102 vs FRM).

## Decision gates (before any MERGE/SPLIT/DELETE in later phases)

> **Trạng thái (2026-11-06, WP6):** gate 2–5 **CLOSED at `audit/DECISIONS.md`**
> (mở khóa P4/P5 như ghi). Gate 1 (M-01) đã CLOSED trước đó ở P2 (2026-11-05, Option A).
> Quyết định = "CLOSED-on-evidence": rationale từ disk; **caveat chưa đóng ghi trong DECISIONS.md**
> (P4/P5 không tự xử phần caveat).

1. **M-01 ORD semantics** — **CLOSED (P2, 2026-11-05, user Option A)**: `ORD` = design-intent trade-order, distinct from runtime `ffr` "đơn vị tổ chức" → ORD reconstruction giữ semantic, không align runtime. (`domain/DOMAIN_REVALIDATION.md §M-01`.)
2. **M-06 CFN split** — **CLOSED (WP6, 2026-11-06): RE-SCOPE — không split 4-layout ngay.** Premise "all 4 SDL-B/T2" đã stale (CFN/003 = SDL-G trên disk). Deeper defect = **M-13 (ALGO↔SPEC mismatch, ghi mới)** → **P5 re-derive ALGO↔SPEC trước**, rồi P4 mới quyết layout CFN. Không block phần P4 ngoài CFN.
3. **M-02 SYS/107** — **CLOSED (WP6, 2026-11-06): DELETE** (registry resync). Caveat: legacy-numbering offset (legacy SYS107≈SYS/106) → `git log -p` MATRIX row 59 trước khi xoá.
4. **M-03 AUTH/001** — **CLOSED (WP6, 2026-11-06): REGISTER + PROVISION.** Caveat: i18n prefix `AUTH001_N` vs `AUTH_N`; §36B §12-exemption ruling; provision domain blocked (SPEC = Placeholder, §36A 5 rows <10).
5. **D-01/D-04 metric SoT** — **CLOSED (WP6, 2026-11-06): D-01 CAS/001 owns cash-metric definitions (ACC/001 = movement/breach view, gọi CAS); D-04 FRM owns formula-config (CFN reference FRM catalog) — pair D-04 re-scoped** (CFN/102 hiện là Covenant, register stale; + CFN/102 SPEC/ALGO defect). Caveat: `safetyThreshold` owner (business call).

## Financial-correctness call-outs (must-fix before any KEEP is trusted)
- ORD (M-01), 12 no-runtime-domain contexts (M-09): these screens "work" on mock, but their
  domain chain is unverified. KEEP is *provisional* until P2 domain revalidation passes.
- Matrix/heatmap screens (M-08): KEEP/REWORK only after a shared accessible matrix primitive
  exists (P3).
