---
name: step-3
description: >-
  SPEC.md authoring + validation for the 68-screen pipeline. Step 3 in the
  Step 1→6 workflow. The 14-section SPEC structure is documented in
  SCREEN_DESIGN_LANGUAGE.md beside this file; the validator is
  validate-specs.cjs. Replaces the original 1,629-line SKILL.md that
  duplicated the 14-section structure described in uk-design/SKILL.md
  §2 — that material is canonical at uk-design; the body files in this
  directory hold the deep-dive reference and the validator.
version: 1.0
domain: SHARED
status: POINTER
inputs: [Domain SoT from step-2, uk-design body files]
outputs: [SPEC.md per screen, validation report from validate-specs.cjs]
depends_on: [uk-business, uk-domain, uk-design]
---

# step-3 — SPEC authoring + validation

> **Canonical 14-section SPEC structure is defined in
> [`uk-design/SKILL.md` §2](../uk-design/SKILL.md).** This skill is a
> thin pointer; the substantive content lives in the body files in this
> directory.

## Contents of this directory

| File | Purpose |
|---|---|
| [`SCREEN_DESIGN_LANGUAGE.md`](SCREEN_DESIGN_LANGUAGE.md) | Deep-dive reference for the 14-section SPEC structure (historical, may overlap with `uk-design/SKILL.md` §2) |
| [`validate-specs.cjs`](validate-specs.cjs) | Node validator for SPEC.md files; checks 14-section structure against MATRIX.md |

## When to use

- Authoring a new SPEC.md: read `uk-design/SKILL.md` §2 first (canonical),
  then `SCREEN_DESIGN_LANGUAGE.md` for the deep-dive reference
- Validating a SPEC.md: run `node validate-specs.cjs <path-to-SPEC.md>`
- Auditing §1–§14 status: see `workflows/step3/MATRIX.md`

## Status

This skill was retired as an orchestrator and replaced by `uk-design`
in the 2026-09-25 consolidation. The body files in this directory are
preserved as historical reference. The placeholder SKILL.md (75 bytes,
containing "Test content line 2.") was replaced with this pointer in
2026-10-14 as part of Stage 3 of the operating-system migration.
