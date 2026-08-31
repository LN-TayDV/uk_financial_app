# Agent — Đồng bộ tài liệu & cổng giao hàng

> **Ba quy tắc meta** — áp dụng mọi lần thêm/sửa rule, skill, workflow trong `.claude/skills/` (không riêng `.claude/skills/agents/`).

---

## 0. Trước khi tạo Skill mới — ưu tiên mở rộng (Skill Governance, 2026-07-19)

Mục tiêu: giữ Skill Library **nhỏ, rõ ràng, ổn định** — ít Skill hơn nhưng mỗi Skill mạnh hơn, thay vì nhiều Skill nhỏ chồng chéo.

**Bắt buộc theo thứ tự ưu tiên khi có yêu cầu mới:**

1. Cập nhật Prompt (bổ sung ví dụ/hướng dẫn trong Skill hiện có)
2. Cập nhật Rule (sửa quy tắc trong Skill hiện có)
3. Cập nhật Example
4. Refactor Workflow (trong Skill hiện có)
5. Refactor Skill (đổi cấu trúc nhưng vẫn 1 Skill)
6. Merge Skill (gộp 2 Skill trùng trách nhiệm)
7. Rename Skill
8. **Cuối cùng mới** — tạo Skill mới

**Chỉ được tạo Skill mới khi chứng minh đủ 4 điều** (ghi rõ trong PR/commit hoặc câu trả lời cho user, không tạo âm thầm):

- Không có Skill nào hiện tại phù hợp.
- Không thể mở rộng Skill hiện tại (đã thử ở bước 1–7 và không khả thi).
- Skill mới có trách nhiệm **hoàn toàn khác**, không chồng chéo Prompt/Workflow/Business/Output với Skill nào.
- Giá trị độc lập của Skill mới là gì.

**Trùng trách nhiệm phát hiện sau này:** nếu 2 Skill giải quyết cùng vấn đề (trùng Prompt/Workflow/Business/Output) → phải **gộp hoặc xóa**, không giữ song song "để phòng hờ".

*Quy tắc này áp dụng cho toàn bộ `.claude/skills/` (không chỉ `.claude/skills/agents/framework/`) — khi tạo/sửa skill ở `fn-sceen/`, `vue-ui-components/`, `screen-agent/`… đều phải qua bước ưu tiên này trước.*

---

## 1. Thêm đoạn mới → cập nhật **hết** agent (không sót)

Khi thêm hoặc đổi **bất kỳ** quy tắc / tinh thần / bước quy trình mới, agent **phải rà soát và cập nhật đồng bộ** toàn bộ các điểm liên quan — **không** chỉ sửa 1 file rồi kết luận xong.

### Checklist đồng bộ (tick hết trước khi báo cáo user)

| # | Vị trí | Cập nhật khi… |
|---|--------|---------------|
| S1 | File rule **mới hoặc sửa** (nguồn chính) | Luôn |
| S2 | [README.md](../README.md) + [STRUCTURE.md](../STRUCTURE.md) | Rule mới / đổi gate |
| S3 | [standard-fix-process.md](../process/standard-fix-process.md) | Đổi quy trình |
| S4 | [bareme.md](../process/bareme.md) | Đổi barem màn |
| S5 | Root `CLAUDE.md` § Luật cứng | Gate rule tóm tắt |
| S6 | `.claude/skills/screen-{agent,discovery,ba,coder,review,unit-test}/` | Đổi hành vi phase |
| S7 | [templates/](../templates/) | Đổi scaffold Phase 0 |
| S8 | [operation-test-matrix-method.md](../testing/operation-test-matrix-method.md) | Đổi TM / predict |
| S9 | [bug-prediction-matrix-rule.md](../testing/bug-prediction-matrix-rule.md) | Anti-panic |
| S10 | [AGENTS.md](../../../../AGENTS.md) (repo root) | Đổi cấu trúc |
| S11 | [projects/financial-app/screens/{screenId}/](../../projects/financial-app/screens/{screenId}/) | Reference màn |
| S12 | `{screenId}/skills/*` override (nếu có) | Skill màn cụ thể |
| S13 | [AGENTS.md](../../../../AGENTS.md) (repo root) | Đổi entry cross-tool |

### Cách rà (bắt buộc)

```bash
# Tìm chỗ còn mâu thuẫn / thiếu link
rg "baseline|predict|giao hàng" .claude/skills/agents/ .claude/skills/
```

- Term / quy tắc mới → **grep** toàn `.claude/skills/agents/` + `.claude/skills/`  
- File cũ còn mâu thuẫn → **sửa** hoặc ghi `deprecated` + link file mới  
- Template thiếu placeholder mới → bổ sung

**Cấm:** thêm rule vào 1 file, các file khác vẫn ghi quy trình cũ.

---

## 2. Cổng giao hàng — **chỉ user** được báo task xong

| Ai | Được kết luận "giao hàng" / "task xong"? |
|----|------------------------------------------|
| **User** | ✅ — khi user nói rõ: *giao hàng*, *task xong*, *OK deliver*, *chốt*, … |
| **Agent** | ❌ — **cấm** tự kết luận hoàn thành framework / task |

### Trạng thái agent được phép báo

| Trạng thái | Agent được nói | Agent **không** được nói |
|------------|----------------|---------------------------|
| Sau Phase 4 PASS | "Phase 4 PASS — chờ user xác nhận giao hàng" | "Task xong", "Framework hoàn thiện", "Delivered" |
| Sau cập nhật rule | "Đã cập nhật S1–S13 — **chưa giao hàng**, chờ user review" | "Không còn sót", "Đã xong hết" |
| User chưa phản hồi | "Còn mở — chờ feedback user" | Coi im lặng = OK |

### Quy ước

> **Chưa có lời user xác nhận giao hàng → coi như còn lỗi / còn thiếu.**  
> Agent tiếp tục chỉnh khi user báo thiếu — không tự đóng task.

Gradle PASS, Review pass, checklist §8 tick — **tất cả chỉ là nội bộ**. Cổng cuối = **user giao hàng**.

---

## 3. Checklist cuối mỗi lần sửa agent (meta-task)

```markdown
## Agent sync report — {mô tả thay đổi}

### Files đã cập nhật
- [ ] S1 … S13 (liệt kê path)

### Rà mâu thuẫn
- [ ] rg / đọc file còn term cũ
- [ ] template + {screenId} mẫu khớp rule mới

### Giao hàng
- [ ] **Chưa giao hàng** — chờ user xác nhận
- User giao hàng: _(trống — chỉ user điền)_
```

---

*Liên kết: [standard-fix-process.md](../process/standard-fix-process.md) §8 · [README.md](../README.md)*
