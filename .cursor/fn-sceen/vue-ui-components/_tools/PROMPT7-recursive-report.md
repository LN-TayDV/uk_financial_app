# PROMPT 7 — Recursive Best-First (layout shell)

**ACTIVE_MODE:** `RECURSIVE_LAYOUT_EVOLUTION`  
**SoT_PRIMARY:** `00` contract + `01` playbook  
**SoT_SECONDARY:** `uk.fn/**/view/**` (GAP / phản ví dụ only)  
**Ngày:** 2026-08-01 (re-run)

## Baseline audit (trước vòng)

| Metric | Value |
|--------|-------|
| P0 | 0 |
| P1 | 3 (`home/001`, `cf/001` dashboard · `func/001` nts-modal OK) |
| Score max | 2 (không còn T1/T2 P0) |

## Vòng 1 — ACTIVE = `home/001/a`

| Bước | Kết quả |
|------|---------|
| **1 OBSERVE** | Shell SoT OK: `app-page-layout` + tabs + `#alert` + `#actions` + `app-shell-dialog` explain. Body dùng `app-dashboard-layout` 6 cột + tiles Pulse — “lạ” vs page-only nhưng đúng nghiệp vụ tile density. |
| **2 RESEARCH** | uks.fe: không có `app-dashboard-*` (FN family). Analog: content mật độ KPI trong `.content-area` dưới Area. Guide FN `01-screen-layouts.md`: `app-dashboard-layout` = trang chủ/tổng quan. ≥ evidence: HOME Pulse + CF-001 cash. |
| **3 DISTILL** | 0 rule mới. Xác nhận mapping §14: nested dashboard = **ADR-FE-06** (intentional P1). Không mở FRONTIER mới. |
| **4 APPLY** | Không sửa màn (cấm ép page-only). |
| **5 AUDIT** | `home/001` vẫn P1 `AP-dashboard-decision` — có ADR. |

## Vòng 2 — ACTIVE = `func/001/a` (FormulaPathStepModal)

| Bước | Kết quả |
|------|---------|
| **1 OBSERVE** | `nts-modal` + `#title` + `#footer` — footer đúng R-dlg-02; không thiếu modal. |
| **2 RESEARCH** | Contract §14 đã map `DialogComponent` → `nts-modal`. Playbook I-01 ưu tiên `app-shell-dialog` cho màn mới — catalog sub-component giữ nts-modal hợp lệ. |
| **3 DISTILL** | §14: màn mới → `app-shell-dialog`; catalog `nts-modal`+#footer = SoT OK. Audit: `AP-modal-nts-ok` → **INFO** (không FRONTIER P1). |
| **4 APPLY** | Không migrate modal (không P0; optional only). |
| **5 AUDIT** | `func/001` không còn score FRONTIER. |

## Vòng 3 — ACTIVE = `cf/001/a` (đối chiếu)

Cùng class với HOME → **ADR-FE-06** · APPLY = none.

## Scoring queue sau distill

| Screen | P0 | P1 | FRONTIER? |
|--------|----|----|-----------|
| `home/001/a` | 0 | 1 dashboard | ADR-FE-06 only |
| `cf/001/a` | 0 | 1 dashboard | ADR-FE-06 only |
| `func/001/a` | 0 | 0 | INFO only |
| còn lại | 0 | 0 | — |

## TERMINATION checklist

- [x] Audit **P0 = 0** toàn `view/**`
- [x] FRONTIER chỉ còn GAP/ADR (FE-01…03 blocked · FE-06 intentional P1 · FE-04/05 DONE)
- [x] Skill/rule/playbook/contract trỏ SoT mới nhất (§14 distill)
- [x] Không bịa Canva pattern · không CSS shell mới per-screen
- [x] Không APPLY màn khi chưa distill (đúng)

## I/O

| Artifact | Path |
|----------|------|
| Audit | `_tools/audit-screen-shell-report.md` |
| Contract δ | `00` §14 Dialog + dashboard rows |
| Audit tool | `AP-modal-nts-ok` = INFO |
| Card | `PIPELINE-uks-fe-shell.md` P7 SEALED |

**STOP** — không mở vòng mới trừ P0 regression hoặc BA mở ADR-FE-06.
