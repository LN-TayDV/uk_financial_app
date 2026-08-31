# rules/  Emục lục cha→con (NN- / NN_)

**Ops:** [`../RULES.md`](../RULES.md) · **Map:** [`../MAP.md`](../MAP.md) · **Package (Lane E ARCHIVE):** [`../fn-screen/`](../fn-screen/README.md)  
**Product router:** [`.claude/rules/fn-router.mdcc`](../../rules/fn-router.mdcc)  EVue = Lane C; SPA gate = Lane E only.

## Quy ước

| Cấp | Pattern | Ví dụ |
|-----|---------|--------|
| Cha (dưới rules/) | `^\\d{2}-[a-z0-9]+(-[a-z0-9]+)*$` | `01-constitution` |
| Con / cháu | `^\\d{2}_[a-z0-9]+(-[a-z0-9]+)*$` | `02_recursive-deployment` |
| Lá | đúng **1ÁE* `SKILL.md` (§1…§N) |  E|

Layer mới = `11-`… · Corpus SPA ↁE`fn-screen/` (Lane E) · Cấm file lẻ `FINAL-*.md` / `ADR-*.md` / README thứ 2 trong lá.

## Tầng 01ↁE0

| NN | Path | Entry |
|----|------|-------|
| 01 | [`01-constitution/`](./01-constitution/SKILL.md) | FINAL · Best-First · Recursive R0–R26 · Continuous · ADR |
| 02 | [`02-business-decision/`](./02-business-decision/SKILL.md) | |
| 03 | [`03-truth-evidence/`](./03-truth-evidence/SKILL.md) | |
| 04 | [`04-simulation/`](./04-simulation/SKILL.md) | |
| 05 | [`05-experience/`](./05-experience/SKILL.md) | dictionary · user-test |
| 06 | [`06-visual-system/`](./06-visual-system/SKILL.md) | JP visual |
| 07 | [`07-screen-builder/`](./07-screen-builder/SKILL.md) | domain template |
| 08 | [`08-validation/`](./08-validation/SKILL.md) | Gate · Spec Pack · agent-skills |
| 09 | [`09-product-ba/`](./09-product-ba/SKILL.md) | product · FIRDE (**Lane B**) |
| 10 | [`10-domain/`](./10-domain/SKILL.md) | module BA |

## «đềEquy» SPA  EchềELane E

1. [`01-constitution/05_best-first-recursive/SKILL.md`](./01-constitution/05_best-first-recursive/SKILL.md)
2. [`01-constitution/02_recursive-deployment/SKILL.md`](./01-constitution/02_recursive-deployment/SKILL.md)
3. [`08-validation/01_gate/SKILL.md`](./08-validation/01_gate/SKILL.md)  Ebanner Lane E
4. [`08-validation/06_agent-skills/01_spa-recursive-ux/SKILL.md`](./08-validation/06_agent-skills/01_spa-recursive-ux/SKILL.md)
5. Sửa `fn-screen/` ↁE`build-spa.ps1`

**Mặc định sản phẩm:** Vue Lane C  EU0+U1  Ekhông chạy pipeline trên.
