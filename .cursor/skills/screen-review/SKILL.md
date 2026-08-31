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

### UI research traceability (chỉ khi BA có §10 — task chạm UI)
- [ ] BA §10 R1–R8 đã điền đủ (kể cả dòng N/A), không bỏ trống
- [ ] Mọi `NOT APPLIED`/`DEVIATION` trong Decision table có block Deviation log kèm lý do
- [ ] Implementation khớp Decision table §10 — lệch mà không ghi Deviation = 🔴
- [ ] Không có "visual patch component" (component tạo ra chỉ để vá 1 lỗi pixel cụ thể)
- [ ] Lệch pixel (nếu có) đã sửa ở root cause (TGrid/token/container), không phải magic
      number tại điểm hiển thị — xem [ui-research-standard.md](../../agents/framework/quality/ui-research-standard.md) §6
- [ ] Nếu BA đánh dấu "UI re-engineering lớn" (§3.0): TGrid Capability Matrix (§9.1) +
      Element classification (§10.3) + Final Research Gate (§8.1) đều có trong BA, không
      thiếu mục nào — reject nếu BA bỏ qua mà tự nhận là bug nhỏ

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
