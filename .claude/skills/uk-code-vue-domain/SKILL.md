---
name: uk-code-vue-domain
description: >-
  Code scaffolding cho domain layer (entity, VO, enum, aggregate, ALGO-XXX, service
  method). Đọc SPEC.md §9 API/DTO + entity/design.md + usecase/UC-*.md từ uk-business,
  output là TypeScript/Vue code ở domain/. KHÔNG đụng UI. Phải chạy SAU khi uk-design
  SPEC đã PASS uk-review. Dùng cho /fn-code-domain, khi bắt đầu implement màn mới
  sau khi SPEC đã approved. (Renamed from uk-code-vue-domain in Batch 4 of the
  Phase I skill-restructuring plan.)

version: 1.1
domain: SHARED
status: ACTIVE
inputs: [SPEC.md §9 API/DTO, entity/design.md, usecase/UC-*.md from uk-business, approved SPEC, PASS audit report]
outputs: [TypeScript/Vue code in domain/ (entity, VO, enum, aggregate, ALGO-XXX, service method)]
depends_on: [uk-business, uk-domain, uk-design, uk-review]
---

> ⚠️ **IMPLEMENTATION ONLY**
>
> This skill does NOT decide:
> - Entity / Value Object / Aggregate / Bounded Context
> - Domain Service / Domain Event / Domain boundaries
>
> Those decisions MUST already exist in domain design artifacts produced by `uk-business` / `investment-architecture`.
>
> This skill consumes:
> - `entity/design.md`
> - `domain/design.md`
> - `usecase/UC-*.md`
> - `SPEC.md §9`
>
> Do NOT use this skill for domain design.

---

# uk-code-vue-domain — Domain Layer Implementer

## 1. PURPOSE

`uk-code-vue-domain` scaffolding **domain layer** (không phải UI layer) từ artifact đã
chốt bởi `uk-business` + `uk-design`.

Mục tiêu: **mỗi business rule từ `uk-business` đều có implementation testable,
không chỉ là text trong document.**

```
SPEC.md §9 (API/DTO)
  + entity/design.md (entity, VO, enum)
  + usecase/UC-XXX.md (flow, business rule)
  + ALGO-XXX.md (algorithm pseudocode)
  ─────────────────────────────────────────
  ↓
TypeScript domain layer
  - entity/Entity.ts
  - vo/ValueObject.ts
  - enum/EnumType.ts
  - aggregate/Aggregate.ts
  - event/DomainEvent.ts
  - service/Service.ts
  - service/ALGO-XXX.md (filled)
```

### Nguyên tắc cốt lõi

> **Domain code phải test được mà không cần UI.**

Mọi service method phải:
- Có input/output type rõ ràng
- Có unit test cover main + alternative + exception flow
- KHÔNG phụ thuộc vào Vue/Component/DOM
- KHÔNG gọi API trực tiếp (qua repository pattern)

---

## 2. SCOPE

| Thuộc skill này | Phối hợp |
|---|---|
| Entity/VO/Enum TS types | `uk-business` (design) → `uk-code-vue-domain` (code) |
| Aggregate root + boundary | `uk-business` |
| Service method implementation | `uk-business` (algorithm) → `uk-code-vue-domain` (code) |
| Domain event types | `uk-business` |
| ALGO-XXX.md (algorithm file) | `uk-business` (rule) → `uk-code-vue-domain` (pseudo-code) |
| Repository interface | `uk-code-vue-domain` (define) → backend (impl) |
| DTO types (request/result) | `uk-business` → `uk-code-vue-domain` |
| Unit test | `uk-code-vue-domain` |
| **Vue component · HTML mock · i18n** | `uk-code-vue-screen` / `uk-code-i18n` |
| Visual · A11y | `uk-review` |
| Backend API · DB schema | backend (không thuộc uk.fn) |

`uk-code-vue-domain` KHÔNG:
- Viết Vue component (.vue)
- Viết HTML mock
- Sửa i18n bundle
- Đụng backend code (chỉ define interface)

---

## 3. PRECEDENCE

