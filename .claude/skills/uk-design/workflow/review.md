# Workflow 4 — Review (Phase 3)

> Nguồn: `screen-review` + `fn-ui-governance` + `principles/audits/*`.

---

## 1. Đối chiếu

- [`../RULES.md`](../RULES.md) — canonical rule
- [`.claude/LAW.md`](../../../LAW.md) — living UI SoT
- `KHÔNG-CÒN (C-08)overview.md`
- `{screenId}/workflow.md` (nếu có)
- BA acceptance criteria
- `ui-research-standard.md` (khi task chạm UI)

---

## 2. Checklist (reject nếu fail bất kỳ mục nào)

### BA alignment
- [ ] OP + TM-ID từ BA §9 trace được trong diff / test plan
- [ ] Risk ID từ BA §9 trace được trong diff
- [ ] TM regression đã chạy, hoặc BA ghi rõ out-of-scope
- [ ] API domino regression đã chạy, hoặc BA ghi rõ out-of-scope
- [ ] I/O contract không đổi (trừ BA ghi rõ)

### Surgical fix
- [ ] Đã quét `workflow-coder-map.md` § API (nếu màn có)
- [ ] Diff chỉ chạm file trong BA scope
- [ ] Không rewrite method/class — chỉ vùng hỏng
- [ ] Không đụng khối 🔒
- [ ] Không hunk format/refactor/import không liên quan
- [ ] Không đổi hành vi màn/API khác
- [ ] Không thêm business logic ngoài BA

### Nghiệp vụ
- [ ] API path FE ↔ BE khớp
- [ ] Không phá luồng đặc thù màn (ghi trong workflow)

### UI research traceability (khi BA có §10)
- [ ] BA §10 R1–R8 điền đủ (kể cả dòng N/A), không để trống
- [ ] Mọi `NOT APPLIED` / `DEVIATION` có block Deviation log kèm lý do
- [ ] Implementation khớp Decision table §10 — lệch mà không ghi Deviation = 🔴
- [ ] **Không** có "visual patch component" (component tạo chỉ để vá 1 lỗi pixel cụ thể)
- [ ] Lệch pixel đã sửa ở **root cause** (TGrid/token/container), không phải magic number tại điểm hiển thị
- [ ] Nếu BA đánh dấu "UI re-engineering lớn": TGrid Capability Matrix + Element classification + Final Research Gate đều có trong BA — **reject** nếu BA bỏ qua mà tự nhận là bug nhỏ

### DDD
- [ ] WS không chứa business logic
- [ ] Đúng bounded context

### Quality
- [ ] Scope tối thiểu, đúng style repo
- [ ] Comment nghiệp vụ đúng ngôn ngữ file cho logic phức tạp

### Regression
- [ ] TM baseline + TM predict 🔴 trong scope vẫn đúng
- [ ] Logic gate: không patch lan — sai → quay BA/Coder
- [ ] Mọi `@Test` trong diff trace về test catalog
- [ ] Test suite PASS

---

## 3. Governance review (`/fn-ui-governance`)

> **AUDIT → ANALYZE → CONSOLIDATE → GOVERN.** Không sửa UI/CSS/component. Không rule-spam.

### Khi chạy lại

- Sau thay đổi rule lớn
- Sau khi thêm grammar pack
- Khi phát hiện SoT collision

### Pipeline

```text
UK SOURCE → OBSERVE → CLASSIFY A–M → ABSTRACT → FORMALIZE CORE
  → AUDIT SPA → MERGE/REMOVE → CONSTITUTION → /fn-ui consumes
```

### 15 câu audit đã dùng

| # | Câu hỏi | Kết quả chuẩn |
|---|---------|---------------|
| 1 | Có rule mâu thuẫn không? | conflict resolution: **SIMP thắng** hơn completeness / fewer-screens |
| 2 | Có rule trùng không? | merge (vd `HIER-004` đã merge vào `SIMP-004`) |
| 3 | Có rule chết không? | xoá (vd completeness-first đã DELETE) |
| 4 | Có one-off bị promote thành rule không? | 1 màn → note; ≥2 màn → rule. CF-001 → `NAV-SCALE-001` |
| 5 | Quá nhiều exception? | chỉ giữ exception có ADR |
| 6 | Quá trừu tượng? | thêm WHEN/MUST + VALIDATION |
| 7 | Quá gắn implementation? | tách rule khái niệm khỏi token/hex cụ thể |
| 8 | Có xung đột với financial UX? | task clarity > completeness |
| 9 | Card/dashboard overload? | `AP-001` P0 mega-screen |
| 10–11 | Density | `DENS-005` · C1–C4 |
| 12 | Screen types | screen type map |
| 13 | Có validate được bằng tool? | lint mapping |
| 14 | Có giải thích được không? | decision record |
| 15 | Có tiến hoá được không? | rule-evolution + feedback loop |

---

## 4. Rule disposition log

Khi sửa rule trong [`../RULES.md`](../RULES.md), ghi disposition:

| Disposition | Nghĩa |
|-------------|-------|
| `KEEP` | giữ nguyên |
| `UPDATE` | giữ ID, đổi nội dung |
| `REPLACE` | ID mới thay ID cũ |
| `REMOVE` | xoá hẳn |
| `MERGE` | gộp vào rule khác |
| `WEAKEN` / `STRENGTHEN` | giữ nhưng giảm/tăng phạm vi |

Rule format chuẩn: `WHEN / IF / THEN / BECAUSE / EXCEPTION / EVIDENCE`.

---

## 5. Severity

| Mức | Hành động |
|-----|-----------|
| 🔴 Critical | phải sửa |
| 🟡 Suggestion | ghi nhận |
| 🟢 OK | — |

---

## 6. Output

```markdown
# Review — {SCREEN_ID}

## Summary: Pass / Fail
## Findings
🔴 critical / 🟡 suggestion / 🟢 ok
## Verdict
```

**Fail** → quay lại [`implementation.md`](./implementation.md), không sang test.
**Không tự sửa** trừ khi user yêu cầu.
