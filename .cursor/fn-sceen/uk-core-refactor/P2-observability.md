# uk.core refactor — Phase 2 observability

**Date:** 2026-06-30  
**Status:** Done  
**Depends on:** P1 test harness

---

## Mục tiêu

Bổ sung observability hiện đại **song song** legacy perf log (`ResponseTimeAggregateFilter`) — không thay thế ngay.

---

## Deliverables

### 1. Micrometer HTTP metrics

| Metric | Loại | Tags |
|--------|------|------|
| `arc.http.server.requests` | Timer | `method`, `status`, `uri`, `webapp` |
| `arc.http.server.slow_requests` | Counter | khi ≥ `arc.server.performance-warn-threshold-ms` |

**Code:** `nts.arc.diagnose.observability.HttpRequestMetricsRecorder`  
**Filter:** `ArcObservabilityFilter` (order **2**, sau `AppContextFilter`)

Xem metric mẫu:

```powershell
curl http://localhost:8082/actuator/metrics/arc.http.server.requests
```

### 2. Structured logging (MDC)

| MDC key | Nguồn |
|---------|--------|
| `requestId` | UUID / request |
| `webAppId` | `WebAppContext` hoặc parse URI |
| `companyId` | `AppContext.user()` |
| `programId` | Request context → fallback AppContext |

**Log pattern:** `uk.core/src/main/resources/logback-spring.xml`

### 3. Actuator

```properties
management.endpoints.web.exposure.include=health,info,metrics
management.health.db.enabled=true
```

| Health contributor | Class |
|--------------------|--------|
| Database | Spring Boot built-in |
| Quartz | `ArcQuartzHealthIndicator` (standby OK khi `auto-startup=false`) |

### 4. Filter chain (cập nhật)

| Order | Filter |
|------:|--------|
| 0 | `WebAppRoutingFilter` |
| 1 | `AppContextFilter` |
| 2 | `ArcScopedContextFilter` (P3) |
| 3 | `ArcObservabilityFilter` (P2) |
| 4 | `RequestPreProcessor` |
| 5 | `CsrfProtectionFilter` |
| 6 | `HttpSubSessionFilter` |
| 7 | `ResponseTimeAggregateFilter` (conditional) |

### 5. Cấu hình

```properties
arc.observability.enabled=true
arc.observability.mdc.enabled=true
arc.observability.http-metrics.enabled=true
arc.observability.warn-slow-requests=true
```

Tắt từng phần khi debug:

```properties
arc.observability.http-metrics.enabled=false
arc.diagnose.response-time-log=on   # legacy file log vẫn dùng được
```

---

## Tests (P2)

| Class | Nội dung |
|-------|----------|
| `HttpRequestUriNormalizerTest` | URI tag cardinality |
| `HttpRequestMetricsRecorderTest` | Timer + slow counter |
| `ArcRequestMdcSupportTest` | MDC lifecycle |
| `ObservabilityActuatorSmokeTest` | `/actuator/health`, `/metrics` |
| `WebFilterOrderTest` | order 2 observability |

```powershell
./gradlew :uk.core:test
```

---

## Phase tiếp theo

**P3 — Request context:** ✅ `ScopedValue` — xem `P3-scoped-context.md`  
**P4 — Web stack:** Problem Details, functional security filter chain
