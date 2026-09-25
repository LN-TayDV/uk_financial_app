---
name: {screenId}-unit-test
description: >-
  Test {SCREEN_ID}. src/test/java only. Chạy test{ScreenId}. PASS = OK.
---

# {SCREEN_ID} — Unit Test (Phase 4)

**Barem:** [rules/bareme.md](../../../../../../framework/bareme.md)  
**Skill chung:** [skills/screen-unit-test/SKILL.md](../../../../../../skills/screen-unit-test/SKILL.md)

```bash
cd uks.be/financial-app
./gradlew test{ScreenId}
```

- Test chỉ `src/test/java/**/{screenId}/`
- Agent **tự chạy** Gradle
- PASS → task OK | FAIL → quay Coder
