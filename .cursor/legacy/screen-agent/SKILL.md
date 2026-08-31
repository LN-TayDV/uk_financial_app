---
name: screen-agent
description: >-
  Điều phối toàn bộ task gắn màn hình financial-app: Discovery (nếu cần) → BA → GATE user
  → Coder → Review → Test. Dùng khi user nêu screen key (com-demo-001, fn-*), báo bug UI,
  hoặc yêu cầu sửa/thêm tính năng một màn cụ thể.
---

# screen-agent — orchestrator (SSOT)

> **Mọi kiến thức agent học được** → ghi **vào skill** (file này hoặc skill phase) + **Nhật ký**.
> **Cấm** tạo `.md` rải trong `view/`, `uk.fn`, root, `screen-runtime/docs/` mới, v.v.

| Được | Cấm |
|------|-----|
| Sửa skill + Nhật ký | File `.md` one-off trong source product |
| `uk.vue/.../build/**` — CLI/codegen | Doc trùng nội dung đã có trong skill |
| Comment tiếng Việt **trong code** (`[1][2]`) | Comment thay cho skill / BA doc |
| Per-screen: `screens/{key}/AGENT.md` (bootstrap) | Nhân bản quy tắc chung ra từng folder view |

## Bước 0 — xác định màn

1. Tra screen key trong [`registry.md`](../agents/projects/financial-app/registry.md).
2. Chưa có screen key → hỏi user, không đoán. Entry màn: `screens/{screenKey}/AGENT.md`.

## Bước 1 — kiểm tra gate

| Status registry | Tiếp theo |
|---|---|
| `planned` / chưa có | `Skill(screen-discovery)` → Phase 0 bootstrap |
| `ready` | Vào thẳng BA |

## Bước 2 — chạy các phase

Track bằng `TaskCreate` (1 task/phase), cập nhật status khi chạy:

1. `Skill(screen-ba)` — ra BA doc. **Dừng.** In ra và chờ user trả lời OK rõ ràng —
   không tự coi im lặng hoặc phán đoán của mình là đồng ý.
2. `Skill(screen-coder)` — chỉ sau khi BA OK. Diff surgical, chỉ file trong BA §5.
3. `Skill(screen-review)` — tự review trước khi báo cáo bất cứ gì cho user.
4. `Skill(screen-unit-test)` — chạy `./gradlew test{ScreenId}`; phải PASS trước khi báo cáo.

## Luật

- Không viết code trước khi gate BA thông qua.
- Không commit trừ khi user yêu cầu rõ ràng.
- Không kết luận task "xong"/"đã giao" — chỉ user được nói điều đó. Sau Phase 4 PASS:
  "Phase 4 PASS — chờ bạn xác nhận giao hàng."
- Task loại `new-logic` (BA §8) — không tự implement, dừng và chờ hướng dẫn từ user.
- screen-runtime: chỉ `screenRoutingCatalog` + `routing-navigate` + `view-path-navigate` — xem
  [`uk.vue/.../screen-runtime/CLAUDE.md`](../../../uk.vue/src/main/webapp/screen-runtime/CLAUDE.md).
- Script: chỉ `uk.vue/.../build/**` (trừ SSOT product `finance-formulas/scripts/`).

Luật đầy đủ: `CLAUDE.md` (root) · Chi tiết gate: [`framework/README.md`](../agents/framework/README.md).

---

## Dev-ops cheatsheet

Ports (`runBe`/`runFe`), kill scripts (`killBePorts`/`killFePorts`/`killDevPorts`), BE platform
`-PukSpringModules`, MVVM/routing screen-runtime, quy ước comment tiếng Việt — đã tách sang
[`agents/framework/stack/uk-monorepo/uk-monorepo-dev-ops.md`](../agents/framework/stack/uk-monorepo/uk-monorepo-dev-ops.md)
(không phải orchestration logic, xem file đó thay vì tìm ở đây).

---

## Nhật ký

| Ngày | Việc đã làm |
|------|-------------|
| 2026-07-21 | SPLIT (Priority 3, `SKILL_REFACTOR_PLAN.md`): tách cheatsheet dev-ops/port/MVVM/routing sang `agents/framework/stack/uk-monorepo/uk-monorepo-dev-ops.md`; file này chỉ còn orchestration logic (registry lookup → gate check → phase routing). |
| 2026-07-15 | Merge SSOT từ `.cursor/skills/screen-agent/SKILL.md` (nay đã xoá) vào đây — skill này là SSOT duy nhất. |
| 2026-07-05 | Xóa `.cursor/agents/screen-agent.md` — SSOT chỉ còn skill (zip gọn). |

**Sau mỗi task:** thêm dòng Nhật ký — **không** tạo file md mới trong source.
