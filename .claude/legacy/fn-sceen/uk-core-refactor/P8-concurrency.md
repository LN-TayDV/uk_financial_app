# uk.core refactor — Phase 8 concurrency

**Date:** 2026-06-30  
**Status:** Done  
**Depends on:** P3 (request/session ScopedValue), P7 (validation)

---

## Mục tiêu

Hoàn tất migration context sang **Java 21 `ScopedValue`** — bỏ `ThreadLocal` trên `AppContext` / `WebAppContext`; propagate end-to-end qua async/Quartz.

---

## Deliverables

### 1. `ArcScopedValues` — SSOT 4 bindings

| ScopedValue | Type | Facade |
|-------------|------|--------|
| `REQUEST` | `ScopedContext` | `RequestContextProvider` |
| `SESSION` | `ScopedContext` | `SessionContextProvider` |
| `USER` | `UserContext` | `AppContext` |
| `WEB_APP` | `Optional<ResolvedWebAppRequest>` | `WebAppContext` |

API mới: `runWith`/`callWith` 4 tham số, `captureCurrent()`, `ContextCapture`.

### 2. Filter chain (nested ScopedValue)

```
WebAppRoutingFilter  → WEB_APP
AppContextFilter     → USER
ArcScopedContextFilter → REQUEST + SESSION (+ re-bind USER/WEB_APP)
```

Đã xóa `AppContext.set/clear`, `WebAppContext.set/clear`.

### 3. Async / Quartz propagate

| Component | Capture lúc submit |
|-----------|-------------------|
| `AsyncTask` | request, session, **user**, **webApp** |
| `DefaultManagedParallelWithContext` | idem |
| `DefaultAsyncTaskInfoService` | idem |
| `DefaultAsyncTaskListener` | từ `AsyncTask` |
| `JobDataMapSpec` | user + webApp trong JobDataMap |
| `ScheduledJob` | restore 4 bindings |

**Bug fix:** async worker trước đây mất `AppContext` (ThreadLocal không copy sang thread khác).

### 4. `ApplicationTemporaryFileFactory`

Không đổi API — `WebAppContext.currentWebAppName()` hoạt động qua ScopedValue (kể cả async nếu đã capture).

---

## Ngoài scope P8

- `EmbedStopwatchScopeFilter` ThreadLocal (dev-only diagnose)
- `synchronized` trong performance collector (P10 cleanup)
- `AppContext` session bind vẫn qua `HttpSession` attribute

---

## Tests

```powershell
./gradlew :uk.core:test --tests "nts.arc.context.AppContextScopedTest" --tests "nts.arc.web.app.WebAppContextScopedTest" --tests "nts.arc.scoped.*"
```

- Virtual thread propagation USER / WEB_APP
- `ArcScopedContextPropagationTest` — `ContextCapture` full stack
- `CommandProxySmokeTest` — tenant audit qua `AppContext.runWith`

---

## Phase tiếp theo

**P9 — Spring Boot 4 config:** ✅ `ArcProperties` + `@ConfigurationPropertiesScan` — xem `P9-spring-boot-config.md`

**P10 — Legacy cleanup:** dead code, `ARCHITECTURE.md`, ArchUnit.
