# DECISIONS & LIMITATIONS — Kilo execution layer (2026-10-17)

> Per MASTER §24 ("Xác minh cơ chế chạy Kilo thực tế trước khi tạo task")
> and §30 ("Không bịa lệnh CLI, API, MCP tool hoặc khả năng Kilo").

## Status of Kilo as a runtime in this session

After thorough verification of the available toolset:

| Capability | Available? | Evidence |
|---|---|---|
| `kilo` CLI executable in PATH | **NO** | `which kilo` returns nothing; no entry in `.kilo/jetbrains.json` |
| Kilo MCP tool | **NO** | No `mcp__kilo__*` tool in this session's tool list |
| Kilo slash command | **NO** | No `/kilo` in available commands |
| Background Kilo agent | **NO** | No Agent type named `kilo`; only `general-purpose` |
| Workflow file that spawns Kilo | **NO** | `.claude/workflows/kilo/` does not exist |
| Skill that invokes Kilo | **PARTIAL** | `skills/kilo-run/SKILL.md` exists but its content is orchestrator instructions, not a runtime |

**Conclusion**: Kilo is referenced throughout the project (skills, docs, prior
rounds) as a *concept* — a delegated executor pattern. But in **this** session
running on this hardware, there is **no live Kilo process** to dispatch to.

## How this round handles the gap

Per MASTER §25 (decomposition) and §30 (resume & failure policy), I am
decomposing the work into task contracts stored in `tasks/`, then **executing
them myself** in this Claude session, in a controlled order, with
per-task evidence files. The workspace structure remains useful as:

- a registry of what needs to be done
- an evidence log of what was done
- a resume checkpoint for the next session/agent

Each task is "Kilo-runnable" in principle: the contract specifies inputs,
scope, acceptance criteria, and forbidden changes, exactly as Kilo would
expect. A future session with a real Kilo runtime can pick up the same
contracts and execute them.

## Decisions recorded in this round

| ID | Decision | Why | Where |
|---|---|---|---|
| DEC-2026-10-17-01 | Claude acts as the executor when no live Kilo runtime is available | Honest about the limit; preserves the task contract format for future Kilo | this file §1 |
| DEC-2026-10-17-02 | Run vue-tsc + vitest + build as the canonical "no regression" gate before/after every change | These are the only deterministic checks available in this environment | per-evidence file |
| DEC-2026-10-17-03 | Kilo task contracts are stored under `.claude/work/tasks/kilo-tasks/tasks/`; evidence under `evidence/`; status in `STATUS.md` | Reuses the workspace structure the user mandated; avoids creating a parallel orchestration tree | STATUS.md, README.md |
| DEC-2026-10-17-04 | FKB work is the next priority after baseline cleanup, per MASTER PHẦN V §10 (Damodaran chain) and PHẦN IV §7 (Domain Engineering) | FKB is the unique differentiator of Finora and the most underused in the current prototype | `tasks/FIN-014.md`, `FIN-015.md`, `FIN-016.md`, `FIN-017.md` |
| DEC-2026-10-17-05 | Layout standard (Action → Filter → Table) is applied to 3 representative screens (SEC/ORD/APA) before broader rollout | Pick screens where the standard fits directly; avoid forcing it on screens where it doesn't apply | `tasks/FIN-018.md` |

## What is NOT a decision (out of my authority to make)

- Whether to onboard a real Kilo runtime in this repo
- Whether to deploy Finora outside the prototype
- Whether to change business domain boundaries (Investment vs Corporate)
  without product owner sign-off
- Whether to commit / push to a remote branch (no Git remote confirmed)
