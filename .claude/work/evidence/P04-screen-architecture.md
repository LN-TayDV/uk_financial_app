# P4 — Screen Architecture (re-arch the flagged screens)

> **Task:** P4 of `SCREEN-MASTER-TASK.md` / `SCREEN_RECONSTRUCTION_ROADMAP.md` §P4.
> **Scope:** SPEC/layout re-architecture only — **no code**. Exit = "updated SPEC layouts; no code yet."
> **Run:** 2026-11-07 · **Claude Code** (direct execution).
> **Predecessor:** Registry resync (stop-gate) — commit `df877574`.
> ⚠️ **Không nhầm** với `P04-shared-component-integration.md` (mapping Finora* → Nts*, task P4 của chuỗi P1–P13 production).

---

## 1. Scope — cái gì vào, cái gì ra

**Vào (được sửa):** SPEC layout của 7 file trong 5 nhóm màn, theo các gate đã CLOSED-on-evidence.

| Item | Gate | File SPEC sửa | Bản chất thay đổi |
|---|---|---|---|
| D-01 | `DECISIONS.md` D-01 (M-07) | `ACC/001/a/SPEC.md` (§4.7, §7) | CAS/001 = SoT cash-metric; ACC giữ movement drill-down + breach |
| D-02 | `DECISIONS.md` D-02 (M-04) | `DAT/200/a/SPEC.md`, `DAT/201/a/SPEC.md`, `DAT/202/a/SPEC.md` (§1, §3.2) | 3 màn → **tab/sub-view** của DAT-001/002 (không xoá file) |
| D-06 | `DECISIONS.md` D-06 (M-05) | `PFL/001/a/SPEC.md` (§0 table, §4.1, §4.2) | SDL-A/T1 Master List → **PATTERN-004 Dashboard** |
| D-03 | `DUPLICATE_OVERLAP_REGISTER.md` D-03 | `TSX/001/a/SPEC.md` (§4 header, §4.1), `TSX/002/a/SPEC.md` (§1, §3.2, §4.1) | 2 screen → **1 Period Comparison Workspace, 3 tab** |

**Ra (không sửa):**
- **`CFN/001–004` + `CFN/101/102` — DEFERRED sang P5.** Lý do: `M-13` (ALGO↔SPEC↔prototype mismatch) chưa re-derive;
  `DECISIONS.md` D-04 đã **re-scoped** (CFN/102 trên disk = *Covenant*, không phải *valuation assumptions* → register row D-04 stale);
  authority SPEC-vs-ALGO cần domain sign-off (`DECISIONS.md` L83). Roadmap P4 ghi rõ *"CFN/001–004 → 4 distinct layouts"* nhưng
  exit của D-04 nằm ở P5. → **CFN giữ nguyên; không ghi vào registry là "done".**
- Không sửa `uk.fn` / `uk.vue` / `uk.core` / production. Không mở gate mới. Không refactor prototype.

---

## 2. Change record (mỗi thay đổi đều có trace)

### 2.1 D-01 — ACC/001 ↔ CAS/001 (cash-metric SoT)

**SoT: `CAS/001`** — 3 nguồn độc lập converge (`DECISIONS.md` D-01):
1. CAS ALGO cite `fn-formula.md BC-7 / BC-14` (`**Source:**` dòng); ACC ALGO không có.
2. Service CAS = `CashFlowService` / `CashPositionService` (theo domain); ACC = generic `CashFlowAnalysisService`.
3. 3 audit artifact converge (`DUPLICATE_OVERLAP_REGISTER` D-01 · `MISMATCH_REGISTER` M-07 · `DOMAIN_REVALIDATION.md` L162).

**Sửa:**
- §4.7: 3 dòng KPI (Tiền vào / Tiền ra / Cân đối) → trỏ SoT sang `CAS/001 ALGO-002 get-inflow-outflow`; `netFlow` theo CAS.
  ALGO mapping path của ACC giữ nguyên nhưng **không định nghĩa lại** metric.
- §7: ghi rõ SoT của cash-metric DTO (`totalInflow`/`totalOutflow`/`netFlow`/`safetyThreshold`) ở CAS;
  phần ACC sở hữu = `statements[]`, `pagination`, `cumulative`, `isBreachDate` (movement drill-down).

⚠️ **Caveat chưa tự xử — `safetyThreshold` owner.** Đây là **business-policy call** (cash metric → CAS, hay risk overlay → ACC?).
Evidence nghiêng "risk overlay" (ACC giữ breach view), nhưng **ngưỡng 120 tỷ là chính sách** → **user/domain owner phải quyết**.
Tới lúc đó ACC/001 **giữ nguyên** `safetyThreshold`/`breachDate`. Ghi vào `DECISIONS.md` "Chưa đóng" (L131).

### 2.2 D-02 — DAT/200–202 → tab của parent

| Màn | Parent | Entry chuẩn sau P4 | Deep-link dự phòng |
|---|---|---|---|
| DAT/200 | DAT-001 | click dataset trong DAT-001 → **tab "Chi tiết tập dữ liệu"** trong DAT-001 | `/view/dat/200/a` |
| DAT/201 | DAT-002 | click validation → **tab "Chi tiết kiểm tra"** trong DAT-002 | `/view/dat/201/a` |
| DAT/202 | DAT-001 | click refresh job → **tab "Trạng thái làm mới"** trong DAT-001 | `/view/dat/202/a` |

