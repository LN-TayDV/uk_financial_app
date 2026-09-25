# Plan — Gộp 9 UI skills thành 1 mega-skill `fn-ui-stack`

## Context

`skills/` có 9 folder liên quan UI (371K, 80 files) phục vụ cùng mục đích (Vue UI cho `uk.fn`):
- 4 slash commands (`fn-ui`, `fn-ui-governance`, `fn-screen-shell`, `fn-financial-screens`)
- 5 layer / principle skills (`financial-ui`, `financial-ui-grammar-engine`, `fn-component-selection`, `fn-component-interaction`, `fn-financial-layout`)

Trông lộn xộn vì 9 folder riêng, mỗi folder có 1 SKILL.md độc lập. User muốn gộp để gọn — không xóa content.

**Quyết định:** tạo 1 mega-skill `fn-ui-stack/` chứa:
- 1 SKILL.md entry-point (route theo slash/Layer)
- Tất cả sub-folders giữ nguyên (anti-patterns, constitution, audits, reports, templates, …)
- 8 SKILL.md cũ → archive (để khôi phục nhanh)

## Cấu trúc mới

```
.claude/skills/fn-ui-stack/
├── SKILL.md                    # entry-point duy nhất, route theo slash command
├── principles/                 # L1 (cũ: financial-ui/)
│   ├── README.md
│   ├── constitution/
│   ├── anti-patterns/
│   └── audits/
├── grammar-engine/             # L2 (cũ: financial-ui-grammar-engine/)
│   ├── FINANCIAL-UI-GRAMMAR-ENGINE.md
│   ├── UK-UI-GRAMMAR.md
│   └── templates/
├── slash/                      # L3 — 1 file per slash command
│   ├── fn-ui.md                # cũ: skills/fn-ui/SKILL.md
│   ├── fn-ui-governance.md     # cũ: skills/fn-ui-governance/SKILL.md
│   ├── fn-screen-shell.md      # cũ: skills/fn-screen-shell/SKILL.md
│   ├── fn-financial-screens.md # cũ: skills/fn-financial-screens/SKILL.md
│   ├── fn-component-selection.md   # cũ: skills/fn-component-selection/SKILL.md
│   ├── fn-component-interaction.md # cũ: skills/fn-component-interaction/SKILL.md
│   └── fn-financial-layout.md  # cũ: skills/fn-financial-layout/SKILL.md
└── reports/                    # cũ: fn-ui/reports/
    └── ... (11 files)
```

**Lưu ý:** `fn-screen-shell`, `fn-component-selection`, `fn-component-interaction`, `fn-financial-layout` đang được call bởi **active skills khác** (screen-agent, screen-coder, uk-viewport-upgrade). Những caller này KHÔNG cần sửa nếu `fn-ui-stack/SKILL.md` "expose" cùng tên qua description.

## Mapping (cũ → mới)

| Cũ | Mới |
|----|-----|
| `skills/financial-ui/` (62 files) | `skills/fn-ui-stack/principles/` |
| `skills/financial-ui-grammar-engine/` (4 files) | `skills/fn-ui-stack/grammar-engine/` |
| `skills/fn-ui/` (13 files) | `skills/fn-ui-stack/` + `reports/` |
| `skills/fn-ui-governance/SKILL.md` | `skills/fn-ui-stack/slash/fn-ui-governance.md` |
| `skills/fn-screen-shell/SKILL.md` | `skills/fn-ui-stack/slash/fn-screen-shell.md` |
| `skills/fn-financial-screens/SKILL.md` | `skills/fn-ui-stack/slash/fn-financial-screens.md` |
| `skills/fn-component-selection/SKILL.md` | `skills/fn-ui-stack/slash/fn-component-selection.md` |
| `skills/fn-component-interaction/SKILL.md` | `skills/fn-ui-stack/slash/fn-component-interaction.md` |
| `skills/fn-financial-layout/SKILL.md` | `skills/fn-ui-stack/slash/fn-financial-layout.md` |

## Entry-point SKILL.md

```yaml
---
name: fn-ui-stack
description: >-
  Unified UI stack for uk.fn: principles (L1) + grammar-engine (L2) + slash
  commands (L3). Routes by trigger: /fn-ui, /fn-ui-governance, /fn-screen-shell,
  /fn-component-selection, /fn-component-interaction, /fn-financial-layout,
  /fn-financial-screens. Use when editing uk.fn view/**, /fn-ui reconstruct,
  UK grammar, layout archetype, screen shell, or component picker.
---
```

Body route:
```markdown
## Routes

| Slash / Use | Open |
|-------------|------|
| `/fn-ui` reconstruct group | `slash/fn-ui.md` |
| `/fn-ui-governance` audit | `slash/fn-ui-governance.md` |
| edit shell / uks.fe | `slash/fn-screen-shell.md` |
| pick component tag | `slash/fn-component-selection.md` |
| APG / R-ix interaction | `slash/fn-component-interaction.md` |
| layout archetype R-fin-L | `slash/fn-financial-layout.md` |
| Decision Analytics SoI | `slash/fn-financial-screens.md` |
| principles L1 | `principles/README.md` |
| grammar engine L6 | `grammar-engine/SKILL.md` |
```

## Cập nhật references

