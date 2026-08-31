# uk.core refactor — Phase 10 legacy cleanup

**Date:** 2026-06-30  
**Status:** Done  
**Depends on:** P9 (ArcProperties)

---

## Mục tiêu

Xóa dead code legacy; chốt kiến trúc Java 21; ArchUnit + tài liệu.

---

## Deliverables

### 1. Xóa EJB diagnose

| Xóa | Lý do |
|-----|-------|
| `StatelessBeansChecker` | EJB pattern — không còn dùng |
| `StatelessBeansCheckerWebService` | API `/ntscommons/arc/diagnose/checkstateless/*` |

### 2. `ServerSystemProperties` → `ArcRuntimeSettings`

| Trước | Sau |
|-------|-----|
| Static `Environment` bind | `@Component` + `ArcProperties` |
| Key legacy `nts.arc.*` | Fallback + `arc.*` SSOT |

Callers: `EmbedStopwatch`, `PerformanceLogKeeper`, `BoundedVirtualExecutor`, `ParallelConcurrency`, `DynamicRewriteWebService`, `ResponseTimeLogEnabledCondition`.

`ServerEnvironment` — chỉ `@PostConstruct` refresh embed stopwatch.

### 3. ArchUnit mở rộng

- Không package `diagnose.ejb`
- `AppContext` / `WebAppContext` không phụ thuộc `ThreadLocal`
- Không class `ServerSystemProperties`

### 4. Tài liệu

- [README.md](README.md) — index P1–P10
- [ARCHITECTURE.md](../ARCHITECTURE.md) — section Java 21 runtime model

---

## Ngoài scope P10 (backlog)

| Item | Ghi chú |
|------|---------|
| `BeanLocator` static lookup | Nhiều caller — inject dần |
| `SingletonBeansSoftCache` | I18N / enum / async |
| `EmbedStopwatchScopeFilter` ThreadLocal | Dev-only diagnose |
| OAuth2 resource server | Roadmap security |

---

## Tests

```powershell
./gradlew :uk.core:test --tests "nts.arc.architecture.*" --tests "nts.arc.system.ArcRuntimeSettingsTest"
```

---

## Kết thúc refactor 10 phase

Toàn bộ P1–P10 hoàn tất. Chạy `./gradlew :uk.core:test` + `runBe`/`runFe` smoke trước khi merge.
