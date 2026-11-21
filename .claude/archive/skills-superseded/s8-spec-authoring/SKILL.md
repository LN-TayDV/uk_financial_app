---
name: s8-spec-authoring
description: DEPRECATED — Merged into s7-screen-design. SPEC.md authoring và validation cho pipeline 68 màn hình đã gộp vào s7-screen-design. Không sử dụng s8; dùng s7-screen-design cho SPEC.md + HTML mock per màn hình. Lệnh /s8-spec-authoring đã ngừng, dùng lệnh của s7-screen-design.
---
# s8-spec-authoring — DEPRECATED

> **Skill này đã được gộp vào s7-screen-design.** Toàn bộ nội dung SPEC.md authoring
> (14-section structure, HTML mock, validate-specs.cjs) hiện tại nằm ở
> `s7-screen-design/SKILL.md`. s8-spec-authoring giữ lại chỉ cho mục đích tham chiếu
> lịch sử, không được gọi để thực thi.

**Sử dụng thay thế:** `s7-screen-design` (mọi SPEC authoring task)
**Xem chi tiết:** `.claude/skills/s7-screen-design/SKILL.md` §2 (14 canonical sections)
**Lý do gộp:** s8 là thin wrapper/pointer trùng lặp với s7-screen-design §2;
gộp tránh hai nguồn authority cho cùng một SPEC structure.

## Contents of this directory

| File | Purpose |
|---|---|
| [`SCREEN_DESIGN_LANGUAGE.md`](SCREEN_DESIGN_LANGUAGE.md) | Deep-dive reference for the 14-section SPEC structure (historical, may overlap with `s7-screen-design/SKILL.md` §2) |
| [`validate-specs.cjs`](validate-specs.cjs) | Node validator for SPEC.md files; checks 14-section structure against MATRIX.md |

## When to use

- Authoring a new SPEC.md: read `s7-screen-design/SKILL.md` §2 first (canonical),
  then `SCREEN_DESIGN_LANGUAGE.md` for the deep-dive reference
- Validating a SPEC.md: run `node validate-specs.cjs <path-to-SPEC.md>`
- Auditing §1–§14 status: see `workflows/step3/MATRIX.md`

## Status

This skill was retired as an orchestrator and replaced by `s7-screen-design`
in the 2026-09-25 consolidation. The body files in this directory are
preserved as historical reference. The placeholder SKILL.md (75 bytes,
containing "Test content line 2.") was replaced with this pointer in
2026-10-14 as part of Stage 3 of the operating-system migration.
