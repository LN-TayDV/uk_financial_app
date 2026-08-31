# Quy trình nhận task — Screen Agent (end-to-end)

> **Quy trình chuẩn (master):** [standard-fix-process.md](./process/standard-fix-process.md) — **mọi màn, mọi bug, không bỏ bước.**  
> File này: chi tiết phase BA/Coder output. {ScreenId} = [mẫu](./AGENT.md).

---

## 0. Khi nào kích hoạt

User giao task có (hoặc suy ra được):

- Screen ID (`{ScreenId}`, `QMD005`, …)
- Mô tả bug / yêu cầu / mong muốn

Agent **tự chạy toàn bộ quy trình** dưới đây — không cần user nhắc từng phase.

---

## 1. Sơ đồ tổng quan

```
[Nhận task]
     │
     ▼
┌─────────────┐     màn chưa ready
│ Phase 0     │ ──► bootstrap agent + workflow
│ Bootstrap   │
└──────┬──────┘
       ▼
┌─────────────┐
│ Phase 1 BA  │ ──► summary + đầu ra mong muốn
└──────┬──────┘
       ▼
┌─────────────┐     chưa OK
│ ⛔ GATE     │ ──► hỏi user, sửa BA, KHÔNG code
│ User xác    │
│ nhận BA     │
└──────┬──────┘     OK ✅
       ▼
┌─────────────┐     logic mới phát sinh
│ Phase 2     │ ──► DỪNG — báo user, chờ hướng dẫn
│ Coder       │     (user tự code / chỉ đường)
└──────┬──────┘     fix bug / đúng scope
       ▼
┌─────────────┐
│ Phase 3     │
│ Review      │
└──────┬──────┘
       ▼
┌─────────────┐
│ Phase 4     │ ──► chạy gradlew → PASS = xong
│ Unit Test   │
└─────────────┘
```

---

## 2. Phase 0 — Bootstrap (màn chưa `ready` — **tạo agent mới**)

Xem [discovery/codebase-scan-method.md](../discovery/codebase-scan-method.md) + [process/new-screen-bootstrap.md](./new-screen-bootstrap.md) + barem [bareme.md](./bareme.md).

| Việc | Kết quả |
|------|---------|
| Copy `framework/templates/` | `agents/projects/financial-app/screens/{screenId}/` đầy đủ barem |
| Khảo sát FE/BE | `workflow.md` + `workflow-coder-map.md` |
| Registry + Gradle | status `ready`, `test{ScreenId}` |

**Không code business** cho đến khi agent màn `ready`.

---

## 3. Phase 1 — BA (bắt buộc, có gate user)

Skill: `.claude/skills/screen-ba/SKILL.md` + `{screenId}/skills/ba-requirements/SKILL.md`

### 3.1 BA làm gì (theo thứ tự)

| Bước | Hành động |
|------|-----------|
| B1 | **Xác nhận yêu cầu** — đọc task user, hỏi lại nếu thiếu Screen ID / repro / expected |
| B2 | **Summary task** — giải thích lại bằng lời đơn giản user hiểu đúng vấn đề |
| B3 | **Mong muốn / bug** — hiện tượng sai vs hành vi đúng mong muốn |
| B4 | **Đầu ra của task** — sau khi xong phải thấy gì? (file, API response, không còn lỗi X, …) |
| B5 | **Scope kỹ thuật** — API, layer DDD, file được phép sửa (tối thiểu) |
| B6 | **Phân loại** — `bug-fix` / `enhancement` / **`new-logic`** (logic mới phát sinh) |
| B7 | **Trình bày BA output** — format §3.2 |
| B8 | **⛔ GATE — hỏi user xác nhận** — "BA đã đúng chưa? OK thì chuyển Coder" |

### 3.2 BA output (bắt buộc in ra cho user)

