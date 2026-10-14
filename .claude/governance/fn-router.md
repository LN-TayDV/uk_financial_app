# FN Router

> Ported from Cursor's `.cursor/rules/fn-router.mdc` (`alwaysApply: true`). Imported by root
> `.claude/AGENTS.md` via `@.claude/fn-router.md` so it loads on every task — same effect as Cursor's
> alwaysApply, using Claude Code's native file-import mechanism instead of `.mdc` frontmatter.

Entry: `.claude/LAW.md` (living UI SoT). Hệ thống có các skill sau, mỗi skill một miền.

## 1. OWNERSHIP — ai sở hữu quyết định nào

| Concern | Authority | Entry | KHÔNG sở hữu |
|---|---|---|---|
| DDD knowledge/reference | `archive/docs/ddd/reference/` | — | Decision rules |
| **DDD decisions (HOW-TO-DECIDE)** | **`.claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md`** | — | Domain-specific application |
| Investment domain architecture | `investment-architecture` | `skills/investment-architecture/SKILL.md` | UI layout · CSS · component · viewport |
| Domain design artifacts | `uk-business` | `skills/uk-business/SKILL.md` | Implementation · UI |
| Implementation (code scaffolding) | `uk-code-vue-domain` | `skills/uk-code-vue-domain/SKILL.md` | Design decisions · UI |
| Screen/UI design & implementation | `uk-design` | `skills/uk-design/SKILL.md` | Entity · data model · formula · analytics |
| Financial formulas | `fn-formula.md` | `.claude/fn-formula.md` | Domain design · UI |

Canonical rules:
- `LAW.md` — living UI SoT, thắng `uk-design`.
- `uk-design/RULES.md` — canonical rule UI ngoài phạm vi LAW.
- `investment-architecture/ARCHITECTURE.md` — canonical business architecture (đọc theo §, không đọc hết).
- **`DDD-DECISION-FRAMEWORK.md` — central DDD decision authority. All skills reference it for tactical decisions.**
- No skill may redefine DDD tactical rules already defined in DDD-DECISION-FRAMEWORK.md.

## 2. Slash → skill

| Lệnh | Đi tới |
|------|--------|
| **`/uk-design`** | `uk-design` → SKILL.md §39 — chọn workflow phù hợp: `/screen` · `/fn-ui` · `/fn-fix` · `/fn-audit` |
| UK viewport · «giống UK» | `uk-design` → `responsive/viewport.md` |
| UK CSS / nts-* / shims | KO sass SoT · shim Vue = glue |
| Formula catalog / WACC / #1–510 | `.claude/fn-formula.md` (**không** thuộc UI skill) |
| `/firde` | **ĐÃ NGỪNG** — Lane B không active, corpus đã archive |

> Các lệnh `/fn` `/fn-fix` `/fn-set` `/fn-main` `/fn-audit` `/fn-ui` `/screen` đã ngừng.
> Dùng **`/uk-design`** — SKILL.md §39 định nghĩa rõ workflow cho từng trường hợp:
> - `sửa màn`, «fix bug», «refactor» → `/fn-fix` workflow (surgical, audit + STOP)
> - `thiết kế màn mới`, «thêm màn», «tạo màn» → `/screen` workflow (discovery → BA → implement → review)
> - `reconstruct group`, «thiết kế lại nhóm» → `/fn-ui` workflow (reconstruct hoàn chỉnh)
> - `audit màn`, «xem màn» → `/fn-audit` workflow (audit + STOP)

## 3. Câu hỏi tự nhiên → skill

| Câu hỏi | Skill |
|---|---|
| «Sửa layout PFL-002», «audit UI», «làm lại màn», «giống UK» | `uk-design` |
| «Portfolio có những Entity nào?», «X này thuộc Domain nào?» | `investment-architecture` |
| «XIRR/CAGR/VaR tính thế nào, định nghĩa chuẩn ở đâu?» | `investment-architecture` |
| «API portfolio performance trả về gì?» | `investment-architecture` |
| «Data model / business rule của domain Y?» | `investment-architecture` |
| «Domain Z map sang những màn nào?» | `investment-architecture` |
| «Chạy test / build / dev server» | không skill — đọc `.claude/AGENTS.md` §Dev |

