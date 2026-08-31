# uk.core refactor — Phase 3 request/session context

**Date:** 2026-06-30  
**Status:** Done  
**Depends on:** P1 (tests), P2 (filter chain)

---

## Mục tiêu

Thay `ThreadLocal` + holder thủ công bằng **Java 21 `ScopedValue`** + **Spring `@RequestScope` / `@SessionScope`**.

Tên `CdiRequestContext` / `CdiSessionContext` **giữ nguyên** — triển khai là Spring scope bean, không còn pseudo-CDI hay lớp `@Deprecated`.

---

## Kiến trúc

```mermaid
flowchart LR
    HTTP[HTTP request] --> F1[AppContextFilter]
    F1 --> F2[ArcScopedContextFilter]
    F2 --> SV[ArcScopedValues REQUEST/SESSION]
    SV --> REST[Filter chain + WS]
    ASYNC[Async / Parallel / Quartz] --> SV
```

### API

| Class | Vai trò |
|-------|---------|
| `ArcScopedValues` | `ScopedValue` REQUEST + SESSION, `runWith` / `callWith` |
| `CdiRequestContext` | `@RequestScope` `@Component` |
| `CdiSessionContext` | `@SessionScope` `@Component` |
| `RequestContextProvider` / `SessionContextProvider` | ScopedValue → Spring bean |
| `ArcRequestContext` / `ArcSessionContext` | Facade |
| `ArcScopedContextFilter` | Bind bean → ScopedValue (order **2**) |

### `RequestContextProvider.get()`

1. `ArcScopedValues.REQUEST` (đã bind — HTTP filter hoặc async)
2. `CdiRequestContext` bean (fallback ngoài bind)

---

## Đã xóa (không giữ stub deprecated)

- `ThreadLocalHolder`, `Thread*ContextHolder`
- `Cdi*ContextHolder`
- `switchToThread()` / `switchToCdi()`
- `AsyncTask.setConextsToThread()`
- Package `scoped/*/spring/*` (trùng tên với Cdi*)

---

## Luồng async

| Component | Propagate |
|-----------|-----------|
| `AsyncTask.run()` | `ArcScopedValues.runWith(cloned ctx)` |
| `DefaultManagedParallelWithContext` | `runWith` per worker |
| `DefaultAsyncTaskInfoService` | `runWith` trong executor |
| `ScheduledJob` | `runWith` từ JobDataMap |
| `DefaultAsyncTaskListener.taskStarting` | `runWith` cho DB update |

---

## Filter chain

| Order | Filter |
|------:|--------|
| 0 | WebAppRouting |
| 1 | AppContext |
| **2** | **ArcScopedContext** |
| 3 | ArcObservability |
| 4–7 | PreProcessor, CSRF, SubSession, ResponseTime |

---

## Tests

```powershell
./gradlew :uk.core:test --tests "nts.arc.scoped.*"
```

---

## Phase tiếp theo

**P4 — Web stack:** Problem Details, functional security filter chain.