Mỗi SPEC: thêm banner **P4 re-arch (D-02/M-04)** ở header + §1, và §3.2 đổi sang "tab/sub-view, không phải screen độc lập".
**Không xoá file SPEC** (registry đã đăng ký 2026-11-07 — xem `SCREEN_MASTER/REGISTRY.md`/`SCREEN_MASTER/MATRIX.md`).
**Trace:** `MISMATCH_REGISTER.md` M-04 → owner P4.

### 2.3 D-06 / M-05 — PFL/001 list → dashboard

- §0 table: `Screen Type` S1 → **S2 Dashboard**; `Pattern` SDL-A/T1 → **PATTERN-004**.
- §4.1: Pattern Decision viết lại theo **PATTERN-004 (dashboard KPI-led)** + **ranh giới với HOM-001** (D-06:
  HOM = decision hub/navigation, **không định nghĩa** metric PFL; PFL-001 = SoT KPI danh mục).
- §4.2: Z-SUB thành **vùng dẫn** (KPI card focus được, click → lọc Z-WORK); Z-WORK đổi nhãn **drill-down table**.
- **Rejected alternative** (giữ để audit): giữ `SDL-A/T1 Master-detail` — bố cục master-first làm KPI thành phụ trợ, trái §1 + ALGO-001.

### 2.4 D-03 — TSX/001 ↔ TSX/002 → 1 workspace, tab

- `TSX/001` (TSX-001a) = **Period Comparison Workspace**, 3 tab: `overview` (mặc định) · `matrix` · `variance`.
  Sửa dòng "**Không tab**" ở §4 header + thêm bảng tab + rejected alternative.
- `TSX/002` (TSX-002a) = tab **"Ma trận chỉ tiêu"**; `TSX/002b` = tab **"Biến động theo kỳ"** (cùng workspace, **không** phải màn con của TSX-002a).
- Bộ lọc dải kỳ ở Z-CMD **dùng chung** cho 3 tab; deep-link cũ `/view/tsx/002/a` → redirect `?tab=matrix`.
- **Vì sao giữ 2 file SPEC:** khác biệt **nội dung** là thật (bảng phẳng vs heatmap 4 mức + badge chứng thực); chỉ **vỏ screen** trùng.

---

## 3. Verification — chạy thật, không suông

### 3.1 Validator structural (`validate_spec_structure.py`)

| SPEC | Trước P4 | Sau P4 | Kết luận |
|---|---|---|---|
| ACC/001 | PASS | **PASS** | không regression |
| PFL/001 | PASS | **PASS** | không regression |
| TSX/001 | PASS | **PASS** | không regression |
| TSX/002 | PASS | **PASS** | không regression |
| DAT/200 | FAIL | FAIL | **cùng signature** với control DAT/007 (không edit) → không do P4 |
| DAT/201 | FAIL | FAIL | idem |
| DAT/202 | FAIL | FAIL | idem |

**Control thật** (DAT/007 — file **không** bị P4 đụng) FAIL **giống hệt** DAT/200:
`[ERROR] §36B: Only 12 checklist rows, need ≥13` + `FAIL §4.8 IA Review` + `FAIL §4.9 Financial UX Fit`.
→ 3 lỗi này là **baseline của 5 màn placeholder** (domain chưa provision), **không phải hồi quy do P4**.

**Toàn repo** (87 SPEC): `82 PASS / 5 FAIL` — **khớp baseline WP5** (82/5), 5 FAIL = đúng 5 màn vừa đăng ký registry.

### 3.2 Kiểm tra nội dung thay đổi (grep)

- `grep "P4 re-arch"` → hit ở cả 7 SPEC sửa (banner có trace).
- `grep -c "SYS\\\\107"` MATRIX → 0 (row đã xoá, chỉ còn 1 dòng changelog nói rõ đã xoá).
- `grep -c "PATTERN-004"` PFL/001 → có (§0 + §4.1).

### 3.3 Test

**Không có test code** — P4 chỉ sửa SPEC (`Exit: updated SPEC layouts; no code yet`).
→ `vitest` / `vue-tsc` **không chạy** cho P4 (không có code đổi); sẽ chạy ở P9 khi sửa view.
Validator là gate kỹ thuật của P4 → đã chạy ở §3.1.

---

## 4. Kết quả & cái còn mở

**Đã xong (P4):** D-01 · D-02 · D-03 · D-06/M-05 → 4 gate, 7 SPEC.
**Còn mở (không tự xử):**

| Việc | Owner | Vì sao không tự quyết |
|---|---|---|
| `safetyThreshold` thuộc CAS hay ACC | user / domain owner | business-policy call (D-01 caveat, `DECISIONS.md` L131) |
| CFN/001–004 4-layout + CFN↔FRM WACC surface | **P5** | M-13 chưa re-derive; D-04 re-scoped; authority SPEC-vs-ALGO cần domain sign-off |
| Provision domain/entity cho 5 màn placeholder (AUTH/001, DAT/007, DAT/200–202) | P9 | domain team xác nhận — nội dung domain chưa có |
| §4.8 IA Review + §4.9 Financial UX Fit cho 83 SPEC còn lại | WP3 backlog U-7 | ngoài scope P4 (chỉ 4 pilot có) |

**Trạng thái P4: DONE (scope đã định) — CFN deferred P5.**