```
USER MESSAGE
  ↓
.claude/LAW.md
  ↓
investment-architecture    ← domain truth
  ↓
uk-business/SKILL.md       ← entity, rule, UC, DTO (authoritative)
uk-design/SKILL.md         ← screen mapping (for trace)
  ↓
uk-code-vue-domain/SKILL.md    ← this file
  ↓
uk-code-vue-screen/SKILL.md      ← Vue/TS code (chỉ gọi từ service)
uk-code-i18n/SKILL.md      ← i18n bundle
  ↓
archive
```

### Authority matrix

| Ai quyết | Scope |
|---|---|
| `uk-business` | Entity, VO, Enum, Business rule, UC flow, DTO contract |
| `uk-code-vue-domain` | TypeScript types, service impl, ALGO, repository interface, unit test |
| `uk-code-vue-screen` | Vue component, store, controller, screen init |
| `uk-code-i18n` | i18n bundle (vi/en), key ordering |
| `uk-review` | Audit tất cả |

`uk-code-vue-domain` KHÔNG tự ý:
- Thêm field không có trong DTO
- Đổi business rule (phải quay lại uk-business)
- Đổi UC flow (phải quay lại uk-business)
- Tạo UC mới (phải quay lại uk-business)

---

## 4. DESIGN PRINCIPLE

### 4.1 Type trước logic

```typescript
// 1. Định nghĩa type
interface RegisterDescriptionCodeRequest { ... }
interface RegisterDescriptionCodeResult { ... }

// 2. Định nghĩa service interface
interface DescriptionCodeService {
  register(req: RegisterDescriptionCodeRequest): Promise<RegisterDescriptionCodeResult>;
}

// 3. Implement
class DescriptionCodeServiceImpl implements DescriptionCodeService { ... }

// 4. Test
describe('register', () => { ... });
```

### 4.2 Business rule = function

Mỗi business rule = 1 function/guard, có thể test riêng.

```typescript
// BR-ACC-001: Phải giữ ít nhất 1 mã OPERATING đang hoạt động
function assertOperatingInvariant(codes: DescriptionCode[]): void {
  const activeOperating = codes.filter(c => c.category === 'OPERATING' && c.isActive);
  if (activeOperating.length === 0) {
    throw new DomainError('BR-ACC-001', 'Phải giữ ít nhất 1 mã Hoạt động đang dùng');
  }
}
```

### 4.3 Domain event = immutable payload

```typescript
interface DescriptionCodeRegisteredEvent {
  type: 'DescriptionCodeRegistered';
  occurredAt: ISODateTime;
  actor: UserId;
  correlationId: string;
  payload: {
    code: string;
    label: string;
    category: CategoryType;
  };
}
```

### 4.4 Repository pattern

Service KHÔNG gọi API trực tiếp. Service gọi repository:

```typescript
interface DescriptionCodeRepository {
  findById(code: string): Promise<DescriptionCode | null>;
  list(query: DescriptionCodeListQuery): Promise<DescriptionCodeListResult>;
  save(entity: DescriptionCode): Promise<void>;
  delete(code: string): Promise<void>;
}

class DescriptionCodeServiceImpl {
  constructor(private repo: DescriptionCodeRepository) {}

  async register(req: RegisterDescriptionCodeRequest): Promise<RegisterDescriptionCodeResult> {
    // 1. Validate input (V-ACC-*)
    validateRegisterRequest(req);

    // 2. Check business rule (BR-ACC-*)
    await this.assertCodeNotExists(req.code);
    await this.assertCanRegister(req);

    // 3. Create entity
    const entity = DescriptionCode.create(req);

    // 4. Persist
    await this.repo.save(entity);

    // 5. Emit event
    await this.eventBus.emit(DescriptionCodeRegisteredEvent.from(entity, req.actor));

    // 6. Return result
    return { code: entity.code, ... };
  }
}
```

---

## 5. PIPELINE — 6 STEP

> **KHÔNG ĐƯỢC NHẢY BƯỚC. MỖI BƯỚC PHẢI XONG TRƯỚC KHI SANG BƯỚC SAU.**

