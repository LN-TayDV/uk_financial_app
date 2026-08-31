---
name: fn-form-002-unit-test
description: >-
  Test fn-form-002. Chưa có backend — FE-only. PASS = render + validate đúng SPEC.
---

# fn-form-002 — Unit Test (Phase 4)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)

```bash
cd uk.vue/src/main/webapp
npx vue-tsc --noEmit -p build/typescript/ts-config-modules/fn.json
UK_SCREEN_MODULES="form/001,form/002,form/101,form/102" FORCE_SCREEN_BUILD=1 node build/cli/build-layers.cjs
```

- Test chỉ FE — không có `src/test/java` cho màn này.
- Agent verify theo checklist test-matrix.md §2 (manual/observed).
- PASS → báo "Phase 4 PASS — chờ user xác nhận giao hàng" | FAIL → quay Coder.
