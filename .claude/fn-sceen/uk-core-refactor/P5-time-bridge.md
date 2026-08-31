# uk.core refactor — Phase 5 time bridge

**Date:** 2026-06-30  
**Status:** Done  
**Depends on:** P4 (web stack)

---

## Mục tiêu

`GeneralDateTime` / `GeneralDate` **giữ type domain** và **wire format cũ** — nội bộ bridge rõ ràng sang `java.time`, không phá FE/DB.

---

## SSOT bridge

| Class | Vai trò |
|-------|---------|
| `GeneralDateTimeWire` | JSON `yyyy-MM-dd'T'HH:mm:ssZ` + JDBC `Timestamp` |
| `GeneralDateWire` | JSON `yyyy/MM/dd` + parse ISO instant (legacy) |

### Wire contract (không đổi)

| Type | Serialize | Deserialize |
|------|-----------|---------------|
| `GeneralDateTime` | `2024-06-30T14:30:00Z` | ISO zoned → local |
| `GeneralDate` | `2024/06/30` | ISO instant → local date |
| JPA | `Timestamp` ↔ `localDateTime()` | qua `GeneralDateTimeWire` |

---

## API domain (P5)

```java
GeneralDateTime.fromLocalDateTime(LocalDateTime)
GeneralDateTime.fromWireJson(String)
datetime.toLocalDateTime()
datetime.toWireJson()

GeneralDate.fromLocalDate(LocalDate)
GeneralDate.fromWireJsonInstant(String)
date.toLocalDate()
date.toWireJson()
```

Code mới nên dùng `java.time` qua bridge; **không** thay type domain trên API công khai ctx.

---

## Files cập nhật

- Jackson: `GeneralDateTimeSerializer/Deserializer`, `GeneralDateSerializer/Deserializer`
- JPA: `GeneralDateTimeToDBConverter`
- Domain: `GeneralDateTime`, `GeneralDate` — delegate methods

`DateTimeTranscoder` (i18n locale) — **ngoài scope** P5; vẫn pattern riêng cho UI.

---

## Tests

```powershell
./gradlew :uk.core:test --tests "nts.arc.time.*Wire*" --tests "nts.arc.layer.ws.json.GeneralDateTimeJacksonTest"
```

- `GeneralDateTimeWireTest` — JSON + Timestamp
- `GeneralDateWireTest` — date JSON
- `GeneralDateTimeJacksonTest` — end-to-end Jackson

---

## Phase tiếp theo

**P6 — Data layer:** ✅ MethodHandles + `JpaEntityMetadata` + `EntitySelect` — xem `P6-data-layer.md`

**P7 — Validation:** primitive value registry, `CompositeObjectValidationService`.
