# Quy trình chuẩn fix màn hình financial-app (STANDARD)

> **Entry rules:** [README.md](../README.md) — gate G1–G5 **trước** khi đọc task / fix bug.  
> **Áp dụng cho MỌI task/bug** gắn màn hình ({ScreenId}, QMD005, CS00121, …).  
> **{ScreenId}** = [triển khai mẫu đầy đủ](../../projects/financial-app/screens/{screenId}/) — màn khác **cùng quy trình**, khác nội dung khảo sát.

**Agent KHÔNG ĐƯỢC bỏ qua bước nào** — kể cả bug nhỏ, hotfix, hay task màn chưa có agent.

---

## 0. Kích hoạt (khi nào bắt buộc chạy quy trình này)

| Có ít nhất 1 điều | → Bắt buộc STANDARD |
|-------------------|---------------------|
| User nêu screen key (`com-demo-001`, `fn-*`, …) | ✅ |
| Path FE `pages/...`, template, Vuex module | ✅ |
| Bug trên UI màn payroll | ✅ |
| Sửa BE/FE liên quan 1 màn cụ thể | ✅ |

**Không có Screen ID?** → Agent **phải hỏi** trước khi code. Không đoán.

---

## 1. Sơ đồ quy trình (không rẽ nhánh bỏ phase)

```
[NHẬN TASK]
     │
     ▼
┌─────────────────────────────────────────┐
│ BƯỚC A — Tra registry.md         │
│ Screen ID? Status ready?                │
└─────────────────┬───────────────────────┘
                  │
     status ≠ ready ──► PHASE 0 (bắt buộc, xong hết checklist §2)
                  │
     status = ready ──► agents/projects/financial-app/screens/{screenId}/AGENT.md
                  │
                  ▼
┌─────────────────────────────────────────┐
│ PHASE 1 — BA (skill + output §4)        │
└─────────────────┬───────────────────────┘
                  ▼
┌─────────────────────────────────────────┐
│ ⛔ GATE — User xác nhận BA OK?          │
│ CHƯA OK → không code                    │
└─────────────────┬───────────────────────┘ OK
                  ▼
┌─────────────────────────────────────────┐
│ PHASE 2 — Coder (surgical, §5)          │
└─────────────────┬───────────────────────┘
                  ▼
┌─────────────────────────────────────────┐
│ PHASE 3 — Review (§6)                   │
└─────────────────┬───────────────────────┘
                  ▼
┌─────────────────────────────────────────┐
│ PHASE 4 — Test chạy thực tế (§7)        │
│ PASS → kết luận xong | FAIL → Phase 2   │
└─────────────────────────────────────────┘
```

---

## 2. PHASE 0 — Màn chưa có agent (BẮT BUỘC, không được nhảy Coder)

> Chi tiết: [new-screen-bootstrap.md](./new-screen-bootstrap.md)

**Điều kiện:** `registry.md` status ≠ `ready` HOẶC thiếu folder `agents/projects/financial-app/screens/{screenId}/`

### Checklist Phase 0 — tick hết mới được Phase 1

| # | Việc | Output | ⛔ Bỏ qua = vi phạm |
|---|------|--------|---------------------|
| 0.1 | Xác định Screen ID, folder `{screenId}` lowercase | ID chuẩn | Code sai màn |
| 0.2 | Khảo sát FE: page, template, store, endpoint.ts | Ghi API list | BA sai scope |
| 0.3 | Khảo sát BE: WebService, Finder, Domain, Entity | Ghi stack DDD | Coder sửa bậy |
| 0.4 | Copy `framework/templates/` → `agents/projects/financial-app/screens/{screenId}/` | 7+ files | Không có barem |
| 0.5 | Điền `workflow.md` (Phần 1–4 + §1.6 API inventory) | Doc tổng quan→chi tiết | Không có map API |
| 0.5b | Điền **`workflow-fe-map.md`** | Vuex, header, blob | Bug FE không trace |
| 0.6 | Điền `workflow-coder-map.md` (mỗi API skeleton) | Lưu đồ, I/O, 🔒 | Coder phá API |
| 0.7 | Điền `risk-matrix.md` (domino + Risk ID skeleton) | Matching rủi ro | Regression |
| 0.7b | Điền **`test-matrix.md`** (OP catalog + TM-xx) | [operation-test-matrix-method.md](../testing/operation-test-matrix-method.md) | BA/Coder lệch test |
| 0.7c | **`test-case-catalog.md`** — TM từng đoạn D1–D6 (**cấm** `*Test.java`) | [agent-test-case-rule.md](../testing/agent-test-case-rule.md) | TM không trace |
| 0.8 | Điền `business-analysis.md` (khung + §7 link test-matrix) | Rủi ro Entity | Sửa bậy PK |
| 0.9 | Tạo 4 `skills/` extends `framework/skills/` | Skill màn | Phase lệch |
| 0.10 | `AGENT.md` entry point | Link đủ doc | User không giao task |
| 0.11 | Gradle `test{ScreenId}` — [gradle-test-guide.md](../stack/uk-monorepo/gradle-test-guide.md) | Task regression | Không verify |
| 0.12 | `registry.md` → `ready` | Registry | Màn mãi “planned” |

