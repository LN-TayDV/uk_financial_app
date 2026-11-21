---
name: s6-domain-design-ddd
description: DEPRECATED — Merged into s5-domain-design. DDD domain design (Bounded Context, Entity/VO/Enum, Aggregate, Event, Business Rule, Domain Service, ALGO, Use Case, DTO, Screen Item Traceability) now lives solely in s5-domain-design. Do not invoke s6; use s5-domain-design for all domain design tasks.
---

# s6-domain-design-ddd — DEPRECATED

> **Skill này đã được gộp vào `s5-domain-design`.** Toàn bộ nội dung thiết kế domain theo DDD (Bounded Context → Entity/VO/Enum → Aggregate → Event → Business Rule → Domain Service → ALGO → Use Case → DTO → Screen Item Traceability) hiện tại nằm ở `s5-domain-design/SKILL.md`.

**Sử dụng thay thế:** `s5-domain-design` (mọi domain design task)
**Xem chi tiết:** `.claude/skills/s5-domain-design/SKILL.md`

**Lý do gộp:** s5 và s6 đều thiết kế domain theo DDD, phạm vi chồng chéo cao, và s6 phụ thuộc s5 (`depends_on: [s5-domain-design]`). Gộp tránh hai nguồn authority cho cùng một domain contract.

**Luồng bắt buộc (giữ nguyên):**

`STEP-1 Evidence → DOMAIN → USE CASE → DTO → ALGO → SCREEN CONTRACT → STEP-3 SPEC`

STEP-2 KHÔNG thiết kế UI để lấp chỗ trống. STEP-3 KHÔNG tự phát minh Domain để thiết kế UI.

**s6-domain-design-ddd giữ lại chỉ cho mục đích tham khảo lịch sử, không được gọi để thực thi.**