### Step 1: READ INPUT (bắt buộc)

Đọc đầy đủ 4 artifact trước khi viết code:

- [ ] `entity/design.md` — entity, VO, enum, relationship
- [ ] `domain/design.md §3` — business rules
- [ ] `domain/usecase/UC-XXX.md` — use case flow
- [ ] `SPEC.md §9` — API/DTO
- [ ] `i18n/vi.json` + `en.json` — i18n key cho error message

**Nếu thiếu bất kỳ artifact nào → STOP, quay lại `uk-business` hoặc `uk-design`.**

### Step 2: TYPE SCAFFOLDING

Tạo TypeScript types cho:

#### 2a. Entity

```typescript
// domain/entity/DescriptionCode.ts
export interface DescriptionCode {
  readonly code: string;            // PK, format NNNN
  readonly label: string;           // max 120
  readonly category: CategoryType;  // enum
  readonly isActive: boolean;
  readonly usageCount: number;      // computed
  readonly createdAt: ISODateTime;
  readonly updatedAt: ISODateTime;
  readonly description?: string;    // optional
  readonly notes?: string;          // optional
}
```

#### 2b. Value Object

```typescript
// domain/vo/Money.ts
export class Money {
  private constructor(
    public readonly amount: number,
    public readonly currency: string
  ) {
    if (amount < 0) throw new DomainError('V-MONEY-001', 'Số tiền không được âm');
    if (!/^[A-Z]{3}$/.test(currency)) throw new DomainError('V-MONEY-002', 'Mã tiền tệ không hợp lệ');
  }

  static of(amount: number, currency: string): Money {
    return new Money(amount, currency);
  }

  add(other: Money): Money {
    if (other.currency !== this.currency) throw new DomainError('V-MONEY-003', 'Khác tiền tệ');
    return new Money(this.amount + other.amount, this.currency);
  }

  equals(other: Money): boolean {
    return this.amount === other.amount && this.currency === other.currency;
  }
}
```

#### 2c. Enum

```typescript
// domain/enum/CategoryType.ts
export const CategoryType = {
  OPERATING: 'OPERATING',
  INVESTING: 'INVESTING',
  FINANCING: 'FINANCING',
} as const;
export type CategoryType = typeof CategoryType[keyof typeof CategoryType];
```

#### 2d. DTO (Request + Result)

```typescript
// domain/dto/DescriptionCodeDTO.ts
export interface RegisterDescriptionCodeRequest {
  code: string;        // V-ACC-001: 4 chữ số
  label: string;       // V-ACC-002: max 120
  category: CategoryType;
  description?: string;
  notes?: string;
}

export interface RegisterDescriptionCodeResult {
  data: DescriptionCode;
  metadata: {
    asOf: ISODateTime;
    warnings: string[];
  };
}
```

#### 2e. View Model (cho screen)

```typescript
// domain/dto/DescriptionCodeVM.ts
export interface DescriptionCodeListVM {
  title: string;
  items: Array<{
    code: string;
    label: string;
    statusBadge: 'active' | 'inactive';
  }>;
  totalCount: number;
}
```

**Checklist Step 2:**
- [ ] Mỗi entity có type rõ
- [ ] VO immutable, có validation trong constructor
- [ ] Enum có JSDoc giải thích
- [ ] DTO có validation rule reference
- [ ] Result DTO có metadata
- [ ] View Model có 1-1 với screen item

### Step 3: ALGORITHM (ALGO-XXX.md)

Mỗi service method = 1 ALGO file.

**Template `domain/service/ALGO-XXX.md`:**

```markdown
# ALGO-XXX: <ServiceName>.<MethodName>

**Service**: <Name>
**Method**: <Name>
**Use case**: UC-XXX

## Input
```ts
interface Input {
  field1: Type;  // V-XXX-NNN
}
```

## Output
```ts
interface Output {
  field1: Type;
  metadata: { asOf: ISODateTime; warnings: string[] };
}
```

## Algorithm (pseudocode)

```
1. VALIDATE input (V-XXX-*)
   - if invalid: throw ValidationError
