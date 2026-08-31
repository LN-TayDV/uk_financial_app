# fn-cf-102 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../framework/process/bareme.md)
>
> ⚠️ **Chưa có API thật.** Trọng tâm: grid inline-edit CRUD + ràng buộc "chỉ 1 mặc định" — bài học
> từ SPA gốc (SPEC §12 mục 3): bản đầu có 0 `<script>`, nút Sửa không nạp gì, Thêm/Lưu/Hủy không
> phản hồi — phải tránh lặp lại.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại) |

---

# Method-01 — CRUD kịch bản mock + ràng buộc 1 mặc định

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[cf102.a.vm.ts]
  V --> LIST[Mock scenarios list]
  LIST -->|Sửa| FORM[Nạp dòng vào formModel]
  FORM -->|Thêm kịch bản| NEWROW[Tạo dòng mới, prompt tên, nạp vào form]
  FORM -->|Lưu| LIST
  FORM -->|tick Mặc định + Lưu| UNSETOTHERS[Bỏ tick tất cả dòng khác]
  FORM -->|Hủy| RESET[Reset formModel]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `formModel`, `editingId` | `scenarios[]` cập nhật |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|-----------------|-----------|---------|
| 1 | `Cf102A.editScenario(id)` | id → nạp `formModel` | Sửa | ✅ |
| 2 | `Cf102A.addScenario()` | tên (prompt) → dòng mới, nạp form | Thêm kịch bản | ✅ |
| 3 | `Cf102A.saveScenario()` | `formModel` → ghi đè `scenarios[]`, nếu `macDinh=true` thì bỏ tick dòng khác | Lưu | ✅ |
| 4 | `Cf102A.cancelEdit()` | — → reset `formModel` | Hủy | ✅ |
| 5 | BE endpoint `/settings/cf/scenarios` | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Mọi ctx module BE cho `cf`/scenario planning.
- `uk.fn/fn.ctx/ffr`.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/cf/102/a/index.vue` | Method-01 |
| `view/cf/102/a/cf102.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] Cả 4 nút (Sửa/Thêm/Lưu/Hủy) + tick Mặc định đều wire thật
- [ ] Chỉ 1 `MacDinh=true` tại 1 thời điểm
- [ ] Test FE-only PASS
