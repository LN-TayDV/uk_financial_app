# uk.core refactor — Phase 4 web stack

**Date:** 2026-06-30  
**Status:** Done  
**Depends on:** P3 (ScopedValue context)

---

## Mục tiêu

Chuẩn hóa web layer theo Spring Boot 4 — gom filter chain, bỏ servlet listener thừa, `OncePerRequestFilter`, Problem Details tùy chọn.

---

## Deliverables

### 1. Filter chain SSOT — `ArcWebFilterOrder` + `WebConfiguration`

Mọi filter arc đăng ký tại **một** class `WebConfiguration`:

| Order | Constant | Filter |
|------:|----------|--------|
| 0 | `WEB_APP_ROUTING` | `WebAppRoutingFilter` |
| 1 | `APP_CONTEXT` | `AppContextFilter` |
| 2 | `SCOPED_CONTEXT` | `ArcScopedContextFilter` |
| 3 | `OBSERVABILITY` | `ArcObservabilityFilter` |
| 4 | `REQUEST_PREPROCESSOR` | `RequestPreProcessor` |
| 5 | `CSRF` | `CsrfProtectionFilter` |
| 6 | `SUB_SESSION` | `HttpSubSessionFilter` |
| 7 | `RESPONSE_TIME` | `ResponseTimeAggregateFilter` (conditional) |

Đã xóa: `ScopedContextConfiguration`, filter bean rải trong `ObservabilityConfiguration` / `PerformanceConfiguration`.

### 2. `OncePerRequestFilter`

Đã chuyển: `AppContextFilter`, `WebAppRoutingFilter`, `CsrfProtectionFilter`, `HttpSubSessionFilter`.

### 3. HTTP request access

- **Xóa** `HttpServletRequestProducer` (ServletRequestListener + ThreadLocal, không có caller)
- **Thêm** `HttpRequestHolder` — `RequestContextHolder` (Spring chuẩn)

### 4. Errors — RFC 7807 tùy chọn

```properties
arc.web.errors.problem-details=false   # mặc định — FE giữ JSON ServerError
```

Khi `true` **và** `Accept: application/problem+json` → `ProblemDetail` qua `ArcServerErrorProblemDetails`.

Mặc định `Accept: application/json` → body `ServerError` như cũ (không phá FE).

### 5. Security

`SecurityConfiguration` — Spring Security stateless; CSRF arc vẫn ở `CsrfProtectionFilter`.

---

## Tests

| Class | Nội dung |
|-------|----------|
| `ArcWebFilterOrderTest` | Thứ tự constant |
| `WebFilterOrderTest` | Bean registration |
| `HttpRequestHolderTest` | RequestContextHolder |
| `ArcServerErrorProblemDetailsTest` | Map ServerError → ProblemDetail |
| `WebExceptionHandlerProblemDetailTest` | Accept negotiation |

```powershell
./gradlew :uk.core:test --tests "nts.arc.spring.boot.*" --tests "application.web.advice.*"
```

---

## Phase tiếp theo

**P5 — Time bridge:** `GeneralDateTime` ↔ `java.time` (giữ wire format).