2. LOAD related entity from repository
3. CHECK business rule (BR-XXX-*, INV-XXX-*)
   - if violated: throw DomainError
4. CREATE/UPDATE entity
5. SAVE via repository
6. EMIT domain event (if applicable)
7. RETURN result with metadata
```

## Edge cases

| Case | Behavior |
|---|---|
| Entity not found | throw NotFoundError |
| Duplicate code | throw DuplicateError |
| Concurrent update | optimistic lock retry |
| Network error | bubble up, do not rollback |

## Invariants enforced

- INV-XXX-NNN: ...
- BR-XXX-NNN: ...

## Unit test

```typescript
describe('register', () => {
  it('happy path', async () => { ... });
  it('throws when code invalid format', async () => { ... });
  it('throws when code already exists', async () => { ... });
  it('emits DescriptionCodeRegistered event', async () => { ... });
  it('persists correct entity', async () => { ... });
});
```
```

**Checklist Step 3:**
- [ ] Mỗi ALGO có input/output
- [ ] Mỗi ALGO có pseudocode
- [ ] Mỗi ALGO có edge cases
- [ ] Mỗi ALGO có invariants enforced
- [ ] Mỗi ALGO có unit test outline

### Step 4: SERVICE IMPLEMENTATION

Triển khai service theo ALGO:

```typescript
// domain/service/DescriptionCodeService.ts
import { DescriptionCode } from '../entity/DescriptionCode';
import { DescriptionCodeRepository } from '../repository/DescriptionCodeRepository';
import { EventBus } from '../event/EventBus';
import { DomainError, ValidationError, NotFoundError } from '../error';
import { CategoryType } from '../enum/CategoryType';
import { RegisterDescriptionCodeRequest, RegisterDescriptionCodeResult } from '../dto/DescriptionCodeDTO';
import { DescriptionCodeRegisteredEvent } from '../event/DescriptionCodeRegisteredEvent';

export class DescriptionCodeService {
  constructor(
    private repo: DescriptionCodeRepository,
    private eventBus: EventBus,
    private clock: Clock  // for testability
  ) {}

  async register(req: RegisterDescriptionCodeRequest, actor: UserId): Promise<RegisterDescriptionCodeResult> {
    // 1. Validate
    this.validateRegisterRequest(req);

    // 2. Check uniqueness
    const existing = await this.repo.findById(req.code);
    if (existing) {
      throw new DomainError('BR-ACC-002', `Mã ${req.code} đã tồn tại`);
    }

    // 3. Create entity
    const now = this.clock.now();
    const entity: DescriptionCode = {
      code: req.code,
      label: req.label,
      category: req.category,
      isActive: true,
      usageCount: 0,
      createdAt: now,
      updatedAt: now,
      description: req.description,
      notes: req.notes,
    };

    // 4. Persist
    await this.repo.save(entity);

    // 5. Emit event
    await this.eventBus.emit({
      type: 'DescriptionCodeRegistered',
      occurredAt: now,
      actor,
      correlationId: this.clock.correlationId(),
      payload: {
        code: entity.code,
        label: entity.label,
        category: entity.category,
      },
    });

    // 6. Return
    return {
      data: entity,
      metadata: {
        asOf: now,
        warnings: [],
      },
    };
  }

  private validateRegisterRequest(req: RegisterDescriptionCodeRequest): void {
    const errors: Array<{ field: string; code: string; message: string }> = [];

    // V-ACC-001: 4 chữ số
    if (!/^\d{4}$/.test(req.code)) {
      errors.push({ field: 'code', code: 'V-ACC-001', message: 'Mã phải 4 chữ số' });
    }

    // V-ACC-002: max 120
    if (!req.label || req.label.length === 0) {
      errors.push({ field: 'label', code: 'V-ACC-002', message: 'Tên không được trống' });
    } else if (req.label.length > 120) {
      errors.push({ field: 'label', code: 'V-ACC-002', message: 'Tên tối đa 120 ký tự' });
    }

    // V-ACC-003: category required
    if (!Object.values(CategoryType).includes(req.category)) {
      errors.push({ field: 'category', code: 'V-ACC-003', message: 'Danh mục không hợp lệ' });
    }

    if (errors.length > 0) {
      throw new ValidationError(errors);
    }
  }
}
```

