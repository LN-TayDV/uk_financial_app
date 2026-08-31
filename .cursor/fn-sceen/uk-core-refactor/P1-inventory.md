# uk.core refactor — Phase 1 inventory

> Baseline snapshot for Java 21 modernization (see [P1-baseline.md](P1-baseline.md)).

**Date:** 2026-06-30  
**Module:** `uk.core` (`nts.arc.*`, `application.*`)  
**Build:** Java 21 toolchain, Spring Boot 4.0.6

---

## 1. Quy mô

| Metric | Value |
|--------|------:|
| Java source files (`src/main/java`) | 395 |
| Java test files (`src/test/java`) | 9 classes, 17 test methods |
| Package root | `nts.arc` (377 files), `application` (18 files) |

---

## 2. Legacy pattern tags

| Tag | Files affected | Phase xử lý | Ghi chú |
|-----|---------------:|-------------|---------|
| `ThreadLocal` | 8 | P3 | `AppContext`, scoped holders, stopwatch |
| `scoped/*/cdi/*` | 4 | P3 | Pseudo-CDI — rename → Spring scope |
| `reflection/*` | 8 | P6–P7 | `CommandProxy`, validation scan |
| `GeneralDateTime` | 37 | P5 | Bridge `java.time`, giữ wire format |
| `synchronized` | 4 | P8 | Perf collector, request preprocessor |
| `import javax.*` | 0 | — | Đã Jakarta |
| `record` | 28 | — | Đã dùng Java 16+ |
| Virtual thread API | 2 | P8 | `AsyncConfiguration`, `ApplicationInitializer` |
| EJB diagnose | 1 | P10 | `StatelessBeansChecker` — dead code candidate |

---

## 3. Package dependency map (logic)

```mermaid
flowchart TB
    subgraph Entry["application.*"]
        PA[PlatformApplication]
        CFG[config / web.advice]
    end

    subgraph ArcCore["nts.arc — platform"]
        CTX[context + scoped]
        WEB[web — filters, routing, session]
        LWS[layer.ws — JSON, exception]
        LINF[layer.infra — JPA, CommandProxy]
        LDOM[layer.dom / layer.app]
        TASK[task — async, quartz, parallel]
        TIME[time — GeneralDateTime]
        VAL[validate + primitive]
        REFL[reflection]
        SPR[spring.boot — config]
        I18N[i18n]
        DIAG[diagnose]
    end

    PA --> SPR
    PA --> ArcCore
    WEB --> CTX
    LWS --> TIME
    LINF --> REFL
    LINF --> CTX
    TASK --> CTX
    VAL --> REFL
    VAL --> PRIM[primitive]
```

### Quy tắc phụ thuộc (ArchUnit — CI gate)

| Rule | Mô tả |
|------|--------|
| `layer.dom ↛ layer.ws` | Domain không phụ thuộc REST |
| `layer.dom ↛ web.communicate` | Domain không gọi HTTP client |
| `no javax.*` | Chỉ Jakarta |

**Known exception (P6):** `ApplicationTemporaryFileFactory` → `WebAppContext` — xử lý khi refactor file layer.

Chạy: `./gradlew :uk.core:test --tests "nts.arc.architecture.*"`

---

## 4. Spring Boot configuration surface

| Class | Vai trò |
|-------|---------|
| `WebConfiguration` | Filter chain order 0–5 (+ observability @2) |
| `ObservabilityConfiguration` | Micrometer tags + observability filter |
| `ArcQuartzHealthIndicator` | Quartz health (standby-aware) |
| `SecurityConfiguration` | Stateless, CSRF off (arc filter riêng) |
| `JacksonConfiguration` | `GeneralDateTime` serde |
| `AsyncConfiguration` | Virtual thread executors |
| `QuartzConfiguration` | Job store |
| `PerformanceConfiguration` | Response time (conditional) |

Filter order (documented):

| Order | Filter |
|------:|--------|
| 0 | `WebAppRoutingFilter` |
| 1 | `AppContextFilter` |
| 2 | `ArcObservabilityFilter` (P2) |
| 3 | `RequestPreProcessor` |
| 4 | `CsrfProtectionFilter` |
| 5 | `HttpSubSessionFilter` |
| 6 | `ResponseTimeAggregateFilter` (nếu bật log) |

---

## 5. Test harness (P1 deliverable)

| Test class | Phạm vi |
|------------|---------|
| `PlatformApplicationSmokeTest` | Spring context + BeanLocator + JsonMapper |
| `ScopedContextTest` | Clone / restore |
| `SessionContextProviderTest` | ThreadLocal path |
| `RequestContextProviderTest` | ThreadLocal path |
| `GeneralDateTimeJacksonTest` | JSON round-trip |
| `CommandProxySmokeTest` | JPA insert/update H2 |
| `WebFilterOrderTest` | Filter registration order |
| `ArcArchitectureTest` | ArchUnit layer rules |

```powershell
./gradlew :uk.core:test
./gradlew :uk.core:compileJava
```

---

## 6. Rủi ro refactor (ranked)

1. **Scoped context (P3)** — async + virtual thread context bleed
2. **GeneralDateTime (P5)** — JSON/DB contract với FE + ctx
3. **CommandProxy reflection (P6)** — optimistic lock / tenant audit
4. **Filter reorder (P4)** — multi-webapp routing regression

---

## 7. Phase tiếp theo

→ **P2 Observability:** ✅ Micrometer + Actuator + MDC — xem `P2-observability.md`  
→ **P3 Context:** `ScopedValue` thay `ThreadLocal` + bỏ pseudo-CDI
