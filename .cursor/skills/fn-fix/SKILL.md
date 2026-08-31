---
name: fn-fix
description: >-
  /fn-fix  ELane C Vue fix from queue or target path. LAW.md then this skill.
  Use for /fn-fix, fleet fix, "sửa màn", residual UI on uk.fn view/**.
  Not full /fn-ui group reconstruct.
---

# `/fn-fix`  EVue fix (Lane C)

Read `.cursor/LAW.md` first. Do not load FINAL-UI-CONSTITUTION / archive 15 mdc / financial-ui constitution 01 E3 unless a step names ONE file.

## Trigger

`/fn-fix` · `/fn-fix <path|fleet>` · NL: «sửa màn …», «fix fleet»

## Artifacts

| File | Role |
|------|------|
| `.cursor/fn-run/queue.yaml` | Work list (create from `queue.example.yaml` if missing) |
| `.cursor/fn-run/done.json` | Completed items (append) |
| `.cursor/fn-run/report.md` | Last run summary |

## Read first (mandatory)

1. `.cursor/LAW.md`  Eliving UI SoT  
2. `.cursor/rules/fn-router.mdcc`  Estay Lane C  
3. ChềEmềEU0/U1 / gold archive nếu LAW im lặng **và** user/skill chềEđịnh một file.

If target is SET-only ↁEalso follow `Skill(fn-set)`.  
If target is Main analysis ↁEalso follow `Skill(fn-main)`.

## Workflow

### 1) Resolve scope

- Arg path ↁEthat screen (and siblings only if user said fleet/group).  
- `fleet` or no arg ↁEread `queue.yaml` `items[]` where `status: pending`.  
- Empty queue ↁEask user for screenId / path (do not invent a huge fleet).

### 2) Per item

1. Open `index.vue` + `*.style.css` (+ vm if needed).  
2. Classify: SET MD · Main · Criteria · other.  
3. Apply matching checklist in `.cursor/fn-run/VALIDATE.md`.  
4. Edit minimum files; preserve domain strings / `codeLabel` on forms.  
5. If SoT SCSS/Vue control changed ↁE`npm run vite:common` in `uk.vue/.../webapp`.  
6. Mark item `done` in queue + append `done.json`.

### 3) Stop

- Write short `report.md`: changed paths · residual · validate pass/fail.  
- **No commit** unless user asks.

## Anti-patterns

- Gate SPA / `spa.html` / FIN* as SoT  
- Purple redesign / random cards  
- Commit without ask  
- Expanding to whole monorepo when user named one screen