**Checklist Step 4:**
- [ ] Mỗi public method có JSDoc với @param @return @throws
- [ ] Mỗi business rule có 1 function/guard
- [ ] Validation trả về error object, không throw string
- [ ] Service inject repository (không new)
- [ ] Service inject clock (cho test)
- [ ] Event emit sau khi save
- [ ] Không gọi API trực tiếp

### Step 5: REPOSITORY INTERFACE

```typescript
// domain/repository/DescriptionCodeRepository.ts
import { DescriptionCode } from '../entity/DescriptionCode';
import { DescriptionCodeListQuery, DescriptionCodeListResult } from '../dto/DescriptionCodeDTO';

export interface DescriptionCodeRepository {
  findById(code: string): Promise<DescriptionCode | null>;
  list(query: DescriptionCodeListQuery): Promise<DescriptionCodeListResult>;
  save(entity: DescriptionCode): Promise<void>;
  delete(code: string): Promise<void>;
}
```

**Note:** Implementation của repository là backend (`fn-data`/PostgreSQL/etc). uk-code-vue-domain chỉ define interface.

### Step 6: UNIT TEST

Mỗi service method = 1 describe block, có ít nhất:
- 1 happy path
- 1 validation error
- 1 business rule violation
- 1 edge case (not found, concurrent, etc)
- 1 event emission check (nếu applicable)

```typescript
// domain/service/__test__/DescriptionCodeService.test.ts
import { DescriptionCodeService } from '../DescriptionCodeService';
import { InMemoryDescriptionCodeRepository } from '../__mocks__/InMemoryDescriptionCodeRepository';
import { FakeEventBus } from '../../event/__mocks__/FakeEventBus';
import { FixedClock } from '../../time/__mocks__/FixedClock';

describe('DescriptionCodeService.register', () => {
  let service: DescriptionCodeService;
  let repo: InMemoryDescriptionCodeRepository;
  let bus: FakeEventBus;
  let clock: FixedClock;

  beforeEach(() => {
    repo = new InMemoryDescriptionCodeRepository();
    bus = new FakeEventBus();
    clock = new FixedClock('2026-10-03T09:00:00Z');
    service = new DescriptionCodeService(repo, bus, clock);
  });

  it('registers a new code', async () => {
    const result = await service.register(
      { code: '0001', label: 'Chi phí cuối kỳ', category: 'OPERATING' },
      'user-1'
    );

    expect(result.data.code).toBe('0001');
    expect(result.data.isActive).toBe(true);
    expect(await repo.findById('0001')).not.toBeNull();
  });

  it('throws when code format invalid', async () => {
    await expect(
      service.register({ code: 'abc', label: 'x', category: 'OPERATING' }, 'user-1')
    ).rejects.toThrow(/V-ACC-001/);
  });

  it('throws when code already exists', async () => {
    await service.register({ code: '0001', label: 'A', category: 'OPERATING' }, 'user-1');

    await expect(
      service.register({ code: '0001', label: 'B', category: 'OPERATING' }, 'user-1')
    ).rejects.toThrow(/BR-ACC-002/);
  });

  it('emits DescriptionCodeRegistered event', async () => {
    await service.register({ code: '0001', label: 'A', category: 'OPERATING' }, 'user-1');

    expect(bus.events).toHaveLength(1);
    expect(bus.events[0].type).toBe('DescriptionCodeRegistered');
  });
});
```

**Coverage requirement:** ≥80% statement, ≥70% branch.

**GATE Pipeline:**

