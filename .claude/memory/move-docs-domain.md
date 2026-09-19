---
name: move-docs-domain-to-claude
description: docs/ and domain/ moved from root to .claude/ on 2026-09-19
metadata:
  type: project
---

# Move: docs/ và domain/ vào .claude/

**Date:** 2026-09-19
**Commit:** 2a71c4e

## Đã thay đổi

| Từ | Đến |
|-----|------|
| `docs/` | `.claude/docs/` |
| `domain/` | `.claude/domain/` |

## Lý do

- Consolidate tất cả knowledge/docs vào `.claude/`
- Các session mới sẽ tự động load từ `.claude/`
- Dễ maintain hơn

## Ảnh hưởng

- Root `docs/` và `domain/` đã không còn tồn tại
- Cập nhật path trong code nếu hardcode `docs/` hoặc `domain/`
- `.cursorignore` đã update: `docs/excel/**` → `.claude/docs/excel/**`

## Backup/Recovery

```bash
# Undo move
git revert 2a71c4e
```
