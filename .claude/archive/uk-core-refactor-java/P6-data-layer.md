# uk.core refactor — Phase 6 data layer

**Date:** 2026-06-30  
**Status:** Done  
**Depends on:** P5 (time bridge)

---

## Mục tiêu

Giảm reflection thô trong persistence; cache metadata entity; typed criteria query cho truy vấn đơn giản.

---

## Deliverables

### 1. MethodHandles — `ArcFieldHandles`

| Trước | Sau |
|-------|-----|
| `Field.get` / `Field.set` mỗi lần | `MethodHandle` cache per `Field` |
| `FieldAccess` gọi trực tiếp | Delegate `ArcFieldHandles`; fallback `trySetAccessible` |

Mọi caller qua `ReflectionUtil` / `FieldReflection` tự hưởng (CommandProxy, CharTypeUtil, validation, …).

### 2. JPA metadata cache — `JpaEntityMetadata`

- Cache per entity class: PK field, embeddedId flag, non-PK `@Column` fields
- `readPrimaryKey()` / `readColumn()` qua MethodHandles
- `CommandProxy.updateWithCharPrimaryKey` dùng metadata thay reflection lặp

### 3. Typed query — `EntitySelect` + `QueryProxy.select()`

```java
queryProxy().select(LanguageMaster.class)
    .whereEqual("languageId", "vi")
    .list();
```

JPQL string (`query()`) **giữ nguyên** — dùng cho truy vấn phức tạp.

### 4. Tenant audit

Giữ `TenantJpaEntity.applyInsertMeta()` / `dirtying()` + `TenantJpaHelper.makeDirty()` — **không** chuyển `@CreatedDate` (tránh đổi schema/behavior Hibernate).

---

## Files

| File | Vai trò |
|------|---------|
| `nts.arc.reflection.ArcFieldHandles` | MethodHandle cache |
| `nts.arc.reflection.FieldAccess` | Delegate + fallback |
| `nts.arc.layer.infra.data.helper.JpaEntityMetadata` | Entity metadata SSOT |
| `nts.arc.layer.infra.data.query.EntitySelect` | Criteria builder |
| `nts.arc.layer.infra.data.command.CommandProxy` | Dùng metadata |

---

## Tests

```powershell
./gradlew :uk.core:test --tests "nts.arc.reflection.ArcFieldHandlesTest" --tests "nts.arc.layer.infra.data.helper.JpaEntityMetadataTest" --tests "nts.arc.layer.infra.data.command.CommandProxySmokeTest"
```

- `ArcFieldHandlesTest` — read/write private fields
- `JpaEntityMetadataTest` — PK/columns cache
- `CommandProxySmokeTest` — insert/update, criteria update, tenant audit, `EntitySelect`

---

## Ngoài scope P6

- Spring Data JPA migration
- `@CreatedDate` / `@LastModifiedDate` trên `TenantJpaEntity`
- `DateTimeTranscoder` (P5 note)
- `ApplicationTemporaryFileFactory` → `WebAppContext` (P8)

---

## Phase tiếp theo

**P7 — Validation:** ✅ hierarchy walk + registry constraint cache — xem `P7-validation.md`

**P8 — Concurrency:** `AppContext` / `WebAppContext` ThreadLocal → ScopedValue.
