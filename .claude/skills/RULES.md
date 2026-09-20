# RULES — Ops ngắn

> MAP = index. Agent không đọc cả MAP mỗi task. Router + LAW là entry.

> Law chi tiết: `skills/rules/**/SKILL.md` (FIRDE/SPA — disable auto). Ops cho agent.

## SoT sản phẩm

1. Router: [`.claude/fn-router.md`](../fn-router.md)  
2. Living UI: [`.claude/LAW.md`](../LAW.md)  
3. Map (index only): [`MAP.md`](./MAP.md)

## Slash commands (ưu tiên khi user gõ ngắn)

| Lệnh | Skill | Lane |
|------|-------|------|
| `/fn` · `/fn-fix` | `fn-commands` →`fn-fix` | C |
| `/fn-set` | `fn-set` | C |
| `/fn-main` | `fn-main` | C |
| `/fn-audit` | `fn-audit` | C (read-only) |
| `/fn-ui` | `fn-ui-stack` | C (group 1–2) |
| UK CSS | `fn-uk-css` | C |
| Formula | `fn-formula` | BE |
| Artifacts | `.claude/fn-run/` | queue · VALIDATE · report |

## Lane mặc định

| Path / câu hỏi | Lane | Làm gì |
|----------------|------|--------|
| `uk.fn/**/view/**` UI-only | **C** | **`Skill(fn-ui-stack)`** purpose/type →**U0** + **U1** →13/14/15 |
| `/fn` · `/fn-fix` · `/fn-set` · `/fn-main` | **C** | Skills mỏng trên; SoT vẫn U0+U1 + `.mdc` |
| `/fn-ui` · làm lại / cải tạo màn | **C** | **`Skill(fn-ui-stack)`** — XXXX = **entry**; refactor **cả parent group** + report |
| layout IA / museum / entity tabs | **C** | `fn-ui-stack/principles/` (evolve rules; không cộng dồn) |
| registry / BA→coder→test | **D** | `screen-agent`; Coder = U0+U1 |
| `fn-sceen/MASTER` / SPEC / scope | **A** | BA — không đụng view vì “align UI — |
| FIRDE / decision graph | **B** | `rules/09-product-ba/` — UI last; **không** SPA |
| `skills/fn-screen/**` / «đềEquy» | **E** | archive SPA + build-spa — **không** SoT Vue |

## Cấm chung

- `spa.html` / FIN* làm SoT UI **mới**  
- Copy JSF từ UniversalK (U1b) vào `.vue`  
- Gate SPA #0–9 trong lane C/D  
- Hand-edit `spa.html`  
- Nhầm **P0/P1 product** với **U0/U1 UI** hoặc **AP0** audit

## Skills top-level hợp lềE

`rules/` · `archive/fn-screen/` (E) · `screen-*` · `fn-*` · `fn-commands` · `fn-fix` · `fn-set` · `fn-main` · `fn-audit` · `vue-ui-components` · `fn-ui-stack` — [`MAP.md`](./MAP.md).
