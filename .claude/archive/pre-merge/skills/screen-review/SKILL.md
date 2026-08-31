---
name: screen-review
description: >-
  Review thay đổi code màn financial-app theo BA scope, layer DDD, và luật surgical-fix
  trước khi báo sẵn sàng test. Dùng ngay sau Coder, hoặc khi review một diff task màn.
---

# screen-review — Phase 3

## Đối chiếu

- [`overview.md`](../../agents/projects/financial-app/overview.md)
- `{screenId}/workflow.md` (nếu có)
- BA acceptance criteria

## Checklist (reject nếu fail bất kỳ mục nào)

### BA alignment
- [ ] OP + TM-ID từ BA §9 trace được trong diff/test plan
- [ ] Risk ID từ BA §9 trace được trong diff
- [ ] TM regression (test-matrix §3) đã chạy, hoặc BA ghi rõ out-of-scope
- [ ] API domino regression đã chạy, hoặc BA ghi rõ out-of-scope
- [ ] I/O contract không đổi (trừ BA ghi rõ)

### Surgical fix
- [ ] Coder đã quét `workflow-coder-map.md` § API (nếu màn có)
- [ ] Diff chỉ chạm file trong BA scope
- [ ] Không rewrite method/class — chỉ vùng hỏng
- [ ] Không đụng khối 🔒
- [ ] Không hunk format/refactor/import không liên quan
- [ ] Không thay đổi hành vi màn/API khác
- [ ] Không thêm business logic mới ngoài BA / hướng dẫn user

### Nghiệp vụ
- [ ] API path FE ↔ BE khớp
- [ ] Không phá luồng đặc thù màn (ghi trong workflow)

### DDD
- [ ] WS không chứa business logic
- [ ] Đúng module bounded context

### Quality
- [ ] Scope tối thiểu, đúng style repo
- [ ] Comment nghiệp vụ đúng ngôn ngữ file cho logic phức tạp

### Regression
- [ ] TM baseline + TM predict 🔴 trong scope vẫn giữ đúng
- [ ] Logic gate: không patch lan — sai → quay BA/Coder ([test-case-philosophy.md](../../agents/framework/testing/test-case-philosophy.md) §5)
- [ ] Mọi `@Test` trong diff trace được về `test-case-catalog.md` D3/D4
- [ ] `test-case-catalog.md` sync (Java impl nếu có)
- [ ] `./gradlew test{ScreenId}` PASS (nếu có Java test)

## Severity

- 🔴 Critical — phải sửa
- 🟡 Suggestion
- 🟢 OK

## Output

```markdown
# Review — {SCREEN_ID}
## Summary: Pass / Fail
## Findings (🔴 critical / 🟡 suggestion / 🟢 ok)
## Verdict
```

Fail → quay lại `Skill(screen-coder)`, không sang test. Không tự sửa trừ khi user yêu cầu.