```
DONE khi:
  - Step 1 read đủ 4 artifact
  - Step 2 type scaffold xong (entity, VO, enum, DTO, VM)
  - Step 3 ALGO-XXX.md xong cho mỗi service method
  - Step 4 service impl xong, có JSDoc + guards
  - Step 5 repository interface định nghĩa
  - Step 6 unit test pass + coverage ≥80%

Co bất kỳ step nào fail -> KHÔNG declare domain layer DONE.
```

---

## 6. DELIVERABLE — FOLDER STRUCTURE

```
view/{CTX}/.../{screen-name}/
├── domain/
│   ├── entity/
│   │   └── DescriptionCode.ts
│   ├── vo/
│   │   └── Money.ts
│   ├── enum/
│   │   └── CategoryType.ts
│   ├── aggregate/
│   │   └── DescriptionCodeAggregate.ts
│   ├── event/
│   │   ├── DescriptionCodeRegisteredEvent.ts
│   │   ├── DescriptionCodeUpdatedEvent.ts
│   │   └── DescriptionCodeDeactivatedEvent.ts
│   ├── dto/
│   │   ├── DescriptionCodeDTO.ts       (Request/Result)
│   │   └── DescriptionCodeVM.ts         (View Model)
│   ├── error/
│   │   ├── DomainError.ts
│   │   ├── ValidationError.ts
│   │   └── NotFoundError.ts
│   ├── repository/
│   │   ├── DescriptionCodeRepository.ts (interface)
│   │   └── (impl) → backend
│   ├── service/
│   │   ├── DescriptionCodeService.ts
│   │   ├── ALGO-101.md   ← Service method 1
│   │   ├── ALGO-102.md
│   │   └── __test__/
│   │       ├── DescriptionCodeService.test.ts
│   │       └── __mocks__/
│   │           ├── InMemoryDescriptionCodeRepository.ts
│   │           ├── FakeEventBus.ts
│   │           └── FixedClock.ts
│   └── time/
│       └── Clock.ts
```

**File ownership:**

| File | Owner | Note |
|---|---|---|
| `entity/*.ts` | uk-code-vue-domain | implement entity từ design.md |
| `vo/*.ts` | uk-code-vue-domain | implement VO, immutable |
| `enum/*.ts` | uk-code-vue-domain | từ uk-business enum design |
| `event/*.ts` | uk-code-vue-domain | immutable payload |
| `dto/*.ts` | uk-code-vue-domain | từ SPEC.md §9 |
| `error/*.ts` | uk-code-vue-domain | standard error types |
| `repository/*.ts` | uk-code-vue-domain (interface) → backend (impl) | |
| `service/Service.ts` | uk-code-vue-domain | |
| `service/ALGO-*.md` | uk-code-vue-domain | algorithm pseudocode |
| `service/__test__/*.ts` | uk-code-vue-domain | unit test |

---

## 7. CANONICAL RULES (§CD)

### §CD1 — Authority & Governance

| ID | Rule | Lvl |
|---|---|---|
| AUTH-CD-01 | Domain code phải chạy được mà không cần UI | M |
| AUTH-CD-02 | Mỗi rule ID ở uk-business = 1 check trong code (hoặc test) | M |
| AUTH-CD-03 | Mỗi DTO field ở SPEC.md = 1 field trong TypeScript type | M |
| AUTH-CD-04 | KHÔNG tự ý thêm field/method không có trong SPEC | M |

### §CD2 — Type Safety

| ID | Rule | Lvl |
|---|---|---|
| TS-001 | Bật `strict: true` trong tsconfig | M |
| TS-002 | Không `any` (dùng `unknown` + type guard) | M |
| TS-003 | Bật `noUncheckedIndexedAccess: true` | M |
| TS-004 | Enum dùng `as const` pattern, không dùng TS `enum` | M |
| TS-005 | Optional field dùng `?:` | M |
| TS-006 | Readonly cho entity fields | M |
| TS-007 | Discriminated union cho Result type (success/error) | R |

### §CD3 — Business Rule Implementation

