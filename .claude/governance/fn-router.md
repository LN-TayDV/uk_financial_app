# FN Router

> Ported from Cursor's `.cursor/rules/fn-router.mdc` (`alwaysApply: true`). Được route từ
> `.claude/CLAUDE.md` §4 (Task Routing) mỗi task — cùng hiệu ứng `alwaysApply` của Cursor.
> Ở `governance/` cùng `LAW.md` / `AGENTS.md` (restructure 2026-11-04).

Entry: `.claude/governance/LAW.md` (living UI SoT). Hệ thống có các skill sau, mỗi skill một miền.

## 1. OWNERSHIP — ai sở hữu quyết định nào

| Concern | Authority | Entry | KHÔNG sở hữu |
|---|---|---|---|
| DDD knowledge/reference | `archive/docs/ddd/reference/` | — | Decision rules |
| **DDD decisions (HOW-TO-DECIDE)** | **`.claude/archive/docs/ddd/DDD-DECISION-FRAMEWORK.md`** | — | Domain-specific application |
| Investment domain architecture | `s4-investment-architecture` | `skills/s4-investment-architecture/SKILL.md` | UI layout · CSS · component · viewport |
| Domain design artifacts | `s5-domain-design` | `skills/s5-domain-design/SKILL.md` | Implementation · UI |
| Implementation (code scaffolding) | `s10-implementation` | `skills/s10-implementation/SKILL.md` | Design decisions · UI |
| Screen/UI design & implementation | `s7-screen-design` | `skills/s7-screen-design/SKILL.md` | Entity · data model · formula · analytics |
| Financial formulas | `fn-formula.md` | `.claude/governance/fn-formula.md` | Domain design · UI |

Canonical rules:
- `LAW.md` — living UI SoT, thắng `s7-screen-design`.
- s7 catalog (`s7-screen-design/13-financial-layout-systems-library.md` → `16-uk-classic-viewport.md`) — rule UI ngoài phạm vi LAW (`RULES.md` đã xóa 2026-10-14, nội dung gộp vào `LAW.md`).
- `s4-investment-architecture/ARCHITECTURE.md` — canonical business architecture (đọc theo §, không đọc hết).
- **`DDD-DECISION-FRAMEWORK.md` — central DDD decision authority. All skills reference it for tactical decisions.**
- No skill may redefine DDD tactical rules already defined in DDD-DECISION-FRAMEWORK.md.

## 2. Slash → skill

| Lệnh | Đi tới |
|------|--------|
| **`/s7-screen-design`** | `s7-screen-design` → SKILL.md (SPEC 14-section · anti-fabrication · `CHECKLIST-vue-edit.md` cho sửa surgical) |
| UK viewport · «giống UK» | `s7-screen-design/16-uk-classic-viewport.md` (desk viewport + density) |
| UK CSS / nts-* / shims | KO sass SoT · shim Vue = glue |
| Formula catalog / WACC / #1–510 | `.claude/governance/fn-formula.md` (**không** thuộc UI skill) |
| `/firde` | **ĐÃ NGỪNG** — Lane B không active, corpus đã archive |

> Các lệnh `/fn` `/fn-fix` `/fn-set` `/fn-main` `/fn-audit` `/fn-ui` `/screen` đã ngừng.
> Dùng **`/s7-screen-design`** (Lane C) — workflow theo SKILL.md:
> - `sửa màn`, «fix bug», «refactor» → `/fn-fix` workflow (surgical, audit + STOP)
> - `thiết kế màn mới`, «thêm màn», «tạo màn» → `/screen` workflow (discovery → BA → implement → review)
> - `reconstruct group`, «thiết kế lại nhóm» → `/fn-ui` workflow (reconstruct hoàn chỉnh)
> - `audit màn`, «xem màn» → `/fn-audit` workflow (audit + STOP)

## 3. Câu hỏi tự nhiên → skill

| Câu hỏi | Skill |
|---|---|
| «Sửa layout PFL-002», «audit UI», «làm lại màn», «giống UK» | `s7-screen-design` |
| «Portfolio có những Entity nào?», «X này thuộc Domain nào?» | `s4-investment-architecture` |
| «XIRR/CAGR/VaR tính thế nào, định nghĩa chuẩn ở đâu?» | `s4-investment-architecture` |
| «API portfolio performance trả về gì?» | `s4-investment-architecture` |
| «Data model / business rule của domain Y?» | `s4-investment-architecture` |
| «Domain Z map sang những màn nào?» | `s4-investment-architecture` |
| «Chạy test / build / dev server» | không skill — đọc `.claude/governance/AGENTS.md` §Dev |

