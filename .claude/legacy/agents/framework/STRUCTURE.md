# Screen Agent Framework — Cấu trúc thư mục (chuẩn quốc tế)

> **Agents** (portable framework + project instance) + **Claude Code Skills** — tất cả dưới `.claude/`.

---

## Sơ đồ

```
.claude/
├── skills/                        # Claude Code Skills — phases (portable, self-contained)
│   ├── screen-agent/SKILL.md      # orchestrator entry
│   ├── screen-discovery/SKILL.md
│   ├── screen-ba/SKILL.md
│   ├── screen-coder/SKILL.md
│   ├── screen-review/SKILL.md
│   └── screen-unit-test/SKILL.md
├── docs/                          # Domain reference (pháp lý VN, công thức)
└── agents/
    ├── README.md
    ├── framework/                 # ★ PORTABLE — copy repo khác
    │   ├── README.md              # Gate G1–G5
    │   ├── STRUCTURE.md           # This doc
    │   ├── discovery/             # Quét codebase portable
    │   ├── process/
    │   ├── testing/
    │   ├── quality/
    │   ├── stack/uk-monorepo/
    │   └── templates/
    └── projects/financial-app/
        ├── manifest.yaml          # feRoot, beRoot, scan patterns
        ├── overview.md
        ├── registry.md
        └── screens/{screenId}/
            ├── AGENT.md
            └── skills/            # Override extends .claude/skills/
```

**Repo root:** `AGENTS.md` — cross-tool entry. Hygiene rule theo file-scope (trước đây `.mdc`
riêng) nay gộp thẳng vào `CLAUDE.md` gần nhất trong cây thư mục đó (vd.
`uk.vue/.../vue-ui/CLAUDE.md`, `uk.vue/.../screen-runtime/CLAUDE.md`) — không có cơ chế glob
tự-apply, agent tự đọc `CLAUDE.md` gần nhất khi sửa file trong vùng đó.

---

## Quy ước đặt tên

| Loại | Quy ước | Ví dụ |
|------|---------|-------|
| Framework doc | `kebab-case.md` | `standard-fix-process.md` |
| Skill folder | `screen-{phase}/` | `screen-ba/` |
| Screen skill override | `{screenId}/skills/{phase}/SKILL.md` | extends `.claude/skills/screen-*` |
| Screen folder | `{screenId}` lowercase | `{screenId}/` |
| Cross-tool entry | `AGENTS.md` (repo root) | Portable UK monorepos |
| Project id | stack module | `financial-app`, `uk.at` |

---

## Copy sang dự án mới

1. `.claude/skills/` + `.claude/skills/agents/framework/`
2. Tạo `AGENTS.md` tại repo root (copy template từ financial-app)
3. Tạo `.claude/skills/agents/projects/{id}/`
4. Thêm `stack/{stackId}/` nếu khác uk-monorepo
5. Phase 0 từ `framework/templates/`

---

*Cập nhật S1–S13 khi đổi cấu trúc — [quality/agent-sync-and-delivery.md](./quality/agent-sync-and-delivery.md)*