**Cấm Phase 0:** sửa business code (trừ user yêu cầu fix ngay trong cùng task sau 0.12).

**Mẫu tham chiếu:** [screens/{screenId}/](../../projects/financial-app/screens/{screenId}/) — cấu trúc file phải **tương đương**.

---

## 3. Bộ tài liệu bắt buộc mỗi màn `ready`

| File | Mục đích |
|------|----------|
| `AGENT.md` | Entry — giao task vào đây |
| `workflow.md` | Tổng quan → API → Domain↔Entity + §1.6 API inventory |
| `workflow-fe-map.md` | **FE:** Vuex, ENDPOINTS, header PG, blob |
| `workflow-coder-map.md` | **BE:** Lưu đồ, I/O, ý nghĩa code |
| `risk-matrix.md` | Rủi ro BA/Coder, API domino |
| `test-matrix.md` | **Ma trận test theo thao tác** — OP → TM |
| `test-case-catalog.md` | **TM từng đoạn D1–D6** — nguồn test case agent |
| `business-analysis.md` | Nghiệp vụ sâu, case tiềm ẩn |
| `skills/` × 4 | BA, Coder, Review, Test |

Barem tóm tắt: [bareme.md](./bareme.md)

---

## 4. PHASE 1 — BA (bắt buộc + GATE)

Skill: [skills/screen-ba/SKILL.md](../../../screen-ba/SKILL.md) + `{screenId}/skills/ba-requirements/`

### Checklist BA — tick hết trước GATE

| # | Việc |
|---|------|
| 1.1 | Đọc `workflow.md` Phần 1 + § API liên quan task |
| 1.2 | Đọc `risk-matrix.md` + `business-analysis.md` + **`test-matrix.md`** (OP/TM) |
| 1.3 | Summary task (2–4 câu) — user hiểu đúng |
| 1.4 | Bug / mong muốn vs kỳ vọng |
| 1.5 | **Deliverable** — checklist “xong khi nào” |
| 1.6 | Scope: API-0X, layer, notificationKey (nếu có) |
| 1.7 | **Files được phép sửa** (tối thiểu) |
| 1.8 | Out of scope |
| 1.9 | Acceptance criteria Given/When/Then |
| 1.10 | Phân loại: bug-fix / enhancement / **new-logic** |
| 1.11 | §9 Risk ID + **TM regression** + **API regression** (domino) |
| 1.12 | **⛔ Present BA → hỏi user OK** |

| User trả lời | Agent |
|--------------|-------|
| OK / đồng ý / proceed | → Phase 2 (nếu không phải `new-logic`) |
| Cần sửa / chưa đúng | → Cập nhật BA, hỏi lại — **không code** |
| Thiếu thông tin | → Hỏi cụ thể — **không đoán** |
| new-logic chưa hướng dẫn | → **Dừng**, chờ user tự làm / đưa hướng dẫn / code mẫu |

**Agent không được tự coi BA OK** (trừ user nói “làm luôn không confirm”).

### 4.1 BA output (bắt buộc in ra cho user)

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

---

## 5. PHASE 2 — Coder (chỉ sau GATE OK)

Skill: [skills/screen-coder/SKILL.md](../../../screen-coder/SKILL.md) + `{screenId}/skills/coder/`

### Checklist Coder — tick trước commit

| # | Việc |
|---|------|
| 2.1 | BA user **OK** + không phải new-logic chưa có hướng dẫn |
| 2.2 | Đọc `workflow.md` § API task |
| 2.3 | Đọc **`risk-matrix.md`** — Risk ID, domino |
| 2.3b | Đọc **`test-matrix.md` §3** — TM bắt buộc sau fix (BA §9) |
| 2.3c | Đọc **`workflow-fe-map.md`** nếu bug UI/export/header |
| 2.4 | Đọc **`workflow-coder-map.md`** § API — 🔒/⚠️/✅ |
| 2.5 | Chỉ file trong BA §5 |
| 2.6 | **Hỏng ở đâu sửa ở đó** — không rewrite method/class |
| 2.7 | Không đụng 🔒 |
| 2.8 | Giữ I/O contract (JSON/Blob) |
| 2.9 | Logic mới phát sinh → **dừng**, báo user |
| 2.10 | `ReadLints` file đã sửa |

### 5.1 Nguyên tắc cốt lõi — ví dụ cụ thể

> **Hỏng ở đâu, sửa ở đó.** Không viết lại toàn bộ logic.

| Được | Cấm |
|------|-----|
| Sửa đúng dòng / block gây bug | Rewrite cả method / class / Domain Service |
| Thêm 1–3 dòng null-check, guard | Refactor "cho sạch" vùng không liên quan |
| Copy pattern có sẵn trong file | Thiết kế lại luồng nghiệp vụ |
| Sửa file trong BA §5 | Sửa file ngoài scope |

### 5.2 Logic mới phát sinh — quy trình dừng

Nếu trong lúc fix phát hiện cần **logic nghiệp vụ mới** (không có trong BA, không có pattern sẵn):

