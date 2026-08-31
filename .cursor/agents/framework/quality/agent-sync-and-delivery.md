# Agent — Đồng bộ tài liệu & cổng giao hàng

> **Hai quy tắc meta** — áp dụng mọi lần thêm/sửa rule, skill, workflow trong `.cursor/agents/`.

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
| S6 | `.cursor/skills/screen-{agent,discovery,ba,coder,review,unit-test}/` | Đổi hành vi phase |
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
rg "baseline|predict|giao hàng" .cursor/agents/ .cursor/skills/
```

- Term / quy tắc mới → **grep** toàn `.cursor/agents/` + `.cursor/skills/`  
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
| Sau cập nhật rule | "Đã cập nhật S1–S12 — **chưa giao hàng**, chờ user review" | "Không còn sót", "Đã xong hết" |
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
- [ ] S1 … S12 (liệt kê path)

### Rà mâu thuẫn
- [ ] rg / đọc file còn term cũ
- [ ] template + {screenId} mẫu khớp rule mới

### Giao hàng
- [ ] **Chưa giao hàng** — chờ user xác nhận
- User giao hàng: _(trống — chỉ user điền)_
```

---

*Liên kết: [standard-fix-process.md](../process/standard-fix-process.md) §8 · [README.md](../README.md)*