## 4. Lane

| Lane | Khi | Đọc | Cấm |
|------|-----|-----|-----|
| **A — Business/Architecture** | nghiệp vụ, domain, entity, data, calculation, analytics, API, domain→screen mapping | `skills/s4-investment-architecture/SKILL.md` | Sửa view vì "đẹp"; tự thiết kế UI |
| **C — UI/Screen** | UI `uk.fn/**/view/**`, mọi task gắn 1 màn cụ thể | **`LAW.md`** → `s7-screen-design` | Sinh Entity từ Screen; tự tính lại metric |
| **E — Archive** | chỉ khi user **yêu cầu tra cứu lịch sử** | `.claude/archive/` (chỉ đúng 1 file tên) | Tự mở; dùng làm SoT |

**Default:** path `view/**` hoặc «sửa màn …» → **Lane C**. Câu hỏi nghiệp vụ → **Lane A**.
Reconstruct cả group → `/s7-screen-design` (Lane C).

## 5. Boundary + handoff (bất di bất dịch)

```text
s4-investment-architecture
        │  Domain · Entity · Data · Calculation · Analytics · API · Screen Mapping
        ▼
     s7-screen-design
        │  Layout · Component · Interaction · Responsive · Viewport · UI QA
        ▼
      SCREEN
```

- **CẤM** `SCREEN → ENTITY` — UI có field X không tạo ra Entity X.
- **CẤM** `DATABASE → ENTITY` — schema không định nghĩa nghiệp vụ.
- **CẤM** `CALCULATION → ENTITY` — metric không tự thành Entity.
- **BẮT BUỘC** `DOMAIN → BUSINESS CONCEPT → ENTITY RESEARCH → ENTITY MODEL` trước khi thiết kế data.
- Handoff 2 chiều: `s7-screen-design` → `s4-investment-architecture` khi UI cần business meaning chưa rõ.

## 6. Read policy (chốt cascade)

```text
TASK → ROUTE → LOAD 1 SKILL ENTRY → LOAD ĐÚNG 1 SECTION → WORK → STOP
```

Trước khi mở file thứ 2: *"file này có materially ảnh hưởng task không?"* → không thì **STOP**.
`archive/` chỉ khi skill trỏ đúng 1 file tên; **không** bao giờ override `LAW.md` / 2 skill trên.

Chi tiết thực thi (cascade-read guard, audit scope, path-scoped files, catalogue/dashboard pointers)
đã được `.claude/governance/AGENTS.md` §"Read policy" sở hữu — **đọc ở đó, không sao chép**.

## 7. Conflict

- `LAW.md` > s7 catalog (13–16) > section file > `fn-uk-constitution.md` > `archive/`.
- `s4-investment-architecture/ARCHITECTURE.md` thắng về business/architecture; `LAW.md` + s7 catalog (13–16) thắng về UI.
- **Xung đột giữa 2 miền business ↔ UI → hỏi user, không tự chọn.**
- Path-scoped (đọc khi path khớp, không auto-attach): `fn-uk-constitution.md` (`uk.fn/**/view/**`) ·
  `fn-be-python-ddd.md` (`uk.core/**`, `uk.fn/fn.ctx/**`) · `fn-formula.md` (formula BE).
- Audit phải chốt target: `audit PFL-002` không tự kéo PFL-001/SEC/ORD/archive/backend/DB.
  `FULL SYSTEM AUDIT` chỉ khi user nói rõ.

---

> **2026-09-25** — Round 6: `.claude/skills/` còn `s7-screen-design` + `s4-investment-architecture`. Corpus `cũ:.claude/rules/` (50 file) đã archive.
> **2026-09-26** — Round 7: tách `s4-investment-architecture` khỏi `s7-screen-design/SKILL.md`. Nhật ký trong `archive/history/`.
> **2026-09-27** — Round 8: audit toàn bộ project, dọn .claude/governance/AGENTS.md, xóa T21.md, tạo PROJECT_CURRENT_STATE + CLAUDE_RULE_SKILL_REGISTRY + MASTER_TODO + NEXT_ACTIONS. `/fn-*` commands thu gom vào `/s7-screen-design`.