```markdown
# BA — {SCREEN_ID} — {tiêu đề ngắn}

## 1. Summary (tôi hiểu task như sau)
{2–4 câu: user muốn gì, tại sao}

## 2. Bug / hiện trạng (nếu có)
- **Đang xảy ra:** ...
- **Kỳ vọng đúng:** ...

## 3. Đầu ra mong muốn (deliverable)
Sau khi fix xong:
- [ ] ...
- [ ] ...

## 4. Scope kỹ thuật
| Mục | Giá trị |
|-----|---------|
| Screen | {SCREEN_ID} |
| API liên quan | API-0X ... |
| notificationKey (nếu có) | ... |
| Layer | WS / App / Dom / Infra / FE |

## 5. Files được phép sửa (Coder — tối thiểu)
- `path/to/file.java` — lý do, dòng/vùng ước lượng

## 6. Out of scope (cố ý không đụng)
- ...

## 7. Acceptance criteria
- Given ... When ... Then ...

## 8. Phân loại task
- [ ] bug-fix — sửa chỗ hỏng
- [ ] enhancement — bổ sung trong scope có sẵn
- [ ] **new-logic** — logic nghiệp vụ mới → **Coder KHÔNG tự làm**, chờ user hướng dẫn

## 9. Rủi ro (nếu có)
- ...

---
**⛔ Xác nhận:** BA trên đã đúng chưa? (OK / cần sửa / thêm thông tin)
```

### 3.3 Quy tắc GATE

| User trả lời | Agent làm |
|--------------|-----------|
| **OK** / đồng ý / proceed | Chuyển Phase 2 Coder (nếu không phải `new-logic`) |
| Cần sửa / chưa đúng | Cập nhật BA, hỏi lại — **không code** |
| Thiếu thông tin | Hỏi cụ thể — **không đoán** |
| Task = logic mới | Đánh dấu `new-logic` → **không vào Coder** cho đến khi user đưa hướng dẫn / code mẫu |

**Agent không được tự coi là "OK"** — phải present BA summary và chờ user (trừ user nói rõ "không cần confirm, làm luôn").

---

## 4. Phase 2 — Coder (chỉ sau BA OK)

Skill: `.claude/skills/screen-coder/SKILL.md` + `{screenId}/skills/coder/SKILL.md`

**Đọc trước khi sửa:** `{screenId}/workflow-coder-map.md` § API scope (lưu đồ, Input/Output, ý nghĩa khối code, 🔒/⚠️).

### 4.1 Nguyên tắc cốt lõi

> **Hỏng ở đâu, sửa ở đó.** Không viết lại toàn bộ logic.

| Được | Cấm |
|------|-----|
| Sửa đúng dòng / block gây bug | Rewrite cả method / class / Domain Service |
| Thêm 1–3 dòng null-check, guard | Refactor "cho sạch" vùng không liên quan |
| Copy pattern có sẵn trong file | Thiết kế lại luồng nghiệp vụ |
| Sửa file trong BA §5 | Sửa file ngoài scope |

### 4.2 Logic mới phát sinh

Nếu trong lúc fix phát hiện cần **logic nghiệp vụ mới** (không có trong BA, không có pattern sẵn):

1. **DỪNG Coder**
2. Báo user: mô tả gap, đề xuất phương án ngắn (không implement)
3. **Chờ user** tự code hoặc hướng dẫn chi tiết từng bước
4. Chỉ implement phần user đã chỉ định

### 4.3 Coder output

```markdown
# Coder — {SCREEN_ID}

## Thay đổi
| File | Vùng sửa | Lý do (map acceptance criteria) |
|------|----------|----------------------------------|

## Không sửa (cố ý giữ nguyên)
- ...

## Self-check
- [ ] Chỉ file trong BA scope
- [ ] Không rewrite logic ngoài vùng hỏng
- [ ] ReadLints OK
```

---

## 5. Phase 3 — Review

Skill: `.claude/skills/screen-review/SKILL.md`

- Verify BA scope + minimal diff + không rewrite
- **Fail** → quay Coder, không sang Test

---

## 6. Phase 4 — Unit Test

Skill: `.claude/skills/screen-unit-test/SKILL.md`

- Test trong `src/test/java` only
- **Chạy** `./gradlew test{ScreenId}`
- **PASS** → task hoàn thành | **FAIL** → quay Coder

---

## 7. Checklist agent (một task)

- [ ] Phase 0 (nếu màn mới)
- [ ] BA output đầy đủ §3.2
- [ ] User xác nhận BA (GATE)
- [ ] Coder: surgical fix only
- [ ] Không tự làm new-logic
- [ ] Review Pass
- [ ] test{ScreenId} chạy thực tế — PASS

---

## 8. Entry point theo màn

| Màn | Entry |
|-----|-------|
| {ScreenId} (mẫu barem) | [screens/{screenId}/AGENT.md](./AGENT.md) |
| Màn khác | `agents/projects/financial-app/screens/{screenId}/AGENT.md` — **tạo ở Phase 0** nếu chưa có |

Barem: [bareme.md](./process/bareme.md) | Templates: [templates/](./templates/)
