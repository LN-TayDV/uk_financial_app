---
name: fn-form-001-unit-test
description: >-
  Test fn-form-001. Chưa có backend — FE-only, không có Gradle test{ScreenId} riêng. PASS = render đúng SPEC.
---

# fn-form-001 — Unit Test (Phase 4)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)

```bash
# Chưa có task Gradle riêng cho fn-form-001 (không có Java code)
# Kiểm tra thủ công theo test-matrix.md
cd uk.vue/src/main/webapp
npx vue-tsc --noEmit -p build/typescript/ts-config-modules/fn.json
UK_SCREEN_MODULES="form/001,form/002,form/101,form/102" FORCE_SCREEN_BUILD=1 node build/cli/build-layers.cjs
```

- Test chỉ FE (`index.vue` + `*.vm.ts`) — không có `src/test/java` cho màn này ở Phase 0/2.
- Agent verify theo checklist test-matrix.md §2 (manual/observed).
- PASS → báo "Phase 4 PASS — chờ user xác nhận giao hàng" | FAIL → quay Coder.