**Quan trọng — không phải tất cả reference cần đổi.** Claude's `Skill(<id>)` lookup dựa trên `name:` frontmatter, không phải folder path. Nên:
- Skill ID **cũ** (vd `financial-ui`) → Skill ID **mới** (`fn-ui-stack`)
- Đổi tất cả `Skill(<old>)` thành `Skill(fn-ui-stack)` trong:
  - `.claude/skills/MAP.md` (4 lines)
  - `.claude/skills/RULES.md` (3 lines)
  - `.claude/skills/fn-commands/SKILL.md` (1 line)
  - `.claude/docs/ui-governance/FINAL-UI-CONSTITUTION.md` (1 line)
  - `.claude/docs/ui-governance/README.md` (1 line)
  - `.claude/fn-sceen/vue-ui-components/CHECKLIST-vue-edit.md` (1 line)
  - `.claude/fn-sceen/vue-ui-components/00b-uks-fe-interaction-playbook.md` (1 line)
  - `.claude/fn-sceen/uk-viewport-reviews/REFACTOR-ALL-PROMPT.md` (1 line)
  - `.claude/fn-sceen/vue-ui-components/01-screen-layouts.md` (1 line)
  - `.claude/fn-sceen/vue-ui-components/13-financial-layout-systems-library.md` (1 line)
  - `.claude/fn-sceen/vue-ui-components/14-chrome-density-budget.md` (1 line)
  - `.claude/fn-sceen/vue-ui-components/12-component-interaction-behavior.md` (1 line)
  - `.claude/skills/screen-agent/SKILL.md` (1 line)
  - `.claude/skills/screen-coder/SKILL.md` (1 line)
  - `.claude/skills/uk-viewport-upgrade/SKILL.md` (1 line)

**Total: ~17 references trong ~15 files.**

Path references (file paths in markdown) chỉ đổi cho `fn-ui/reports/` → `fn-ui-stack/reports/` (vì đã đổi vị trí). Các sub-folder khác (principles, grammar-engine) giữ nguyên cấu trúc, chỉ đổi folder cha.

## Steps thực hiện

1. **Tạo cấu trúc mới** — `mkdir skills/fn-ui-stack/{principles,grammar-engine,slash,reports}`
2. **Copy nguyên folder** — `mv skills/financial-ui/* skills/fn-ui-stack/principles/` (giữ nguyên 62 files)
3. **Copy grammar engine** — `mv skills/financial-ui-grammar-engine/* skills/fn-ui-stack/grammar-engine/`
4. **Copy slash commands + fn-ui** — copy 9 SKILL.md từ 9 folder vào `slash/`, copy `reports/` từ `fn-ui/`
5. **Tạo entry-point** — viết `skills/fn-ui-stack/SKILL.md` (routes table)
6. **Archive 9 folder cũ** — `mv skills/{financial-ui,financial-ui-grammar-engine,fn-ui,fn-ui-governance,fn-component-selection,fn-component-interaction,fn-screen-shell,fn-financial-layout,fn-financial-screens} .claude/archive/skills-merged/`
7. **Update references** — chạy `Edit` cho từng file trong list trên (khoảng 15 files)
8. **Commit** — một commit duy nhất với message mô tả rõ

## Rủi ro & giảm thiểu

- **Rủi ro:** Nội dung SKILL.md cũ bị mất khi copy.
  **Giảm:** Archive toàn bộ 9 folder vào `archive/skills-merged/` trước, *sau đó* xóa khỏi skills/.
- **Rủi ro:** Slash commands (`/fn-ui`, `/fn-ui-governance`) có thể không match với skill ID mới.
  **Giảm:** `fn-ui-stack/SKILL.md` description liệt kê tất cả slash triggers — Claude's skill matcher dựa trên description text.
- **Rủi ro:** Internal refs (vd `fn-component-selection/SKILL.md` link đến `fn-screen-shell/SKILL.md`) giờ cùng folder `slash/`, cần relative paths.
  **Giảm:** Sau copy, fix relative paths trong 6 SKILL.md cũ (chỉ cần đổi `../fn-X/SKILL.md` → `./fn-X.md`).

## Verification

Sau khi commit:
1. `git diff HEAD~1 --stat` — verify chỉ add/move/delete, không có text thay đổi ngoài SKILL.md mới
2. `ls .claude/skills/` — phải thấy `fn-ui-stack/` thay vì 9 folder cũ
3. `ls .claude/skills/fn-ui-stack/slash/` — 7 files (slash commands)
4. `grep -rln "Skill(financial-ui\|Skill(fn-ui-stack)\|Skill(fn-component-" .claude` — phải = 0
5. `grep -rln "Skill(fn-ui-stack)" .claude` — phải ≥ 15
6. `du -sh .claude/skills/fn-ui-stack/` — phải ≈ 371K (bằng tổng 9 folder cũ)

## Out of scope

- KHÔNG động `rules/` (50 files, 572K — đang phục vụ tốt)
- KHÔNG động 14 skills còn lại (slash commands `fn-fix`/`fn-set`/`fn-main`/`fn-audit`/`fn-commands`, screen-agent pipeline 6 skills, `fn-formula`, `uk-viewport-upgrade`)
- KHÔNG archive financial-ui/reports/ (giữ nguyên trong principles/audits/)
