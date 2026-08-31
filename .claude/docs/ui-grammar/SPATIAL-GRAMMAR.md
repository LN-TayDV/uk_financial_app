# SPATIAL-GRAMMAR

## Width classes

| Class | Examples | Rule |
|-------|----------|------|
| Fixed | nav, master list, compact selector | ~240–360px starting param when MD; justify |
| Flexible | detail, primary table, chart | Grows with work |
| Content | form fields, labels | Width ∝ data (UK: code 50, name 360) |
| Full | justified primary table / timeline | Only if task needs |

**Forbidden:** `width:100%` by default; LEFT=20%/RIGHT=80% “because space”.

## Height classes

| Class | Rule |
|-------|------|
| Content | Prefer |
| Workspace | Finite list rows (UK `rows:10`) + inner scroll |
| Fill leftover | **Defect** unless semantic |

Giant empty region without purpose → layout defect.

## Spacing

`section_gap > field_gap` · action band ≠ data band · whitespace = cognitive | structural | responsive only.

## Alignment

Related label/input share column. Numbers align for compare. Shared PRIMARY CONTENT AXIS.

## Relational constants (UK)

```text
selection < detail          (coupled MD)
detail expands; selection stable
filter ⊏ result list
```
