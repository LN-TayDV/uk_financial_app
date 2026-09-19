# Legacy Gradle / JVM build — retired

The monorepo is **Python + Vue only**. Root `README.md` forbids Gradle/JDK.

## Status

| Artifact | Status |
|----------|--------|
| `gradlew`, `gradlew.bat`, `build.gradle.kts`, `settings.gradle.kts`, `gradle.properties`, `gradle/` | **Đã gỡ khỏi working tree** (patterns còn trong `.gitignore` để không quay lại) |
| `uk.build/` | Retired WAR manifest — see [legacy-build.md](legacy-build.md) |
| Dev run | `_tools/*.cmd` + `npm run uk` — no JVM |

## If PyCharm asks "Import Gradle project?"

**Cancel.** Use [../IDE/PYCHARM_SETUP.md](../IDE/PYCHARM_SETUP.md) with Python interpreter `uk.core\.venv\Scripts\python.exe`. Invalidate Caches nếu IDE vẫn cache Gradle module.

## Historical reference

Java-era refactor notes archived at:

`.claude/archive/uk-core-refactor-java/`

Do not use `./gradlew` commands from old docs or skills without verifying they were updated.
