# uk.core refactor — Phase 7 validation

**Date:** 2026-06-30  
**Status:** Done  
**Depends on:** P6 (MethodHandles field access)

---

## Mục tiêu

Modernize validation stack — composite object walk đúng hierarchy, registry constraint cache, annotation read qua MethodHandles.

---

## Deliverables

### 1. `CompositeObjectValidationService` — walk hierarchy

| Trước | Sau |
|-------|-----|
| Chỉ `getDeclaredFields()` class hiện tại | `ValidationFieldCache` — mọi field instance trên hierarchy |
| Bỏ sót field ở superclass | Validate `Year` / `PrimitiveValue` kế thừa từ parent |

Hỗ trợ: `Validatable`, `PrimitiveValue`, `Optional`, `List`/`Set`/`Map` of Validatable.

### 2. `PrimitiveValueClassRegistry` — constraint cache

```java
PrimitiveValueClassRegistry.register(Year.class);
PrimitiveValueClassRegistry.constraintFor("nts.arc.time.calendar.Year");
PrimitiveValueClassRegistry.registeredFqcn();
```

`PrimitiveValueClasspathScanner` vẫn bootstrap lúc startup — register kèm pre-warm constraint DTO.

### 3. `ArcAnnotationAttributes` — MethodHandle cache

`PrimitiveValueValidationService` đọc constraint annotation attributes qua MethodHandles thay `ReflectionUtil.invoke` lặp.

---

## Files

| File | Vai trò |
|------|---------|
| `ValidationFieldCache` | Cache fields validate per class |
| `ArcAnnotationAttributes` | Annotation attribute readers |
| `CompositeObjectValidationService` | Hierarchy walk |
| `PrimitiveValueClassRegistry` | FQCN + constraint SSOT |
| `PrimitiveValueValidationService` | Dùng `ArcAnnotationAttributes` |

---

## Tests

```powershell
./gradlew :uk.core:test --tests "nts.arc.validate.*"
```

- `CompositeObjectValidationServiceTest` — inherited fields, Optional, List
- `PrimitiveValueValidationServiceTest` — Year range
- `PrimitiveValueClassRegistryBootTest` — scanner + constraint DTO
- `ArcAnnotationAttributesTest` — MethodHandle read

---

## Ngoài scope P7

- Jakarta Bean Validation migration
- Recurse sâu arbitrary nested POJO (chỉ Validatable / collections)
- i18n message text trong `ConstraintTexts` (vẫn placeholder)

---

## Phase tiếp theo

**P8 — Concurrency:** ✅ `AppContext` / `WebAppContext` ScopedValue + async propagate — xem `P8-concurrency.md`

**P9 — Spring Boot 4 native config cleanup**