| ID | Rule | Lvl |
|---|---|---|
| BR-IMPL-01 | Mỗi BR = 1 function/guard trong service | M |
| BR-IMPL-02 | Mỗi guard throw `DomainError(ruleId, message)` | M |
| BR-IMPL-03 | Mỗi guard có unit test riêng | M |
| BR-IMPL-04 | Guard chạy TRƯỚC save, không phải sau | M |
| BR-IMPL-05 | Domain event emit SAU khi save thành công | M |

### §CD4 — Validation

| ID | Rule | Lvl |
|---|---|---|
| VAL-001 | Validate ở service boundary, không ở entity constructor | M |
| VAL-002 | Validation error = array of { field, code, message } | M |
| VAL-003 | Error message = i18n key, resolve ở UI layer | M |
| VAL-004 | Validation rule ID match với uk-business V-{CTX}-NNN | M |
| VAL-005 | VO có validation riêng trong constructor | M |

### §CD5 — Service Design

| ID | Rule | Lvl |
|---|---|---|
| SVC-001 | Service inject repository (constructor) | M |
| SVC-002 | Service inject clock (cho test) | M |
| SVC-003 | Service inject event bus (cho emit) | M |
| SVC-004 | Mỗi method có JSDoc với @param @returns @throws | M |
| SVC-005 | Method public throw 3 loại: ValidationError, DomainError, NotFoundError | M |
| SVC-006 | Method không gọi API trực tiếp (qua repo) | M |
| SVC-007 | Method side effects (save, emit) sau khi check invariant | M |

### §CD6 — Event Design

| ID | Rule | Lvl |
|---|---|---|
| EVT-CD-01 | Event name = past tense | M |
| EVT-CD-02 | Event có metadata: occurredAt, actor, correlationId | M |
| EVT-CD-03 | Event payload immutable (readonly) | M |
| EVT-CD-04 | Event có version (cho schema evolution) | M |
| EVT-CD-05 | Emit event SAU khi save thành công (transactional outbox) | R |

### §CD7 — Repository Pattern

| ID | Rule | Lvl |
|---|---|---|
| REPO-001 | Repository là interface, không phải class | M |
| REPO-002 | Repository method return DTO/entity, không raw row | M |
| REPO-003 | Query DTO = request DTO (1-1) | M |
| REPO-004 | List query có pagination + filter + sort | M |
| REPO-005 | Save = upsert (idempotent) | M |
| REPO-006 | Delete = soft delete (set isActive=false) trừ khi khác | M |

### §CD8 — Unit Test

| ID | Rule | Lvl |
|---|---|---|
| TEST-001 | Mỗi service method có describe riêng | M |
| TEST-002 | Mỗi describe có ≥4 test (happy, validation, BR, edge) | M |
| TEST-003 | Test độc lập (không phụ thuộc test khác) | M |
| TEST-004 | Dùng mock cho repository, event bus, clock | M |
| TEST-005 | Assertion cụ thể (không `toBeDefined()` mà `toBe(value)`) | M |
| TEST-006 | Coverage ≥80% statement, ≥70% branch | M |
| TEST-007 | Test cho mỗi BR có test riêng (`describe('BR-ACC-002', ...)`) | M |

### §CD9 — Error Handling

| ID | Rule | Lvl |
|---|---|---|
| ERR-001 | Domain error có code = rule ID | M |
| ERR-002 | Error có i18n key cho message | M |
| ERR-003 | Network error bubble up, không swallow | M |
| ERR-004 | Service log error với correlationId | R |
| ERR-005 | Error không chứa PII (PII scrub) | M |

### §CD10 — Pipeline Discipline

| ID | Rule | Lvl |
|---|---|---|
| PIPE-CD-01 | KHÔNG nhảy step | M |
| PIPE-CD-02 | KHÔNG viết UI (đó là uk-code-vue-screen) | M |
| PIPE-CD-03 | KHÔNG sửa rule (quay lại uk-business) | M |
| PIPE-CD-04 | KHÔNG sửa DTO (quay lại uk-business/uk-design) | M |
| PIPE-CD-05 | KHÔNG skip test | M |

### §CD11 — Conflict Register