## 4. Lane

| Lane | Khi | Đọc | Cấm |
|------|-----|-----|-----|
| **A — Business/Architecture** | nghiệp vụ, domain, entity, data, calculation, analytics, API, domain→screen mapping | `skills/investment-architecture/SKILL.md` | Sửa view vì "đẹp"; tự thiết kế UI |
| **C — UI/Screen** | UI `uk.fn/**/view/**`, mọi task gắn 1 màn cụ thể | **`LAW.md`** → `uk-design` | Sinh Entity từ Screen; tự tính lại metric |
| **E — Archive** | chỉ khi user **yêu cầu tra cứu lịch sử** | `.claude/archive/` (chỉ đúng 1 file tên) | Tự mở; dùng làm SoT |

**Default:** path `view/**` hoặc «sửa màn …» → **Lane C**. Câu hỏi nghiệp vụ → **Lane A**.
Reconstruct cả group → `/fn-ui` (Lane C).

## 5. Boundary + handoff (bất di bất dịch)

```text
investment-architecture
        │  Domain · Entity · Data · Calculation · Analytics · API · Screen Mapping
        ▼
     uk-design
        │  Layout · Component · Interaction · Responsive · Viewport · UI QA
        ▼
      SCREEN
```

- **CẤM** `SCREEN → ENTITY` — UI có field X không tạo ra Entity X.
- **CẤM** `DATABASE → ENTITY` — schema không định nghĩa nghiệp vụ.
- **CẤM** `CALCULATION → ENTITY` — metric không tự thành Entity.
- **BẮT BUỘC** `DOMAIN → BUSINESS CONCEPT → ENTITY RESEARCH → ENTITY MODEL` trước khi thiết kế data.
- Handoff 2 chiều: `uk-design` → `investment-architecture` khi UI cần business meaning chưa rõ.

## 6. Read policy (chốt cascade)

```text
TASK → ROUTE → LOAD 1 SKILL ENTRY → LOAD ĐÚNG 1 SECTION → WORK → STOP
```

Trước khi mở file thứ 2: *"file này có materially ảnh hưởng task không?"* → không thì **STOP**.
`archive/` chỉ khi skill trỏ đúng 1 file tên; **không** bao giờ override `LAW.md` / 2 skill trên.

## 7. Conflict

- `LAW.md` > `uk-design/RULES.md` > section file > `fn-uk-constitution.md` > `archive/`.
- `investment-architecture/ARCHITECTURE.md` thắng về business/architecture; `uk-design/RULES.md` thắng về UI.
- **Xung đột giữa 2 miền business ↔ UI → hỏi user, không tự chọn.**
- Path-scoped (đọc khi path khớp, không auto-attach): `fn-uk-constitution.md` (`uk.fn/**/view/**`) ·
  `fn-be-python-ddd.md` (`uk.core/**`, `uk.fn/fn.ctx/**`) · `fn-formula.md` (formula BE).
- Audit phải chốt target: `audit PFL-002` không tự kéo PFL-001/SEC/ORD/archive/backend/DB.
  `FULL SYSTEM AUDIT` chỉ khi user nói rõ.

---

> **2026-09-25** — Round 6: `.claude/skills/` còn `uk-design` + `investment-architecture`. Corpus `cũ:.claude/rules/` (50 file) đã archive.
> **2026-09-26** — Round 7: tách `investment-architecture` khỏi `uk-design/SKILL.md`. Nhật ký trong `archive/history/`.
> **2026-09-27** — Round 8: audit toàn bộ project, dọn .claude/AGENTS.md, xóa T21.md, tạo PROJECT_CURRENT_STATE + CLAUDE_RULE_SKILL_REGISTRY + MASTER_TODO + NEXT_ACTIONS. `/fn-*` commands thu gom vào `/uk-design`.
