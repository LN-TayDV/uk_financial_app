# uk.core refactor — Phase 1 performance baseline

> Template đo trước/sau mỗi phase. Điền số liệu khi chạy trên máy dev/CI.

**Date:** _YYYY-MM-DD_  
**Runner:** _tên / CI job_  
**Profile:** `dev,platform` hoặc `dev,fn,com,at`  
**JDK:** 21 (`java -version`)  
**Command:** `./gradlew runBe` + `./gradlew runFe` hoặc `:uk.core:bootRun`

---

## 1. Startup

| Metric | Baseline | Target (sau P9) | Ghi chú |
|--------|----------:|----------------:|---------|
| Cold start → `ApplicationReadyEvent` (s) | | −15% | Stopwatch từ log |
| Warm restart (devtools off) (s) | | | |
| Heap after ready (MB) | | | VisualVM / Actuator |

---

## 2. HTTP latency (dev, gateway :8085)

Chạy sau warm-up ≥ 30s. Ghi **p50 / p95 / max** (ms).

| Endpoint | Method | p50 | p95 | max | Notes |
|----------|--------|----:|----:|----:|-------|
| `/nts.uk.com.web/view/demo/...` | GET | | | | Shell HTML |
| Constraint API (demo) | POST | | | | JSON body nhỏ |
| I18N resources | GET | | | | Cache warm |
| Async task status | GET | | | | Nếu có task mẫu |

Tool gợi ý: `hey`, `wrk`, hoặc JMeter 10 luồng × 100 request.

---

## 3. Concurrency smoke

| Scenario | Threads | Duration | p95 (ms) | Errors |
|----------|--------:|----------|----------:|-------:|
| 50 concurrent GET view | 50 | 30s | | |
| 200 concurrent (virtual thread target) | 200 | 30s | | |

---

## 4. Build & test gate

| Check | Command | Baseline |
|-------|---------|----------|
| Compile | `./gradlew :uk.core:compileJava` | PASS |
| Unit/smoke | `./gradlew :uk.core:test` | 17 tests |
| Platform dev | `./gradlew runBe` + `runFe` | Manual smoke |

---

## 5. Ghi chú môi trường

```
OS:
CPU:
RAM:
DB: H2 (test) / Postgres (dev)
spring.profiles.active:
ukSpringModules:
```

---

## 6. Lịch sử đo

| Date | Phase | Startup (s) | p95 API mẫu (ms) | Ghi chú |
|------|-------|------------:|-----------------:|---------|
| 2026-06-30 | P1 baseline | _TBD_ | _TBD_ | Harness + inventory only |