1. **DỪNG Coder**
2. Báo user: mô tả gap, đề xuất phương án ngắn (không implement)
3. **Chờ user** tự code hoặc hướng dẫn chi tiết từng bước
4. Chỉ implement phần user đã chỉ định

### 5.3 Coder output (bắt buộc in ra cho user)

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

## 6. PHASE 3 — Review

Skill: [skills/screen-review/SKILL.md](../../../screen-review/SKILL.md)

| # | Pass |
|---|------|
| 3.1 | Diff ⊆ BA files scope |
| 3.2 | Risk ID traceability |
| 3.3 | Không rewrite / không 🔒 |
| 3.4 | API domino đã test hoặc BA ghi out-of-scope |
| 3.5 | DDD boundary OK |

**Fail → quay Phase 2**, không Phase 4.

---

## 7. PHASE 4 — Test (PASS mới được kết luận xong)

Skill: [skills/screen-unit-test/SKILL.md](../../../screen-unit-test/SKILL.md)

| # | Việc |
|---|------|
| 4.1 | Đọc [test-case-catalog.md](../../projects/financial-app/screens/{screenId}/test-case-catalog.md) + [unit-test-vigilance.md](../testing/unit-test-vigilance.md) — **từng TM, từng đoạn D1–D6** |
| 4.2 | Viết/cập nhật `*Test.java` **chỉ** TM unit trong BA §9 — **cấm** `src/main` |
| 4.3 | **Agent tự chạy** `cd uks.be/financial-app && ./gradlew test{ScreenId}` |
| 4.4 | BUILD SUCCESSFUL, 0 failed |
| 4.5 | Báo cáo vigilance per-TM + manual TM BA §9 |

**FAIL → Phase 2**, không báo user “xong”.

---

## 8. Checklist tổng — một task (agent tự verify cuối)

```markdown
## STANDARD completion — {SCREEN_ID} — {task title}

### Phase 0 (nếu màn mới)
- [ ] 0.1–0.12 done, registry ready

### Phase 1 BA
- [ ] Output 9 section + §9 Risk
- [ ] ⛔ User OK: {date/confirm}

### Phase 2 Coder
- [ ] risk-matrix + coder-map quét
- [ ] Surgical diff only

### Phase 3 Review
- [ ] Pass

### Phase 4 Test
- [ ] Vigilance V1–V6 mỗi TM BA §9 (báo cáo §5 UNIT-TEST-VIGILANCE)
- [ ] gradlew test{ScreenId} PASS (nếu có Java test)
- [ ] test-case-catalog.md cập nhật (Java impl nếu có)
- [ ] Manual TM tick: [...]

### ⛔ Giao hàng (chỉ user)
- [ ] **Chưa giao hàng** — agent cấm tự kết luận xong
- User xác nhận giao hàng: _(user điền — "giao hàng" / "task xong")_
```

**Agent được báo:** Phase x PASS — **chờ user giao hàng**.  
**Chưa có lời user** → coi còn lỗi/thiếu. [agent-sync-and-delivery.md](../quality/agent-sync-and-delivery.md) §2.

---

## 9. Vi phạm — agent KHÔNG ĐƯỢC

| # | Vi phạm |
|---|---------|
| V1 | Nhảy thẳng code khi màn chưa Phase 0 |
| V2 | Bỏ BA hoặc bỏ GATE user |
| V3 | Rewrite logic / refactor ngoài scope — **đặc biệt màn chưa bug** ([test-case-philosophy.md](../testing/test-case-philosophy.md) §4) |
| V4 | Bỏ Review hoặc bỏ chạy Gradle |
| V5 | Test trong `src/main/java` |
| V6 | Kết luận OK khi test FAIL |
| V7 | Sửa API không test domino (risk-matrix §1) |
| V8 | Tự làm new-logic không user hướng dẫn |
| V9 | Tự kết luận **giao hàng** / task xong khi user chưa xác nhận |
| V10 | Thêm rule mới mà **không** đồng bộ hết agent (S1–S13) |

---

## 10. Tra cứu nhanh

| Cần gì | File |
|--------|------|
| BA output template | [§4.1](#41-ba-output-bắt-buộc-in-ra-cho-user) trong file này |
| Coder output template | [§5.3](#53-coder-output-bắt-buộc-in-ra-cho-user) trong file này |
| Barem tài liệu | [bareme.md](./bareme.md) |
| Bootstrap màn mới | [new-screen-bootstrap.md](./new-screen-bootstrap.md) |
| Templates | [framework/templates/](../templates/) |
| **Mẫu hoàn chỉnh** | [screens/{screenId}/AGENT.md](../../projects/financial-app/screens/{screenId}/AGENT.md) |
| Registry | [registry.md](../../projects/financial-app/registry.md) |
| Skills chung | [rules/skills/](../../../) |

---

## 11. Giao task (user)

```
@.claude/skills/agents/projects/financial-app/screens/{screenId}/AGENT.md
{mô tả bug / yêu cầu}
```

Màn chưa có → agent **tự Phase 0** rồi chạy Phase 1–4 — **không hỏi “có bootstrap không?”**.
