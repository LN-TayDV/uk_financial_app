# 08 — External references (PROMPT 8) — chỉ vá GAP, không phá shell UK

> **PHASE:** PROMPT 8 — Reference ngoài (Bloomberg-like / TradingView / Stripe / desk OSS) **có kiểm soát**.  
> **Tiền điều kiện:** Contract uks.fe SEALED (`00` §0–§15) · Audit **P0=0** (`view/**`) · P7 FRONTIER=ADR only.  
> **Conflict:** Reference ngoài **không** được phá `00` hành vi · `01`–`04` tên component · playbook I-nn.  
> **Cấm tuyệt đối:** toolbar thứ 2 · floating CTA · banner marketing · đổi chỗ nút / title / dialog SoT · card KPI phá master-detail.

---

## 0. Quy trình (đã chạy)

1. Liệt kê GAP từ contract §15 + audit P1 còn lại (sau P7).
2. Mỗi GAP: **1 trang reference** → **1 đề xuất** → **map về token/component UK đã có**.
3. Không map được → **ADR** “không làm” / “cần component + BA” — không bịa UI.

---

## 1. GAP / ADR map (SoT FRONTIER + viz)

| GAP / ADR | Nhu cầu viz / UX | Reference (1 trang ý) | Map về UK đã có | Quyết định |
|-----------|------------------|------------------------|-----------------|------------|
| Viz density KPI (HOME Pulse) | Nhiều thẻ + tone trong 1 viewport | Bloomberg Terminal — watchlist / blotter density | `app-page-layout` + nested `app-dashboard-layout` / `app-dashboard-tile` + `app-metric-card` + [`07`](./07-financial-dashboard-visual-patterns.md) · chrome Pulse = **default** ([14](./14-chrome-density-budget.md) R-chrome-04) | **Làm trong token UK** — không port chrome Bloomberg. **ADR-FE-06** giữ nested dashboard. |
| Cash / liquidity strip (CF-001) | Hàng metric trên chart | Stripe Dashboard — metric strip | `app-metric-strip-layout density=compact` + `app-metric-card` · [14](./14-chrome-density-budget.md) | **Giữ strip pack** — cấm card grid phá hierarchy SoT. |
| Chart legend / dual axis | ROE vs EVA / thu·chi | TradingView Lightweight Charts — legend | `nts-chart` (ECharts `legend` / `yAxis[]`) | **Không component mới**. |
| Tone ngưỡng KPI | up/down/warn | Desk “health” (xanh tốt / đỏ xấu) — không đỏ=tăng VN CK | `app-layout-patterns.scss` tone props (`07` §3) | **Giữ tone UK** — cấm trộn quy ước sàn CK VN trên FN. |
| ADR-FE-01 EmployeeFilter | Lọc nhân viên drawer | — (uks.fe QMF003 only) | Không map Decision Pack | **ADR không làm** đến BA + màn cần NV. |
| ADR-FE-02 Dual-list 1:1 | Chọn cột xuất | — (uks.fe SelectOutputItem) | `nts-sortable` / 2× grid tạm | **ADR** — ticket component + BA; cấm port `swap-list` dead. |
| ADR-FE-03 StepProgress CSS | Wizard rail | — (QET027) | `nts-wizard` | **Không copy** StepProgress CSS per-screen. |
| ADR-FE-04 Audit tooling | Gate P0 shell | eslint custom / CI script | `_tools/audit_screen_shell.py --fail-on-p0` | **DONE** (PROMPT 5 + P7 INFO modal). |
| ADR-FE-05 Interaction playbook | JS/modal/focus | — | [`00b-uks-fe-interaction-playbook.md`](./00b-uks-fe-interaction-playbook.md) | **DONE** (PROMPT 6). |
| ADR-FE-06 Dashboard nested | Tile density Pulse/cash | Bloomberg density (cùng hàng viz) | Nested `app-dashboard-layout` trong page | **ACTIVE scope hẹp** (2026-08-02) — màn viện dẫn `ADR-FE-06` thì audit miễn `AP-dashboard-decision`; BA đổi family mới reopen. |
| Dialog catalog sub (`func/001`) | Path-step modal | — | `nts-modal` + `#footer` (§14) | **SoT OK** — ưu tiên `app-shell-dialog` cho màn mới; không FRONTIER. |

---

## 2. Đề xuất đã **không** lấy từ ngoại bang (cấm)

| Ý tưởng ngoại | Lý do từ chối |
|---------------|---------------|
| Floating Action Button / sticky second toolbar | Phá Area / `#actions` SoT (AP-02 · R-shell) |
| Full-bleed marketing / alert banner | R-status-01 · AP-04 |
| Card KPI thay master-detail list | Phá family `app-master-detail-layout` |
| Port EmployeeFilter / dual-list / StepProgress CSS | ADR-FE-01…03 |
| Theme purple / glow / Canva dashboard skin | Ngoài token UK · cấm P7/P8 |

---

## 3. Hướng dẫn Coder khi “thấy đẹp bên ngoài”

1. Đọc `00` + playbook + skill `fn-screen-shell` trước.
2. Hỏi: GAP này đã có dòng trong bảng §1 chưa?
3. Có map UK → chỉ chỉnh **props/token/option chart** trong component sẵn.
4. Không map → **dừng**, mở ADR + hỏi user/BA — **không** thêm component/view shell.

---

## 4. Liên kết

| Artifact | Path |
|----------|------|
| Contract FRONTIER | [`00` §15](./00-uks-fe-layout-interaction-contract.md) |
| Viz patterns UK | [`07-financial-dashboard-visual-patterns.md`](./07-financial-dashboard-visual-patterns.md) |
| Layout names | [`01-screen-layouts.md`](./01-screen-layouts.md) |
| Archetype library (world→UK) | [`13-financial-layout-systems-library.md`](./13-financial-layout-systems-library.md) |
| ADR list | [`ADR-BLOCKED-NODES.md`](../../agents/projects/financial-app/ADR-BLOCKED-NODES.md) |
| Pipeline | [`PIPELINE-uks-fe-shell.md`](./PIPELINE-uks-fe-shell.md) |

---

## TERMINATION PROMPT 8

- [x] GAP §15 + viz liệt kê đủ
- [x] Mỗi GAP: reference → map UK **hoặc** ADR
- [x] Không phá shell SoT (không sửa view chỉ vì reference)
- [x] Cấm toolbar-2 / FAB / banner / dual-list / EmployeeFilter ghi rõ
- [x] Card pipeline + README trỏ file này

*SEAL 2026-08-01 · re-verify sau P7*
