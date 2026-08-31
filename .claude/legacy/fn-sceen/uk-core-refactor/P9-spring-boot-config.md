# uk.core refactor — Phase 9 Spring Boot 4 config

**Date:** 2026-06-30  
**Status:** Done  
**Depends on:** P8 (ScopedValue concurrency)

---

## Mục tiêu

Tận dụng Spring Boot 4 idioms — `@ConfigurationProperties` SSOT, gọn config class, dev lazy-init.

---

## Deliverables

### 1. `ArcProperties` — SSOT `arc.*`

| Nested | Properties |
|--------|------------|
| `server` | `exposes-error-details`, `performance-warn-threshold-ms` |
| `async` | `core-pool-size` |
| `observability` | `enabled`, `mdc.enabled`, `http-metrics.enabled`, `warn-slow-requests` |
| `web.errors` | `problem-details` |
| `web-app` | `default-id` |
| `primitive-value` | `search-packages` |
| `dev.proxy` | `enabled`, `port` |
| `diagnose` | `embed-stopwatch`, `response-time-log` |
| `system` | `debug-mode` |

`@ConfigurationPropertiesScan` trên `PlatformApplication`.

### 2. Migrate `@Value` → `ArcProperties`

- `AsyncConfiguration`
- `ApplicationInitializer`
- `DevGatewayRedirectFilter`
- `WebAppRequestParser`
- `PrimitiveValueClasspathScanner`

Legacy bridge key `nts.arc.*` vẫn đọc được qua `ArcRuntimeSettings` (P10).

### 3. Jackson — module factory

`ArcJacksonModuleFactory` tách serializers domain; `JacksonConfiguration` chỉ build `JsonMapper` `@Primary`.

Quartz: `QuartzConfiguration` giữ `SchedulerFactoryBeanCustomizer` — extension point Boot chuẩn, không trùng auto-config.

Security: `SecurityFilterChain` stateless (P4) — không thêm OAuth stub.

### 4. Dev profile

`application-dev.properties`: `spring.main.lazy-initialization=true`

---

## Files

| File | Vai trò |
|------|---------|
| `nts.arc.spring.boot.properties.ArcProperties` | Type-safe config |
| `nts.arc.layer.ws.json.ArcJacksonModuleFactory` | Jackson module |
| `application.PlatformApplication` | `@ConfigurationPropertiesScan` |

---

## Tests

```powershell
./gradlew :uk.core:test --tests "nts.arc.spring.boot.properties.ArcPropertiesBindingTest" --tests "application.PlatformApplicationSmokeTest"
```

---

## Kết thúc refactor

**P10 hoàn tất** — xem [P10-legacy-cleanup.md](P10-legacy-cleanup.md) và [README.md](README.md).