| ID | Conflict | Resolution |
|---|---|---|
| C-CD-01 | DTO field ở SPEC vs entity field | **DTO thắng** cho boundary. Entity có thể có field internal hơn. |
| C-CD-02 | Validation rule ở uk-business vs uk-code-vue-domain | **uk-business thắng** về rule ID + message. uk-code-vue-domain implement. |
| C-CD-03 | Mock data ở unit test vs real data | **Mock OK** cho unit test. Integration test phải real. |
| C-CD-04 | Repository impl ở backend vs interface ở uk-code-vue-domain | **Interface ở uk-code-vue-domain, impl ở backend**. Mock impl cho test. |

---

## 8. HANDOFF CONTRACT

### uk-code-vue-domain → uk-code-vue-screen

**Artifact đầu ra:**

- `domain/entity/*.ts`
- `domain/vo/*.ts`
- `domain/enum/*.ts`
- `domain/event/*.ts`
- `domain/dto/*.ts`
- `domain/error/*.ts`
- `domain/repository/*.ts` (interface)
- `domain/service/Service.ts`
- `domain/service/ALGO-*.md`
- `domain/service/__test__/*.test.ts`
- `domain/service/__mocks__/*`

**uk-code-vue-screen sẽ:**
- Tạo Vue component gọi `service.method()` từ store
- Wire up button → action → service
- Handle loading/error state
- Bind DTO → view model
- Test component (Cypress/Vitest)

### uk-code-vue-domain → uk-review

**Audit cung cấp:**
- Source code (entity, service, repository, test)
- ALGO files
- Test coverage report
- Type check output

**uk-review sẽ chạy:**
- §CD-2 Type Safety
- §CD-3 Business Rule
- §CD-7 Repository Pattern
- §CD-8 Unit Test
- Test pass + coverage

---

## 9. STOP CONDITION

Sau khi tất cả đạt:

```
Step 1 read đủ 4 artifact
  AND Step 2 type scaffold xong
  AND Step 3 ALGO files xong
  AND Step 4 service impl xong
  AND Step 5 repository interface định nghĩa
  AND Step 6 unit test pass + coverage ≥80%
  AND Type check pass (tsc --noEmit)
  AND Lint pass (eslint)
  AND §CD-2/3/7/8 đạt baseline
```

→ **STOP & chuyển uk-code-vue-screen**

---

## 10. WORKFLOW COMMANDS

### `/fn-code-domain {SCREEN_ID}`

```
PIPELINE:
1. Read input (4 artifact)
2. Type scaffold
3. ALGO files
4. Service impl
5. Repository interface
6. Unit test
STOP và chờ user review
```

### `/fn-code-domain-fix`

Chỉ sửa những gì user yêu cầu. Không refactor lan.

### `/fn-code-domain-audit`

Chạy §CD checklist. Mặc định read-only.

---

## 11. LESSONS LEARNED

### Bug APA-002 (2026-09-02) — Lessons for uk-code-vue-domain

| # | Bug | Cách uk-code-vue-domain phải bắt |
|---|---|---|
| **L-01** | Domain toàn placeholder | **PIPE-CD-01**: không viết code khi domain chưa DONE |
| **L-08** | Domain toàn `_(Khai báo sau)_` | **AUTH-CD-04**: không thêm field không có trong SPEC |
| **L-09** | i18n value sai | **VAL-003**: error message = i18n key, không hardcode |
| **L-11** | Type `any` lan tràn | **TS-002**: không any |
| **L-12** | Validation throw string | **ERR-001**: throw code có ID + message |
| **L-13** | Rule không test | **TEST-007**: mỗi BR có describe riêng |

### Principle to avoid repeat

1. **Type trước logic** — interface + JSDoc + test outline trước khi implement.
2. **BR = function** — mỗi rule là 1 guard có thể test riêng.
3. **Event sau save** — không emit trước khi persist thành công.
4. **Inject mọi thứ** — repo, clock, event bus qua constructor (cho test).
5. **Test ≥80%** — không skip test, không "toBeDefined" mà "toBe(value)".

---

**Type safety → Rule safety → Test safety → Handoff to uk-code-vue-screen.**
