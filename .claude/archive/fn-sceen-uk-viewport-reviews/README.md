# UK Viewport Reviews — Fleet index

> **Skill:** [`uk-viewport-upgrade`](../../skills/uk-viewport-upgrade/SKILL.md)  
> **Archetype SoT:** [`16-uk-classic-viewport.md`](../vue-ui-components/16-uk-classic-viewport.md)  
> **Per screen:** `.claude/agents/.../screens/fn-*/uk-viewport-review.md`

| Doc | Role |
|-----|------|
| [FLEET-UK-GAP.md](./FLEET-UK-GAP.md) | Đối chiếu fleet FN ↔ UK (sau khi viết review) |
| [REFACTOR-ALL-PROMPT.md](./REFACTOR-ALL-PROMPT.md) | Prompt dán Agent để refactor theo wave |
| [catalog.json](./catalog.json) | Nguồn generate review |

## Quy ước Status

| Status | Nghĩa |
|--------|--------|
| `DRAFT` | Review sơ bộ từ code + archetype map |
| `READY` | Đã gắn UK twin ảnh / gap đủ để code |
| `PASS` | Refactor xong, checklist §5 tick |

## Skip (không viết / không wave FE product)

`fn-fov-*`, `fn-siif-*`, `demo/`, `ffr/`, `hbm/`, `func/` — ngoài scope product checklist trừ user mở riêng.
