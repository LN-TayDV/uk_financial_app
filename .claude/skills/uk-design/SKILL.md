---

name: uk-design
description: >-
  Domain-Driven Screen Design SoT cho toàn bộ màn hình: Domain→Entity→Use Case→DTO/View Model→Screen→Screen Item→State→Interaction, kết hợp UI/UX, screen architecture, layout, grid/density, component, visual system, responsive, implementation và UI QA. Dùng cho sửa màn, thiết kế màn mới, reconstruct screen/group, /fn-fix, /fn-set, /fn-main, /fn-ui, /fn-audit, /screen. Không tự phát minh business meaning khi domain chưa được xác định; phải lấy domain từ investment-architecture hoặc nguồn SoT tương ứng.

version: 4.0

# uk-design — Domain-Driven Screen Design SoT

---

## 1. PURPOSE

`uk-design` là Source of Truth cho việc **biến domain/use case thành một màn hình có thể sử dụng được**, không chỉ là visual mockup.

Mọi màn hình phải đi theo chuỗi:

```
DOMAIN → BOUNDED CONTEXT → ENTITY/VO/ENUM → RELATIONSHIP → RULE → USE CASE
  → REQUEST DTO → RESULT DTO → SCREEN → SCREEN ITEM → STATE → INTERACTION → UI/VISUAL
```

### Domain-first flow (MANDATORY — never invert)

```
BUSINESS
  ↓
DOMAIN                         ← SOURCE OF TRUTH
  ↓
DOMAIN MODEL (Entity / VO / Aggregate / Domain Service)
  ↓
BUSINESS BEHAVIOR (commands, invariants, domain events)
  ↓
USE CASE (application service orchestrates)
  ↓
APPLICATION
  ↓
DTO / VIEW MODEL / PROJECTION   ← read model, NOT domain
  ↓
SCREEN → SCREEN ITEM → STATE → INTERACTION
```

**KHÔNG bao giờ:**
```
SCREEN → TABLE → CRUD → ENTITY
```
Một màn hình CRUD không chứng minh Entity = CRUD resource. Phải xác định business operation trước.

### Nguyên tắc cốt lõi

> **Không có UI item mồ côi khỏi domain.**

Một UI element chỉ được tồn tại khi xác định được: Domain Meaning + DTO Field + Use Case + State + Interaction.

### DOMAIN là SOURCE OF TRUTH — SCREEN là CONSUMER

- DOMAIN MODEL là nguồn dữ liệu mạnh nhất (strongly consistent).
- SCREEN, read model, projection làderived view — **không bao giờ là nguồn`.
- KPI, chart, table: tất cả đều là projection/read model, không phải domain entity.
- Không được tự tạo Entity chỉ vì UI cần một field. Business Meaning → Model → Use Case → Query/Projection → View Model → Screen.

---

## 2.0 Design Deliverable — MOCK TRƯỚC

Design chưa xong thì **không đụng đến production code** (Vue, TypeScript, API wiring).

```
MOCK DELIVERABLE ORDER:
  1. SPEC.md        ← domain / DTO / screen item / state / interaction / visual spec
  2. {ctx-nnn}.html ← wireframe mock (verified by eye + §36 checklist)
  3. Vue / TS / API  ← CHỈ khi user XÁC NHẬN mock đạt design target
```

| Ai | Quyền |
|---|---|
| **User** | Phê duyệt mock → approve để sang Vue |
| **uk-design** | Tạo HTML mock → §36 checklist → báo cáo → **chờ phản hồi** |

- `view/**/index.vue` chỉ sửa khi user yêu cầu hoặc design đã approve
- HTML mock = bằng chứng design đã được xác minh
- Mọi tương tác với màn hình qua uk-design đều đi qua HTML mock trước

### 2.1 CANONICAL SCREEN STANDARD — MẪU BẮT BUỘC

**HOM-001** là **canonical standard** cho mọi màn hình trong `uk.fn`. Không có ngoại lệ.

Tất cả các màn mới hoặc màn được reconstruct phải đạt **HOM-001 quality level** trước khi báo DONE:

| Chiều | HOM-001 quality | Bắt buộc |
|---|---|---|
| **CSS Tokens** | `--uk-app-*` design tokens (LAW authority) | ✅ Bắt buộc |
| **CSS Header comment** | Screen type · pattern · density · anchor · domain trace · rule compliance | ✅ Bắt buộc |
| **I18N Service** | `i18n.getText('XXX001_N')` + full key bundle matching `i18n/vi.json` + `en.json` | ✅ Bắt buộc |
| **Architecture** | 5 layers: I18N → DomainDataSource → DialogService → MockService → ComponentFactory → ScreenController | ✅ Bắt buộc |
| **State Machine** | `INITIAL → LOADING → LOADED → ERROR` + skeleton loaders cho mọi vùng | ✅ Bắt buộc |
| **ECharts** | Lazy-load + promise cache + SVG fallback | ✅ Bắt buộc nếu có chart |
| **Component Factory** | `createHeader()` · `createKPICard()` · `createAlertItem()` · etc. — không viết HTML thuần trong script | ✅ Bắt buộc |
| **A11Y** | ARIA roles · `sr-only` captions · keyboard handlers · status symbol + color (A11Y-001) | ✅ Bắt buộc |
| **Domain tracing** | `domain/design.md` với §6.1 Screen Item Traceability ≥30 items: Type · Domain · DTO · Use Case · State · Interaction | ✅ Bắt buộc |
| **Chart accessibility** | `role="img"` + `aria-label` + keyboard tabindex trên data points | ✅ Bắt buộc nếu có chart |
| **Loading state** | Skeleton loaders cho KPI · table · chart · alerts — không dùng spinner đơn lẻ | ✅ Bắt buộc |
| **Empty state** | Domain-meaningful message + hint navigation | ✅ Bắt buộc |
| **Error state** | Error message + retry button | ✅ Bắt buộc |

**Cách kiểm tra:** Mở `screens/HOM/001/a/hom-001.html` — nếu màn mới thiếu bất kỳ dòng nào trong bảng trên → **NOT READY**.

---

## 2. SCOPE

| Thuộc skill này | Nguồn / phối hợp |
|---|---|
| Domain-driven screen design | `investment-architecture` |
| Screen architecture · layout · grid · density | `uk-design` |
| Entity/VO/Enum → Screen mapping | `uk-design` + `investment-architecture` |
| Use Case → Screen mapping | `uk-design` |
| Request/Result DTO / View Model | `uk-design` + backend DDD |
| Table · Form · Filter · Button mapping | `uk-design` |
| Chart · KPI → analytical result mapping | `uk-design` |
| State machine · Interaction | `uk-design` |
| Visual · Responsive · A11y | `uk-design` |
| UI implementation | `uk-design` |
| Business meaning / domain authority | `investment-architecture` |
| Financial formula | `fn-formula` / domain source |
| Persistence / database | backend architecture |

`uk-design` không được tự phát minh domain khi domain chưa rõ. Một khi domain đã xác định, `uk-design` **phải đưa domain đó xuống tận Screen Item**.

---

## 3. PRECEDENCE

```
USER MESSAGE
    ↓
.claude/LAW.md                    ← living UI SoT, thắng mọi thứ
    ↓
investment-architecture            ← domain/entity/rule/calculation
    ↓
uk-design/RULES.md (this file)   ← §A: canonical rule table
    ↓
uk-design/section/*.md            ← §B: detail reference
    ↓
archive/docs/ddd/                 ← DDD reference knowledge (NOT runtime)
```

### DDD reference boundary

`archive/docs/ddd/` holds the **extracted DDD knowledge** (reference only).
`uk-design` absorbs **only the subset that Screen Design actually needs**:

| DDD concept | Kept in uk-design? | Why |
|---|---|---|
| Subdomain type (Core/Supporting/Generic) | YES | Determines screen complexity and data source |
| Bounded Context | YES (as logical boundary) | Screen must know which model applies |
| Aggregate boundary | YES | Screen must know which boundary applies; screen composition ≠ aggregate boundary |
| Value Object | YES | Immutable display-only fields |
| Domain Event | YES (past-tense naming) | Audit trail, timeline screens |
| Domain Service vs Application Service | YES | Screen maps to Application Service, not Domain Service |
| Command / Query / Projection | YES | Screen = read model; button = command |
| Outbox / Saga / Process Manager | NO | Infrastructure concern, not screen |
| Context Map (Conformist/ACL/OHS) | NO | Cross-team concern, not screen |
| EventStorming method | NO | Discovery tool, not screen design |
| Microservices | NO | Physical deployment, not screen |
| Data Mesh | NO | Analytics architecture, not screen |

### Authority

| `investment-architecture` quyết | `uk-design` quyết |
|---|---|
| Domain · Entity · VO · Enum | Screen · Screen Architecture |
| Business Rule · Invariant | Screen Item · Layout · Presentation |
| Calculation · Analytics | State · Interaction · UX |
| Business relationship | Visual · Responsive · Implementation |

---

## 4. DESIGN PRINCIPLE

### 4.1 Domain trước UI

Không bắt đầu bằng "Dashboard này nên có 5 card." Phải bắt đầu bằng:
`Portfolio → PortfolioSummaryDTO.marketValue → Screen KPI`

### 4.2 UI không phải decoration

Mỗi thành phần UI phải có vai trò: **DISPLAY · INPUT · FILTER · SELECTION · COMMAND · NAVIGATION · ANALYSIS · STATUS · FEEDBACK** và phải có domain meaning.

### 4.3 Không có "fake UI"

Không tạo: card trang trí · KPI không nguồn · table không domain object · button không use case · chart không analytical source · tab chỉ để chia layout · filter không gắn query DTO.

### 4.4 DDD rules absorbed into uk-design (from `archive/docs/ddd/`)

These rules prevent designing screens backwards from the UI. Full source: `archive/docs/ddd/reference/*.md`.

**4.4.1 Screen never creates domain**

```
BUSINESS → DOMAIN MODEL → USE CASE → DTO/VIEW MODEL → SCREEN
```
Screen is the CONSUMER. Never the SOURCE. Domain is SOURCE OF TRUTH.

**4.4.2 CRUD ≠ Domain**

A CRUD screen does not prove the entity is a domain entity. Always ask: *What business operation does this UI element represent?*

| Screen pattern | Domain equivalent |
|---|---|
| Create / Update / Delete button | Command (imperative) |
| Table / list | Read model / projection |
| Filter / search | Query |
| KPI card | Aggregated read model |
| Chart | Analytical projection |
| Status badge | Current state (derived from the latest domain event) |
| Modal / dialog | Use case execution |

**Command ≠ Event — tense is the discriminator.**

| | Command | Event |
|---|---|---|
| Tense | **Imperative** — an action to perform | **Past tense** — something that already happened |
| Examples | `Create order` · `Update holding` · `Delete account` · `Submit order` · `Publish campaign` | `OrderCreated` · `HoldingUpdated` · `AccountDeleted` · `OrderSubmitted` · `CampaignPublished` |
| May be rejected? | Yes — invalid, or contradicts a business rule | No — it already happened |
| Screen mapping | The button/control that issues it | The record it produces; read back via a read model |

A control that *issues* `Create order` is a Command. `OrderCreated` is the Event that results.
Naming a command in the past tense is an error, not a style choice.

Source: `archive/docs/ddd/reference/06-events-commands-queries.md` (Ch15 printed p190 — commands
"are formulated in the imperative"; Ch6 printed p91 — events are past tense).

**4.4.3 Screen does not define aggregate boundaries**

**A screen is not an aggregate, and screen composition ≠ aggregate boundary.**

A screen may legitimately consume any of:

- one aggregate
- multiple aggregates
- an application-level DTO
- a projection / read model
- a calculation result
- an analytics result
- a composition of the above

…depending on the use case. **Cross-aggregate read ≠ DDD violation.**

The valid read chain:

```
Aggregate(s) → Application Query → Projection / Read Model → View Model → Screen
```

- A projection that spans aggregates is doing its job — CQRS exists precisely so reads are not
  limited to one aggregate ID (Ch8 printed p130: "the system can define as many models as needed").
- The inverse is forbidden: **never turn a projection into an aggregate**, and never let screen
  layout dictate where an aggregate boundary sits. Boundaries are set by invariants (Ch6 printed
  p84-90), not by what a screen displays.
- Within the domain model, external aggregates are still referenced ONLY by ID (Ch6 printed p89).
  That is a WRITE-side modelling rule — a read model may still join and denormalise them.

Write-side rule that DOES still bind:

- "I need to modify multiple aggregates in one transaction" = WRONG boundary. Re-model.
  (Ch6 printed p87-88 — unchanged, and independent of how many aggregates a screen reads.)

**4.4.4 Value Object → display-only field**

Value Objects are IMMUTABLE. A screen field backed by a VO cannot be edited independently — it is derived or computed.

**4.4.5 Domain Service ≠ Application Service — screen maps to Application Service**

- Domain Service: pure logic, no I/O, no state.
- Application Service: orchestrates, calls domain, handles I/O.
- Screen button → Application Service (use case). NEVER → Domain Service directly.

**4.4.6 Screen = read model, NOT domain**

- KPI, chart, table, filter, list: all are projections/read models.
- They are wipeable and regeneratable.
- Never treat a screen field as domain state.

**4.4.7 Domain events → audit trail / timeline**

- Domain events are PAST TENSE: `OrderPlaced`, `PaymentCaptured`, `PositionClosed`.
- Audit trail screens map to domain event stream.
- Status badge = latest domain event state.

**4.4.8 Subdomain type determines screen complexity**

| Subdomain | Screen complexity | Data source |
|---|---|---|
| Core | High — algorithms, rules, invariants | Domain model |
| Supporting | Low — CRUD/ETL | Master data |
| Generic | Medium — external provider | Buy/adopt |

**4.4.9 Every UI element must answer: "What domain meaning does this represent?"**

- Display → domain field / VO
- Input → command parameter
- Filter → query parameter
- Button → use case / command
- KPI → projection field
- Chart → analytical projection
- Status → domain event / state

**4.4.10 Forbidden screen patterns**

- Screen → Table → CRUD → Entity (inverted flow)
- Creating Entity just because UI needs a field
- Editing a Value Object field independently
- Mapping Domain Service directly to a button
- Treating screen state as domain state
- Building a screen before domain is defined

---

## 5. DESIGN PRIORITY

```
1. Domain correctness      5. Domain Rule / Invariant     9. Result DTO / View Model
2. Business correctness   6. Domain Service (nếu cần)     10. Screen mapping
3. Entity / VO / Enum    7. Use Case                    11. Screen Item mapping
4. Relationship          8. Request DTO                  12. State + Interaction
                                           13. Data consistency  17. Visual design
                                           14. UX                  18. Polish
                                           15. Accessibility
                                           16. Layout / Grid / Density
```

### 5.1 FULL PIPELINE - TU RESEARCH DEN UI

**KHONG DUOC NHAY BUOC. MOI BUOC PHAI XONG TRUOC KHI SANG BUOC SAU.**

```
PIPELINE:
  Step 1: CONSUME DOMAIN DESIGN (từ uk-business / investment-architecture)

    Input required (MUST exist before starting):
    - entity/design.md          (Entity, VO, Enum, relationships)
    - domain/design.md          (Business rules, Aggregates, Services, Events)
    - usecase/UC-*.md           (Use case flows, business rules)
    - SPEC.md §9                (API/DTO contracts)

    DO NOT:
    - Rediscover domain (no 3-round research)
    - Define Entity/VO/Aggregate/Service boundaries
    - Invent business rules

    If inputs missing:
    → STOP. Report: "DOMAIN DESIGN INPUT MISSING"
    → Request uk-business / investment-architecture to produce artifacts.

    GATE: All 4 artifacts present + traceable to DDD-DECISION-FRAMEWORK.md = Step 1 DONE.

  Step 2: DOMAIN AUDIT
    - Audit entity hien co vs can thiet
    - Audit domain event hien co vs can thiet
    - Audit service hien co vs can thiet
    - Xac dinh MISSING: Entity nao chua co - Event nao chua co - Service nao chua co

  Step 3: ALGORITHM DESIGN (TRUOC HTML - BAT BUOC)
    - Moi service method = 1 ALGO-XXX file trong domain/service/
    - ALGO phai co: Input - Output - Algorithm body (pseudocode) - Edge cases - Invariants
    - KHONG DUOC viet HTML khi chua viet ALGO

  Step 4: DOMAIN DESIGN UPDATE
    - Cap nhat domain/design.md: them Service Algorithm Index table
    - Link tung ALGO file vao design.md

  Step 5: SPEC.md UPDATE
    - Cap nhat §9 API/DTO trong SPEC.md de reflect ALGO outputs

  Step 6: UI DESIGN + SELF-CHECK LAYOUT (BAT BUOC sau HTML)

    === 6a: UI DESIGN ===
    - Chi sau khi Step 1-5 DONE
    - Wireframe - §36 - §36A - §36B - §36D - HTML mock
    - Tat ca user-visible text = i18n.getText() (khong hardcode)

    === 6b: SELF-CHECK LAYOUT - SAU KHI VIET XONG HTML ===
    SAU KHI HTML XONG, PHAI TU CHAY CHECKLIST NAU. KHONG HOI NGUOI DUNG "co dung khong" neu chua tu check.

    --- §SELF-1: PIXEL MATH (doc §A2.1 canonical ratio) ---
    [ ] Container max-width = 1400px (khong >, khong <)
    [ ] Container padding = 24px (trai + phai)
    [ ] Section gap = 15px (var --uk-app-gap)
    [ ] KPI strip gap = 12px (var --uk-app-gap-sm) giua cac card
    [ ] KPI card width = (1352 - 3*12) / 4 = 329px (neu 4 KPI)
    [ ] Pair pane = (1352 - 12) / 2 = 670px (neu 2 pane)
    [ ] Button height = 36px (var --uk-app-action-height)
    [ ] Card radius = 10px (var --uk-app-radius-lg)
    [ ] Card padding = 16px
    [ ] Table TH/TD padding = 8px 16px hoac 10px 14px
    [ ] Chart height = 320px (fixed, khong min-height)

    --- §SELF-2: §36 DOMAIN TRACEABILITY ---
    [ ] Moi KPI co domain meaning (tra ve cau "KPI nay cho biet gi?")
    [ ] Moi table column map to DTO field
    [ ] Moi row co identity (id hoac composite key)
    [ ] Moi filter map to query DTO field
    [ ] Moi button map to use case
    [ ] Moi badge map to state/enum
    [ ] Empty state co domain meaning
    [ ] Error state co operation meaning
    [ ] Loading state co source operation
    [ ] Khong co orphan UI (item nao khong tra loi duoc cau tren -> XOA)

    --- §SELF-3: §36B CANONICAL STANDARD ---
    [ ] CSS dung --uk-app-* tokens (khong hardcode mau)
    [ ] CSS header comment: screen type - pattern - density - anchor - domain trace
    [ ] I18N service: i18n.getText('XXX000_N') + day du keys
    [ ] 5-layer architecture: I18N - DomainDS - DialogService - MockService - ComponentFactory - ScreenController
    [ ] State machine: INITIAL - LOADING - LOADED - ERROR + skeleton loaders
    [ ] Empty state: domain-meaningful message
    [ ] Error state: error message + retry button
    [ ] A11Y: ARIA roles + sr-only captions + keyboard + status symbol + color
    [ ] domain/design.md §6.1 Screen Item Traceability = 30+ items

    --- §SELF-4: §36D I18N COMPLIANCE ---
    [ ] Tat ca user-visible text co i18n key
    [ ] i18n value = user-facing language, khong phai dev shorthand
    [ ] Khong co DPO / asOf / #19 / DATA-04 / ? DPO trong i18n value
    [ ] vi.json va en.json co cung keys
    [ ] HTML chi dung i18n.getText(), khong hardcode text

    --- §SELF-5: LAYOUT & VISUAL ---
    [ ] Function area nam NGAY duoi page header, truoc criteria/KPI (FA-001)
    [ ] Filter dat truoc result ma no dieu khien
    [ ] Primary region = task chinh da tuyen bo
    [ ] Khong co leftover stretch / panel rong khong lo
    [ ] Khong co card/card/card nhu vay -> hierarchy hon
    [ ] A11Y: khong chi dua vao mau de bieu hien pos/neg/status

    --- §SELF-6: CANONICAL RATIO LINT (P0 = phai fix) ---
    [ ] R-01: Container padding = 24px -> FAIL neu khac
    [ ] R-02: Section gap = 15px -> FAIL neu khac
    [ ] R-03: KPI strip dung grid 4-col hoac calc, khong flex -> FAIL neu dung flex
    [ ] R-04: KPI value font-size = 24px hoac 20px -> FAIL neu khac
    [ ] R-06: Table TH/TD padding = 8px 16px hoac 10px 14px -> FAIL neu khac
    [ ] R-08: Button height = 36px -> FAIL neu khac
    [ ] L1: Khong co cau muc dich "De..." -> P0 FAIL
    [ ] L2: Primary region khong phai task da tuyen bo -> P0 FAIL
    [ ] F1: So khong co ky/don vi -> P0 FAIL
    [ ] F3: Raw number format trong template -> P0 FAIL

    === GATE: §SELF-1 den §SELF-6 = 0 FAIL = STEP 6 DONE ===
    Co P0 FAIL -> sua HTML truoc khi bao xong. Khong hoi nguoi dung khi con P0.
    Co P1/P2 FAIL -> ghi ro va bao cao, nhung van tien hanh duoc.
```

| Step | DONE khi nao | Neu skip - hau qua |
|---|---|---|
| **Step 1 Research** | Domain document day du 11 muc a-k + 3 vong phan bien + web research | Domain sai - screen sai |
| **Step 2 Domain Audit** | Audit xong + MISSING list | Entity/Event/Service thieu - HTML voi fake domain |
| **Step 3 Algorithm** | Tat ca ALGO-XXX files trong domain/service/ | Khong implement duoc - business logic sai/missing |
| **Step 4 Design Update** | design.md co Service Algorithm Index | Khong trace duoc code - algorithm |
| **Step 5 Spec Update** | SPEC.md §9 reflect ALGO outputs | API contract khong khop implementation |
| **Step 6 UI** | HTML mock viet xong | UI khong co domain meaning |
| **Step 7 Self-Check** | §SELF-1 den §SELF-6 = 0 P0 FAIL | Layout sai - rule thieu - orphan UI |

STEP GATE: Step 1-6 DONE + Step 7 = 0 P0 FAIL = WORKFLOW DONE.


---

## 6. CORE RULE

> **A screen is not a collection of UI components.**

```
DOMAIN → USE CASE → DTO/VIEW MODEL → SCREEN → SCREEN ITEM → STATE → INTERACTION
```

| UI Element | ≠ |
|---|---|
| Table | just table |
| Column | just column |
| Chart | just chart |
| KPI | just card |
| Modal | just modal |

**Tất cả phải có domain meaning + mapping + behavior.**

---

## 7. CANONICAL RULES (§A)

> Nguồn gốc: `.claude/skills/uk-design/RULES.md` (bảng canonical). Section files (`design/`, `screen/`, `implementation/`, `responsive/`, `qa/`, `workflow/`) chứa diễn giải chi tiết.

### §A1 — Authority & Governance

| ID | Rule | Lvl |
|---|---|---|
| AUTH-01 | `LAW.md` là living UI SoT. Mọi rule ở đây phải **không trái** LAW. | M |
| AUTH-02 | File này là canonical cho UI **ngoài** phạm vi LAW. | M |
| AUTH-03 | `docs/ui-governance/*` · `fn-screen/vue-ui-components/*` = tra cứu chi tiết, **không phải** SoT. | M |
| AUTH-04 | Rule mới chỉ thêm sau **Abstraction Test**: đã có rule phủ chưa? Áp dụng >1 màn? Không → **REJECT**. | M |
| AUTH-05 | Một rule = một ID = một nơi. Không tạo parallel authority. | M |
| AUTH-07 | Đổi phạm vi rule (Vue ↔ SPA) → ghi vào Conflict Register §A7. | M |

### §A2 — Core Design

#### Simplicity (SIMP)

| ID | Rule | Lvl |
|---|---|---|
| SIMP-001 | Một màn = **một** việc chính, mô tả được 1 câu "Để …". Nhiều việc độc lập → **tách**. | M |
| SIMP-002 | Bắt đầu từ: việc chính + input bắt buộc + output bắt buộc + hành động chính. Không "toàn diện". | M |
| SIMP-003 | Thêm section/KPI/chart/table → trả lời **WHY trên màn này?** Không → chuyển/gộp/drill/bỏ. | M |
| SIMP-004 | **Removal pass**: bỏ hết không-cốt-lõi, kiểm tra task còn hiểu được không. | M |
| SIMP-005 | Viewport đầu trả lời: đang ở đâu · đang làm gì · cần thông tin gì · bước kế tiếp. | M |
| SIMP-006 | Trên-fold = task chính + context + action. **KHÔNG** ép mọi thứ lên fold. L4/L5 được scroll/tab/drill. | M |
| SIMP-007 | Drill-down thay vì dump. | R |
| SIMP-008 | Tách khi: >1 task chính · mental model khác · nhóm thiểu số chiếm chỗ · primary bị đẩy xuống. | M |
| SIMP-009 | Quan trọng-nhưng-không-đồng-thời → tách nav destination. | R |
| SIMP-010 | Đơn giản ≠ trống. **KHÔNG** bỏ chức năng bắt buộc. | M |
| FINAL-SIMP-TEST | Gate: 1 câu · 1 việc · primary rõ · next action rõ · cảm giác "công cụ tập trung". Câu cuối: "bớt 20–30% có tốt hơn không?" → YES = **NOT READY**. | M |

#### Complexity (COMPLEXITY)

| ID | Rule | Lvl |
|---|---|---|
| COMPLEXITY-001 | C1 đơn giản · C2 vừa · C3 phức tạp (biện minh bằng ghi) · **C4 → redesign IA**, không polish. | M |

#### Relational (REL)

| ID | Rule | Lvl |
|---|---|---|
| REL-001 | Phân tích cặp quan hệ trước khi layout: FILTER↔RESULT · TABLE↔DETAIL/CHART/KPI · ACTION↔RESULT. | M |
| REL-002 | Trả lời trước khi layout: PRIMARY là gì · ai giải thích · ai lọc · ai tóm tắt · ai cho detail · ai cho action. | M |
| REL-003 | Gán role cho mỗi khối: **PRIMARY / SUPPORTING / CONTEXTUAL / DETAIL / ACTION**. | M |
| REL-004 | Đúng **một** visual anchor (TABLE xor CHART xor FORM xor DETAIL xor SUMMARY). | M |
| REL-005 | Filter đặt **trước/trên** result mà nó điều khiển, chung vùng/mép. Filter không mồ côi. | M |
| REL-006 | TABLE↔DETAIL: selection thấy rõ · detail cập nhật theo selection · detail rỗng = prompt nhẹ. | M |
| REL-007 | TABLE↔CHART: một bên PRIMARY, bên kia SUPPORTING; cùng họ đối tượng. | R |
| REL-008 | KPI/summary nằm trên hoặc cạnh bằng chứng giải thích nó. **Không** orphan KPI. | R |
| REL-010 | Action tác động lên result/selection **đang nhìn thấy**, ở vùng dự đoán được. | M |
| REL-011 | SUMMARY trả lời *what* · DETAIL trả lời *which/why*. Không lặp full summary + full detail cùng trọng số. | R |

#### Spatial (SPACE)

| ID | Rule | Lvl |
|---|---|---|
| SPACE-001 | Mỗi vùng lớn phải biện minh: trên/dưới · trái/phải · rộng · cao · tức thì hay lũy tiến. Không đặt "chỗ còn trống". | M |
| SPACE-002 | Chuỗi: `TASK FLOW → RELATIONSHIP → INFO PRIORITY → VISUAL HIERARCHY → SPATIAL → POSITION → SIZE → STYLE`. Không chọn flex/grid trước. | M |
| SPACE-003 | Scan order mặc định: CONTEXT → FILTER → PRIMARY RESULT → ANALYSIS → ACTION → DETAIL. | R |
| SPACE-004 | Task chính giữ trọng số không gian mạnh nhất. Không dành vùng lớn cho phụ/trang trí/rỗng. | M |
| SPACE-005 | Size = tín hiệu ưu tiên. Cấm panel/dashboard rỗng khổng lồ chỉ để lấp trang. | M |
| SPACE-006 | Whitespace chỉ hợp lệ khi tách/nhóm/hierarchy/đọc/tập trung/hit-target. | R |
| SPACE-007 | **Cấm leftover stretch.** Định nghĩa vùng trước khi build. | M |
| SPACE-008 | **Cấm `width:100%` không lý do.** Cấm form 4 field ngắn full-viewport. Cấm bảng 3–5 cột giãn 1700px ô rỗng. | M |
| SPACE-009 | Form: thứ tự field theo workflow/nghĩa, **không** theo DB/API/DTO/Java. | M |
| SPACE-010 | **Cấm** dùng thứ tự field DB làm luật layout. | M |
| SPACE-011 | Bảng: trả lời quyết định nào hỗ trợ · thứ tự scan · cột chính · dòng nào action. Chiều cao theo nội dung, không fix 500px cho 4 dòng. | M |
| SPACE-012 | Dashboard: primary decision → primary signal → supporting → analysis → detail. Cấm KPI wall / card-to-fill / chart-to-fill. | M |
| SPACE-013 | CONTEXT ZONE (kỳ · tiền tệ · đơn vị · entity) gom trước result. Cấm rải scope control. | M |
| SPACE-014 | Filter trước result. Filter chính ≈3–5; advanced lũy tiến. Một action rõ. Cấm 10–15 nút ngang hàng. | M |
| SPACE-015 | Nhịp dọc có chủ đích; các khối lớn dùng chung lưới/mép. Cấm gap 4/30/8/50/6px không hierarchy. | R |

#### Hierarchy (HIER)

| ID | Rule | Lvl |
|---|---|---|
| HIER-001 | Trọng số giảm dần: L1/T1 > L2/T2 > L3/T3 > L4/T4 > L5/T5. | M |
| HIER-002 | **Cấm** T4/T5 cùng trọng số với T1/T2. | M |
| HIER-003 | Test mắt nhe: chỉ thấy "card card card" → hỏng hierarchy. | R |
| HIER-005 | Overview = *what* · Analysis = *why* · Detail = *which* | R |

#### Grid / Density / Financial (GRID · DENS · FIN)

| ID | Rule | Lvl |
|---|---|---|
| GRID-001 | Grid theo hierarchy → nhóm → quan hệ, không "12 cột rồi điền". | M |
| GRID-002 | Tỉ lệ `12` · `8/4` · `7/5` · `6/6` · `4/4/4` chỉ khi mã hoá quan hệ thông tin. | R |
| GRID-003 | **Cấm** cột bằng rộng cho nội dung khác mức quan trọng. | M |
| GRID-004 | Ưu tiên `app-*-layout` / layout đã đăng ký. Cấm tự dựng CSS grid trong `view/`. | R |
| GRID-005 | **Cấm** kéo giãn khối chỉ để ăn hết flex/grid còn lại. | M |
| DENS-001 | Mỗi màn đúng **một** density class (D1–D4). | M |
| DENS-002 | **Cấm** spacing D1 lên blotter D4, hoặc D4 lên Pulse. | M |
| DENS-005 | **Cấm** coi D2 Analytical là giấy phép KPI×6 + chart×5. | M |
| FIN-001 | Số dùng `fmtNum/fmtMoney/fmtPct/fmtRatio`. **Cấm** `toFixed` thô trong template. | M |
| FIN-002 | Kỳ + tiền tệ/đơn vị hiển thị ở L0 khi có số. | M |
| FIN-003 | Biến động: thực tế · tham chiếu · chênh lệch · hướng · kỳ. Không `+10M` trần trụi. | M |
| FIN-005 | Màu chỉ mang nghĩa (pos/neg/warn/critical/selected), không 12 màu trang trí. | R |

#### Chart (CHART)

| ID | Rule | Lvl |
|---|---|---|
| CHART-001 | Trước mỗi chart: **QUESTION · INSIGHT · ACTION**. Không trả lời được → không tạo. | M |
| CHART-002 | Một chart chính = một câu hỏi mỗi fold. | M |
| CHART-003 | Chọn theo mục đích: trend→line · compare→bar · rank→sorted bar · composition→cẩn thận. | R |
| CHART-SCALE-001 | **Cấm** pie/donut/gauge cho composition N lớn. Dùng Top-N + "Khác" hoặc bảng xếp hạng. | M |
| CHART-004 | **Cấm** chart trang trí. | M |
| CHART-005 | Dùng `_loadEcharts()` promise pattern như HOM-001. **Bắt buộc** có SVG fallback. CDN có thể bị block. | M |
| TABLE-FIRST-001 | Job = tìm/so sánh/kiểm chứng/audit/export → **bảng là L1**. | M |

#### Accessibility (A11Y)

| ID | Rule | Lvl |
|---|---|---|
| A11Y-001 | **Cấm** chỉ dựa vào màu để nêu pos/neg/status. | M |
| A11Y-002 | Metric có nhãn; caption chart nêu câu hỏi được trả lời. | R |
| A11Y-003 | Keyboard/focus theo [`implementation/interaction.md`](./implementation/interaction.md). | R |
| A11Y-004 | Bắt buộc có empty / loading / error cho vùng chính. | M |
| A11Y-005 | Dùng `aria-labelledby` cho table thay vì duplicate `<caption>` khi card header đã có title. | M |
| A11Y-006 | Khi gán nhiều class: dùng `classList.add('a')` + `classList.add('b')` riêng. **Cấm** `className: 'a b'` trong JS. | M |

### §A3 — Screen Architecture (SCR · IX · NAV · BTN)

| ID | Rule | Lvl |
|---|---|---|
| SCR-001 | Mỗi path có **một** primary screen type (S1–S12). | M |
| SCR-002 | Vai trò bề mặt: `main` · `set-modal` · `tab-of` · `chrome`. SET = set-modal từ Main. | M |
| SCR-003 | Context prefix chuẩn: HOM PFL SEC ORD TAX ACC ANL SET APA CAS CFN DAT FRM GOV SYS TSX UID. | M |
| SCR-004 | Cấu trúc thư mục: `.claude/screens/{CTX}/{NNN}/{a,b,c}/`. `a` = màn chính. | M |
| SCR-005 | Mỗi màn phải có: `SPEC.md` · `{ctx-nnn}.html` · `domain/design.md` · `entity/design.md` · `i18n/vi.json` + `en.json`. | M |
| SCR-006 | I18N key **không** có hậu tố section: `APA-001` · `APA-001_1` · `APA-001_2_1`. | M |
| SCR-007 | Loại màn mới → viết `SPEC.md` trước khi dựng wireframe. | M |
| IX-001 | Action chính trong `#actions` / function bar / dialog footer. **Cấm** nút mồ côi giữa grid. | M |
| IX-002 | Confirm / explain / error qua **dialog SoT**. **Cấm** `alert()` / `confirm()`. | M |
| IX-003 | Drill: decision → summary → why → evidence → raw. | R |
| IX-004 | Modal = confirm/sửa/chọn **ngắn**. Không nhét phân tích/bảng lớn/wizard nhiều bước. | M |
| IX-005 | Loading qua `useAjax().loading`. Cấm overlay full-screen tự chế. | R |
| IX-006 | **Cấm** 10–15 nút ngang trọng số một hàng. | M |
| BTN-HEIGHT-001 | `nts-button` (primary/default/danger): `height: var(--uk-app-action-height, 30px)`. Hàng: `display:flex; align-items:center; gap: var(--uk-app-action-gap, 12px)`. **Cấm** per-view 32/36/40. | M |
| NAV-001 | Nav theo mental model người dùng, **không** theo schema DB. | M |
| NAV-002 | Tab chỉ khi: cùng đối tượng · chuyển thường xuyên · view loại trừ nhau. | R |
| NAV-003 | ≥8 tab → review IA. | M |
| NAV-SCALE-001 | **Cấm** 1 tab/chip cho mỗi entity khi N có tăng. Dùng list/search hoặc master-detail. | M |
| NAV-004 | Phân biệt NAV · TAB · RADIO · SEGMENTED · FILTER · ACTION. Không phải tất cả đều là "pill xanh". | M |

### §A4 — Implementation (IMP · R-comp · R-ix)

| ID | Rule | Lvl |
|---|---|---|
| IMP-01 | Không tự chế chrome trang. Dùng `screen-layout` / `app-*-layout` / `ScreenModal` / `ntsModal()`. | M |
| IMP-02 | **Cấm** tự dựng component đã có trong catalog. Thiếu tag → **hỏi user**. | M |
| IMP-03 | Bảng nghiệp vụ = `nts-t-grid` + `createTGridOptions`. **Cấm** `<table>` + `v-for`. | M |
| IMP-04 | Số = `fmtNum/fmtMoney/fmtPct/fmtRatio`. **Cấm** số thô. | M |
| IMP-05 | **Cấm** orphan `v-else`, help/span chen giữa `v-if`/`v-else` (gây 500). | M |
| IMP-06 | Sửa SoT SCSS/Vue control → `npm run vite:common` trong `uk.vue/.../webapp`. | M |
| IMP-07 | Composite = 1 Tab stop · `:focus-visible` (không `:focus`) · Enter/Space cho button. **Cấm** `tabindex>0` trong view. | M |
| IMP-08 | **Cấm** `@keydown` tự chế trong `view/`. Gap → component hoặc ADR. | M |
| IMP-09 | Không đè `.nts-input` / `.proceed` / help / tab / combo trong CSS màn. | M |
| IMP-10 | Sửa `uk.vue` CSS → rebuild `common.bundle` + hard refresh. | M |
| IMP-11 | Chọn archetype layout trước khi chọn tag; ghi `/** R-fin-L-0x … */` đầu `index.vue`. | M |
| IMP-12 | Không port chrome ngoài (Launchpad, FAB, toolbar-2, logo) khi chưa có ADR. | M |
| IMP-13 | Cấm trộn 2 archetype trong 1 màn nếu không có BA. | M |
| IMP-15 | Master list selection dùng `selectionMode:'row'` + `selectedRowId` + `@row-click`. **Cấm** `nts-grid-list` cho business grid. | M |
| R-comp-01/02 | Bảng nghiệp vụ = `nts-grid` / `nts-t-grid`. **Cấm** `<table>`+`v-for`. | M |
| R-comp-03 | `IMP-15` — `selectionMode:'row'` + `selectedRowId` + `@row-click`. **Cấm** `nts-grid-list`. | M |
| R-comp-20/21 | Lưu/Xuất/proceed ∈ `#actions`. **Cấm** `nts-button-link` khổng lồ cho Lưu. | M |
| R-ix-01 | Composite = **1** Tab stop; mũi tên đi bên trong; **cấm** `tabindex>0`. | M |
| R-ix-02 | Dùng `:focus-visible`, **không** chỉ `:focus`. | M |
| R-ix-03 | Button: Enter + Space · Link: Enter · click = handler chính. | M |
| R-ix-04 | States: rest · hover · focus-visible · active · disabled · **loading** · inactive. `loading ≠ disabled`. | M |
| R-ix-05 | Master list selection **replace**; tách selection khỏi action. | M |
| R-ix-06 | Focus: dialog trap/restore · đổi tab không nhảy chrome. | M |
| R-ix-07 | Mọi click-action phải keyboard được. | M |

### §A5 — Responsive (RESP)

| ID | Rule | Lvl |
|---|---|---|
| RESP-001 | Collapse phải giữ hierarchy và luồng quyết định — **không** xếp dọc mù. | M |
| RESP-002 | Khi collapse, phải nêu: cái gì giữ primary · cái gì xuống dưới · cái gì scroll · cái gì ẩn. | R |
| RESP-003 | `uk.fn` **desktop-first**. Chưa có mobile rule — không bịa touch target phá desk density. | M |
| RESP-004 | Sửa/nâng cấp 1 màn theo UK viewport review: chỉ gap **P0 → P1**. Không lan màn khác. | M |
| RESP-005 | Giữ BA/mock số liệu khi nâng viewport. **Cấm** port branding Kinjiro. | M |
| RESP-006 | Cấm batch >3 màn trong một turn trừ khi user chỉ định wave. | M |
| RESP-007 | Đổi tag mà bỏ anatomy UK = FAIL. | M |

### §A6 — QA

| ID | Rule | Lvl |
|---|---|---|
| QA-01 | `/fn-audit` mặc định **read-only**. Chỉ sửa khi user nói rõ "fix". | M |
| QA-02 | Trước khi báo DONE phải: visual audit + **second pass tìm ≥3 lỗi layout** + lint sạch. | M |
| QA-03 | Lint fail P0 → không DONE. | M |
| QA-04 | Mọi fix ở **root cause** (token/SoT/grammar), không magic number tại điểm hiển thị. | M |
| QA-05 | **Cấm** "visual patch component" — component sinh ra chỉ để vá 1 lỗi pixel. | M |
| QA-06 | Superficial compliance = FAIL: chỉ đổi màu · CSS không đổi hierarchy · resize không đổi quan hệ. | M |
| QA-07 | Phải kèm evidence: UK Pattern ID → Rule → Screen → Component → Decision. Không pattern ID = không claim "đã áp UK". | M |
| QA-08 | Claim "đã phân tích UK" chỉ hợp lệ khi `docs/ui-grammar/UK-VIEW-COVERAGE.md` có `NOT_ANALYZED = 0`. | M |

### §A10 — I18N (User-Facing Language)

| ID | Rule | Lvl |
|---|---|---|
| I18N-001 | i18n là **user-facing**, không phải developer-facing. Mọi giá trị i18n phải là ngôn ngữ người dùng cuối hiểu được. | M |
| I18N-002 | **Cấm** dev shorthand trong i18n value: `DPO`, `DSO`, `CCC`, `asOf`, `#19`, `BQ`, `DATA-04`, `? DPO`, `CERT`, `TC-01…05`. Thay bằng label đầy đủ. | M |
| I18N-003 | Key ≠ value: `DPO` (key) → `"Kỳ trả nợ bình quân"` (value ✅), `"DPO"` (value ❌). | M |
| I18N-004 | Enum/bucket labels: viết label đầy đủ, không viết mã code. `CURRENT` → `"Trong hạn"`, không `"CURRENT"`. | M |
| I18N-005 | SPEC.md wire chỉ dùng user-facing labels. Không `DPO #19`, không `? DPO`, không `DATA-04`. | M |
| I18N-006 | HTML mock: **tất cả** user-visible text = `i18n.getText('KEY')`. Không hardcode. | M |
| I18N-007 | `vi.json` và `en.json` phải có **cùng keys**. Không thiếu key ở một file. | M |
| I18N-008 | Thứ tự keys: theo screen item layout, không rải rác. Mỗi key phải traceable đến 1 screen item. | R |

### §A11 — Function Area Positioning

| ID | Rule | Lvl |
|---|---|---|
| FA-001 | Buttons chức năng (Xuất, Đưa vào CF, Lưu, Hủy…) nằm **dưới page header, trên hoặc cùng hàng criteria strip**. Không ở cuối page. | M |
| FA-002 | **Cấm** button function ở cuối page — người dùng phải scroll mới thấy. | M |
| FA-003 | Nếu có nhiều button: **action chính bên phải**, secondary bên trái. | R |
| FA-004 | Criteria/filter controls ở criteria strip (L0 hoặc L1), không lẫn vào function area. | M |

### §A7 — Conflict Register

| ID | Conflict | Resolution |
|---|---|---|
| C-01 | Page width | **LAW thắng.** `max-width: 1400` analysis; `2400` chỉ grid-list rộng. |
| C-02 | Criteria row gap | **LAW thắng → `--uk-app-gap: 15px`**. Baseline `flex-end` giữ. |
| C-04 | Governance pack authority | **LAW thắng** (LAW = SSOT duy nhất). |
| C-05 | Responsive posture | **Không conflict.** Cả hai cùng desktop-first. |
| C-09 | CSS variable authority | **LAW thắng.** Token thật = KO sass. |
| C-11 | Screen taxonomy vs code | **Code thắng.** `.claude/screens/**` = REFERENCE. |

---

## 8. SCREEN ARCHITECTURE

### Screen Type S1–S12

| Code | Tên | Dùng khi |
|---|---|---|
| S1 | Decision | Ra quyết định trên 1 domain |
| S2 | Analytical | Khám phá quan hệ (trend, driver, benchmark) |
| S3 | Operational | Chạy việc vận hành hằng ngày |
| S4 | Exploration | Duyệt / tìm tập dữ liệu |
| S5 | Entry | Nhập liệu hàng loạt |
| S6 | Detail | Một object đào sâu |
| S7 | Comparison | So sánh phương án / kỳ / kịch bản |
| S8 | Scenario | What-if / giả định dự báo |
| S9 | Workflow | Nhiều bước: duyệt / phê duyệt / import |
| S10 | Report | Xuất báo cáo |
| S11 | Config | Cấu hình (SET) |
| S12 | Search/Selection | Chọn 1 trong nhiều |

### Screen Role

| Role | Nghĩa |
|---|---|
| `main` | Màn độc lập trong nav |
| `set-modal` | Modal cấu hình mở từ Main |
| `tab-of` | Tab của một Main |
| `chrome` | Toolbar/shell dùng chung |

### SPEC.md Template

Mỗi màn phải có:

```
## 1. Mục đích (1–2 câu)
## 2. User story
## 3. Điều kiện vào / Deep-link
## 4. Layout — wire / S-type / density / PRIMARY anchor
## 5. Trường & control
## 6. Table · Chart · Đa kỳ
## 7. Hành động
## 8. Quy tắc & validation
## 9. API / dữ liệu
## 10. Empty / Error / Stale
## 11. I18N (keys)
## 12. Visual / Responsive
## 13. UAT tối thiểu
## 14. Review gaps
```

---

## 9. DOMAIN → SCREEN CONTRACT

Mỗi screen phải có mapping: `Domain → Use Case → DTO → Screen`.

---

## 10. SCREEN → SCREEN ITEM CONTRACT

Mỗi screen item phải có: **Type + Domain Meaning + DTO Field + Use Case + State + Interaction**.

Nếu không trả lời được chuỗi này → `ITEM = ORPHAN` → sửa hoặc loại bỏ.

---

## 11. SCREEN PATTERNS

| Pattern | Khi dùng | Anti |
|---|---|---|
| PATTERN-001 Decision Dashboard | S1 · một domain quyết định | KPI wall · mega-dashboard |
| PATTERN-002 Analytical Dashboard | S2 · khám phá quan hệ | Chart wall |
| PATTERN-003 Operational | S3 · việc hằng ngày | KPI không liên quan |
| PATTERN-004 Financial Table | S4/S5/S10 · audit/export dòng | Excel-on-web nested scroll |
| PATTERN-005 Financial Detail | S6 · một object đào sâu | Tab-per-entity · detail rỗng |
| PATTERN-007 Scenario | S8 · what-if | Nhét toàn bộ vào modal |
| PATTERN-008 Drill Down | Progressive disclosure | Nhiều Main cho mỗi tầng |
| PATTERN-010 Search & Selection | S12 · chọn 1/N | Tab ngang mỗi bản ghi |

---

## 12. RELATIONAL PATTERN

### Cặp bắt buộc phân tích trước layout

```
FILTER ↔ RESULT
TABLE ↔ DETAIL        TABLE ↔ CHART        TABLE ↔ KPI
LIST ↔ DETAIL         MASTER ↔ DETAIL
KPI ↔ ANALYSIS        ACTION ↔ RESULT
```

### REL-TEST (gate bắt buộc)

1. Đã gọi tên primary?
2. Đã gọi tên quan hệ từng hàng xóm?
3. Chỉ một anchor?
4. Selection → detail rõ?
5. Filter gắn result?
6. Chart/table/KPI cùng đối tượng?
7. Action gắn result đang thấy?

Fail → **thiết kế lại quan hệ trước khi đụng CSS**.

---

## 13. I18N / DOMAIN VOCABULARY

i18n phải phản ánh domain. Ưu tiên:
`apar.totalOutstanding` · `apar.dso` · `apar.dpo` · `apar.aging` · `apar.bucket`

Vocabulary nhất quán giữa: Domain · DTO · i18n · Screen · Table · Chart · Tooltip · Action.

---

## 14. STATE DESIGN

Mỗi screen phải xác định tối thiểu: **Initial · Loading · Loaded · Empty · Partial · Invalid · Processing · Success · Error**

Command flow: `Idle → Running → Completed → Result`

---

## 15. MOCK DATA CONSISTENCY

Mock không có nghĩa là dữ liệu tùy ý. Tất cả mock screen phải dùng cùng domain universe. IDs nhất quán xuyên màn.

---

## 16. READ POLICY

## READ FIRST

```
.claude/LAW.md
```

## READ WHEN NEEDED (chọn đúng section)

```
RULES.md              ← canonical rules
design/layout-grid-density.md   ← grid/density
design/spatial-relational.md  ← REL + SPACE
design/visual-system.md       ← visual
design/principles.md          ← SIMP + HIER
design/accessibility.md       ← A11Y
screen/architecture.md        ← S-type + folder
screen/table.md             ← table spec
screen/dashboard.md          ← layout desk
screen/form.md               ← SET master-detail
screen/patterns.md           ← PATTERN-001…010
screen/navigation.md         ← NAV + function area
implementation/patterns.md   ← R-fin-L archetype
implementation/ui-stack.md   ← shell + component
implementation/interaction.md ← keyboard/focus
implementation/commands.md   ← /fn router
responsive/viewport.md       ← UK viewport
responsive/responsive-rules.md ← RESP rules
qa/audit.md                 ← lint + anti-pattern
qa/review.md                ← visual checklist
qa/testing.md               ← TM baseline/predict
workflow/discovery.md       ← Phase 1 BA
workflow/design.md           ← /fn-ui group reconstruct
workflow/implementation.md   ← /fn-fix surgical
workflow/review.md          ← Phase 3 review
```

## DO NOT READ unless dependency

```
toàn bộ investment-architecture · toàn bộ screens · toàn bộ skill · archive · backend · database · docs
```

---

## 17. STOP CONDITION

Sau khi tất cả đạt:
```
Domain mapping correct
AND Screen mapping correct
AND Screen item mapping complete
AND States defined
AND Interactions defined
AND Data consistent
AND UX verified
AND Visual QA passed
AND §36A Domain Traceability = 12/12 ✅
AND §36B Canonical Standard (HOM-001 quality) = 13/13 ✅
AND §36D I18N Compliance = 5/5 ✅
```
→ **STOP**

Không tự: audit thêm · refactor thêm · đọc thêm project · tạo thêm documentation.

---

## 18. WORKFLOW COMMANDS

### `/screen` — New Screen / Major Redesign

```
MOCK DELIVERABLE ORDER:
1. Read SPEC.md
2. Read existing {ctx-nnn}.html ← if exists, audit with §36
3. Design or fix HTML mock ← wireframe + §36A + §36B + §36D
   ↳ §36B GATE: canonical standard = HOM-001 quality (bắt buộc)
   ↳ §36D GATE: i18n = user language, function area = top (bắt buộc)
4. Report findings ← §36A trace map + §36B compliance + §36D language audit
5. STOP ← wait for user approval  ← MANDATORY
6. Vue / TypeScript / API ← ONLY after user approves mock
```

**§36B GATE — không bỏ qua:**
- §36B FAIL → viết lại HTML mock trước khi báo DONE
- Canonical standard không phải "nice to have" — đây là baseline
- Xem mẫu: `screens/HOM/001/a/hom-001.html`

### `/fn-fix` — Surgical Fix

For: button movement, spacing, typography, local component correction, CSS, label, minor interaction, visual regression.

```
FLOW:
1. AUDIT TARGET (scope-locked)
2. SURGICAL FIX (local only)
3. VERIFY (visual + §36A traceability regression)
4. TRACEABILITY CHECK (screen item → VM → DTO → Use Case)
```

Do NOT run:
- Domain discovery (Step 1 3-round research)
- Full project audit
- Unrelated screen changes

### `/fn-audit`

Mặc định: `AUDIT → REPORT → STOP`. Chỉ fix khi user yêu cầu.

### `/fn-ui`

Thiết kế/reconstruct một group: `Group Domain → Screen Architecture → Individual Screens → Consistency → QA`

### `/fn-set`

SET master-detail: xem [`screen/form.md`](./screen/form.md)

### `/fn-main`

Main analysis: xem [`screen/dashboard.md`](./screen/dashboard.md)

---

## 19. AUDIT SCOPE

Audit phải chốt target trước. `audit APA-002` → chỉ APA-002. Không tự kéo APA-001 · không kéo CF · không kéo backend.

---

## 20. NO EXTRA DOCUMENTATION

Khi làm screen, **KHÔNG** tự tạo: audit report mới · architecture report mới · TODO mới · planning.md · design.md · specification.md · skill mới · rule mới. Chỉ sửa SoT khi phát hiện rule sai · mapping sai · contract thiếu.

---

## 21. RULE CREATION

Không thêm rule chỉ vì gặp một trường hợp. Trước khi thêm: 1. Pattern lặp lại? 2. Áp dụng >1 màn? 3. Cần thành invariant? 4. Rule hiện tại đã bao phủ? Chưa → **DO NOT CREATE RULE**.

---

## 22. DEFINITION OF DONE

Một screen chỉ DONE khi tất cả đạt:

```
DOMAIN     → Bounded Context · Entity · VO · Enum · Rules identified
APPLICATION → Use Cases · Request DTO · Result DTO identified
SCREEN     → Purpose · Architecture · Every item mapped · Tables · Columns · Rows · Inputs · Filters · Buttons · Modals · Charts · KPIs
STATE      → Initial · Loading · Loaded · Empty · Processing · Success · Error
DATA       → Mock consistent · IDs consistent · Lineage traceable
UX         → Navigation meaningful · Interaction meaningful · A11y considered
UI         → Layout · Grid · Density · Visual hierarchy · Responsive · Visual QA
FINAL      → No orphan UI · No fake action · No unexplained metric
§36A       → §36A Domain Traceability = 12/12 ✅
§36B       → §36B Canonical Standard (HOM-001 quality) = 13/13 ✅
§36D       → §36D I18N Compliance = 5/5 ✅
RATIO      → §A2.1 Canonical Ratio = 10/10 ✅
```

**Không có màn nào DONE nếu §36B FAIL hoặc RATIO FAIL.**

---

## §A2.1 CANONICAL RATIO STANDARD

> **Source:** World-standard design systems (Material Design, IBM Carbon, Atlassian) + production precedents (Bloomberg, SAP Fiori, Salesforce Finance Cloud). Canonical specimens: `screens/uk-html/` + `screens/HOM/001/a/hom-001.html`.

### Quy tắc bắt buộc về container

> **LAW §MUST:** Mọi màn hình phải có `max-width: 1400px`. Không ngoại lệ.

```
.container {
    max-width: 1400px;  /* KHÔNG BAO GIỜ thay đổi */
    margin: 0 auto;
    padding: 24px;
}
```

- Tất cả mọi nội dung (header, criteria, KPI, table, chart) phải nằm trong `.container`
- Modal/popup nội bộ có thể có max-width riêng (ví dụ: 500px, 600px) — đây không phải container page
- Viewport reference: 1440px → container 1400px → usable 1352px (padding 24px × 2)

### Quy trình thiết kế (bắt buộc — làm TỪ ĐẦU, không fix sau)

```
THIẾT KẾ MỘT MÀN = 6 bước tuần tự

Step 1: Viewport → Container (PIXEL CỐ ĐỊNH)
Step 2: Section Stack (TOP → BOTTOM, có GAP ở MỌI cấp)
Step 3: KPI Strip (LEFT → RIGHT, có GAP giữa cards)
Step 4: Secondary Pair (LEFT → RIGHT, có GAP giữa panes)
Step 5: Component Internal (padding ở trong element)
Step 6: Verify pixel math (trước khi code xong)
```

### Step 1 — Viewport → Container (PIXEL CỐ ĐỊNH)

```
Viewport: 1440px (fixed reference — KHÔNG dùng % không có ref)
Container: max-width 1400px
Padding: 24px × 2 = 48px (trái + phải)
Content usable: 1400 - 48 = 1352px  ←── base cho mọi tính toán
```

**Token viewport:**
```
--uk-viewport:  1440px  ← reference cố định (không cần token, chỉ là baseline)
--uk-container: 1400px  ← max-width
--uk-padding:   24px    ← container padding
```

### Step 2 — Section Stack (TOP → BOTTOM, GAP ở MỌI CẤP)

```
Container (1352px)
│
├── Section 1: Page Header         → gap: 12px (dính → dời xuống)
├── Section 2: Function Area       → gap: 12px
├── Section 3: Criteria Strip      → gap: 15px
├── Section 4: KPI Strip           → gap: 15px
├── Section 5: Chip Filter        → gap: 15px
├── Section 6: Primary (Table)     → gap: 15px
└── Section 7: Secondary Pair      → (end — không gap cuối)
```

**Gap scale (8px base):**
```
8px  → gap-xs  → icon gap, inline, chip inner, micro
12px → gap-sm  → KPI strip horizontal gap, card-to-card, pair gap
15px → gap     → section-to-section (DEFAULT)
24px → gap-lg  → container padding, criteria group gap, large gap
```

### Step 3 — KPI Strip (LEFT → RIGHT, GAP GIỮA cards)

```
Container content: 1352px
KPI content: 1352px (không có section padding riêng)

4 KPI cards + 3 gaps × 12px

3 × 12px gaps = 36px
4 × card = (1352 - 36) ÷ 4 = 329px mỗi card ✅

┌─ Card 1: 329px ─┬─ Card 2: 329px ─┬─ Card 3: 329px ─┬─ Card 4: 329px ─┐
│ gap-right: 12px  │ gap-right: 12px  │ gap-right: 12px  │                 │
└──────────────────┴──────────────────┴──────────────────┴─────────────────┘
```

**CSS:**
```css
/* Reference: uk-html/05-DASHBOARD-UK.html line 98-103 */
.kpi-strip {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: var(--uk-app-gap-sm);  /* 12px = horizontal gap BETWEEN cards */
}
```

### Step 4 — Secondary Pair (LEFT → RIGHT, GAP GIỮA panes)

```
Container content: 1352px
2 panes + 1 gap × 12px

1 × 12px gap = 12px
2 × pane = (1352 - 12) ÷ 2 = 670px mỗi pane ✅

┌─ Left (table): 670px ─┬─ Right (chart): 670px ─┐
│ gap-right: 12px       │                        │
└────────────────────────┴────────────────────────┘
```

**CSS:**
```css
/* Reference: uk-html/06-PAIR-UK.html line 102-106 */
.secondary-section {
    display: grid;
    grid-template-columns: 1fr 1fr;  /* 2 equal halves */
    gap: var(--uk-app-gap-sm);  /* 12px = horizontal gap BETWEEN panes */
}
```

### Step 5 — Component Internal Padding

```
Card:
  padding: 16px all sides
  → content = card-width - 32px

Table cell:
  padding: 8px vertical, 16px horizontal (KHÔNG phải 10px 14px)
  → content = cell-width - 24px

Button:
  height: 36px (action-height)
  padding: 0 16px horizontal

Input:
  height: 36px
  padding: 0 12px (8+4 fine-tune)

Chip:
  height: 28px
  padding: 0 12px
  radius: 14px (height ÷ 2 = pill)
```

### Step 6 — Pixel Math Verification (trước khi kết thúc)

| Component | Width calc | Result | Verify |
|---|---|---|---|
| Container | 1400px | ✅ | LAW §MUST |
| KPI card (4-col) | (1352 - 3×12) ÷ 4 | 329px | ✅ |
| Pair pane (2-col) | (1352 - 1×12) ÷ 2 | 670px | ✅ |
| Table TH padding | 8px + 16px | 24px total | ✅ |
| Table TD padding | 8px + 16px | 24px total | ✅ |
| Chart height | 320px | ✅ | §A2.1.5 |
| Card radius | 10px | ✅ | radius-lg |

### §A2.1.1 Token Set (bắt buộc trong `:root`)

```
--uk-app-primary:        #2563eb   ← brand blue
--uk-app-primary-hover:  #1d4ed8   ← darken 10%
--uk-app-success:        #16a34a   ← green
--uk-app-success-bg:    #dcfce7
--uk-app-danger:         #dc2626   ← red
--uk-app-danger-bg:      #fee2e2
--uk-app-warning:        #d97706   ← amber
--uk-app-warning-bg:    #fef3c7
--uk-app-info:           #3b82f6   ← light blue
--uk-app-info-bg:        #dbeafe
--uk-app-canvas:         #f8fafc   ← page bg
--uk-app-surface:        #ffffff    ← card bg
--uk-app-surface-sunken: #f8fafc   ← table header, row hover
--uk-app-border:         #e2e8f0   ← border
--uk-app-text:          #1e293b   ← primary text
--uk-app-text-muted:    #64748b   ← secondary text
--uk-app-radius-lg:      10px      ← card border-radius
--uk-app-radius-sm:      6px       ← button/input radius
--uk-app-shadow-sm:      0 1px 3px rgba(0,0,0,0.1)
--uk-app-gap-xs:   8px   ← chip padding, icon gap
--uk-app-gap-sm:  12px   ← KPI strip gap, pair gap
--uk-app-gap:     15px   ← section-to-section (DEFAULT)
--uk-app-gap-lg:  24px   ← container padding
--uk-app-action-height: 36px
--uk-app-card-pad:      16px
```

### §A2.1.2 Typography Scale

**Major Third (1.250) — body/labels. Perfect Fourth (1.333) — KPI display.**

| Pixel | Weight | Dùng cho |
|---|---|---|
| 10px | 600 uppercase | Table TH |
| 11px | 600 uppercase | Criteria label, badge |
| 12px | 400 | Chip, secondary |
| 13px | 400 | Table TD, criteria, form |
| 14px | 600 | Card title, section header |
| 16px | 400 | Subtitle, CTA reason |
| 20px | 700 | Page title |
| 24px | 700 | KPI value (standard) |
| 28px | 700 | KPI large number (uk-html 05) |

### §A2.1.3 Reference Specimens (PIXEL-VERIFIED)

| File | Pattern | Verified math |
|---|---|---|
| `uk-html/05-DASHBOARD-UK.html:98-103` | KPI 4-col | `repeat(4, 1fr)` → 329px/card ✅ |
| `uk-html/05-DASHBOARD-UK.html:220-235` | Table TH | `padding: 10px 16px` ✅ |
| `uk-html/06-PAIR-UK.html:102-106` | table‖chart | `flex:1 flex:1, gap:12px` → 670px/pane ✅ |
| `uk-html/06-PAIR-UK.html:154` | Table TD | `padding: 10px 12px` → 22px h-pad ✅ |
| `HOM/001/a/hom-001.html` | Decision Dashboard | KPI `calc((100%-3×12px)/4)`, border-left 4px |
| `APA/001/a/apa-001.html` | AR Aging | §A2.1 canonical — 4-col grid, 8px 16px cells |

---

## 23. LINT REFERENCE (P0 = phải fix)

### Layout (LINT-L*)

| ID | Signal | Sev |
|---|---|---|
| L1 | Không có câu mục đích "Để …" | P0 |
| L2 | Primary region ≠ task đã tuyên bố | P0 |
| L7 | FINAL-SIMP-TEST #14 YES (bớt 20–30%) | P0 |
| L8 | Complexity C4 không split plan | P0 |
| S1 | Không biện minh vị trí/kích thước khối lớn | P0 |
| S2 | Leftover stretch / panel rỗng khổng lồ | P0 |
| R1 | Không PRIMARY anchor | P0 |
| R2 | Selection ≠ detail object | P0 |
| R3 | Table+chart+KPI ngang visual weight | P0 |

### Financial UX (LINT-F*)

| ID | Signal | Sev |
|---|---|---|
| F1 | Số không kỳ/đơn vị | P0 |
| F2 | Biến động không baseline | P0 |
| F3 | Raw number format trong template | P0 |

### Information Architecture (IA-*)

| ID | Signal | Sev |
|---|---|---|
| IA-1 | Nhiều primary purpose | P0 |
| IA-2 | Mục đích mơ hồ | P0 |
| IA-7 | Bỏ qua split trigger (SIMP-008) | P0 |
| IA-11 | Complexity C4 | P0 |

### Canonical Ratio (LINT-R*)

| ID | Signal | Canonical | Sev |
|---|---|---|---|
| R-01 | Container padding không phải 24px | `padding: 24px` | P0 |
| R-02 | Gap section không phải 15px | `gap: var(--uk-app-gap)` (=15px) | P0 |
| R-03 | KPI strip dùng flex thay vì grid 4-col | `grid-template-columns: repeat(4,1fr)` HOẶC `calc((100%-3×12px)/4)` | P0 |
| R-04 | KPI value font-size không phải 24px | `24px` cho display, `20px` cho compact | P0 |
| R-05 | KPI card thiếu border-left status accent | `border-left: 4px solid` (status color) | P1 |
| R-06 | Table TH/TD padding không phải 8px 12px hoặc 10px 14px | §A2.1.5 table spec | P0 |
| R-07 | Chart height dùng min-height thay vì height | `height: 320px` (fixed) | P1 |
| R-08 | Button height không phải 36px | `height: var(--uk-app-action-height)` (=36px) | P0 |
| R-09 | Chip height không phải 28px/30px | `height: 28px` (compact) hoặc `30px` (standard) | P1 |
| R-10 | Card border-radius không phải 10px | `border-radius: var(--uk-app-radius-lg)` (=10px) | P1 |

---

## 24. §36 NO-ORPHAN UI CHECK

Trước khi hoàn thành screen, kiểm tra **cả hai** phần:

### §36A — Domain Traceability

```
[ ] Every KPI has domain meaning
[ ] Every table has domain source
[ ] Every column maps to DTO
[ ] Every row has identity
[ ] Every filter maps to query DTO
[ ] Every input maps to request DTO
[ ] Every button maps to use case
[ ] Every chart has analytical source
[ ] Every badge maps to state/enum
[ ] Every empty state has domain meaning
[ ] Every error state has operation meaning
[ ] Every loading state has source operation
```

### §36B — Canonical Standard (HOM-001 Quality)

```
[ ] CSS: dùng --uk-app-* tokens (không hardcoded màu)
[ ] CSS header comment: Screen type · pattern · density · anchor · domain trace
[ ] I18N service: i18n.getText('XXX000_N') + đầy đủ keys
[ ] 5-layer architecture: I18N → DomainDS → DialogService → MockService → ComponentFactory → ScreenController
[ ] State machine: INITIAL → LOADING → LOADED → ERROR
[ ] Skeleton loaders cho mọi vùng (KPI · table · chart · alerts)
[ ] Empty state: domain-meaningful message
[ ] Error state: error message + retry button
[ ] ECharts: lazy-load + SVG fallback (nếu có chart)
[ ] Component Factory: tất cả component qua factory, không inline HTML trong script
[ ] A11Y: ARIA roles + sr-only captions + keyboard handlers + status symbol + color
[ ] domain/design.md: §6.1 Screen Item Traceability ≥ 30 items
```

**FAIL §36A hoặc §36B hoặc §36D → NOT READY → không báo DONE.**

### §36D — I18N Compliance

```
[ ] Tất cả user-visible text có i18n key
[ ] i18n value ≠ dev shorthand / technical code (DPO, asOf, #19, DATA-04, ? DPO, BQ…)
[ ] vi.json và en.json keys khớp nhau
[ ] HTML chỉ dùng i18n.getText(), không hardcode text
[ ] SPEC.md wire dùng user-facing labels, không dev term
```

**FAIL §36D → NOT READY → không báo DONE.**

---

## 25. 5-LAYER QA

| Layer | Kiểm tra |
|---|---|
| **1 — Domain** | Entity correct? Relationship correct? Invariant respected? |
| **2 — Application** | Use Case correct? Request DTO correct? Result DTO correct? |
| **3 — Screen** | Screen mapping correct? Screen items correct? State correct? |
| **4 — UX** | Interaction correct? Navigation correct? Feedback correct? |
| **5 — Visual** | Layout · Grid · Spacing · Density · Responsive · A11y |

---

## 26. LESSONS LEARNED — Bug Root Causes

> Ghi lại từ bug thực tế để session sau không lặp lại.

### Bug APA-002 (2026-09-02)

| # | Bug | Nguyên nhân | Rule / Check |
|---|---|---|---|
| **L-01** | Text hiện dev term: `DPO #19`, `asOf:`, `? DPO`, `DATA-04` | i18n value dùng dev shorthand thay vì user-facing label. Tôi đã viết đúng technical term tài chính (`DPO = Kỳ trả nợ bình quân`) nhưng user không dùng từ đó trong nghiệp vụ. | **§I18N-002**: cấm dev shorthand. **§36D**: i18n value ≠ DPO/asOf/#19/DATA-04 |
| **L-02** | Tất cả màn đều sai như APA-002 | Skill chưa có rule "user-facing language". Tôi viết i18n dựa trên kiến thức tài chính, không hỏi user họ gọi gì. | **§I18N-001**: i18n = user language, không phải glossary tài chính |
| **L-03** | Function buttons ở cuối page | `FA-001` nói "dưới page header" nhưng không rõ **ngay dưới** hay **cuối page**. Tôi hiểu là cuối → sai. | **FA-001**: NGAY dưới page header, trước KPI strip |
| **L-04** | Text duplicate: card title + table caption cùng nội dung | Tôi thêm `<caption class="sr-only">` vì nghĩ a11y cần — nhưng card header đã cung cấp label rồi. | Dùng `aria-labelledby` thay vì duplicate `<caption>` khi card header đã có title |
| **L-05** | Chart không hiển thị | Tôi đặt ECharts CDN script ở cuối `<body>` → main script chạy trước khi CDN load xong. Browser chặn CDN (Tracking Prevention). | **CHART-005**: dùng `_loadEcharts()` promise pattern như HOM-001. Luôn có SVG fallback |
| **L-06** | ClassName bug: `className: 'number positive'` | Đặt 2 class trong 1 chuỗi `className` → `DOMTokenList` không parse được | Luôn dùng `classList.add('class1')` + `classList.add('class2')` riêng, không gộp |
| **L-07** | `var tryRender = function()` gây SyntaxError | Cú pháp JS đúng nhưng browser cũ + Tracking Prevention block làm CDN fail trước. Lỗi tổng hợp: script timing + CDN block | Luôn test file:// trước khi báo xong; có SVG fallback |
| **L-08** | APA-002 domain toàn placeholder `_(Khai báo sau)_` | Build screen before domain → fake UI. | Luôn viết `domain/design.md` (§3 BR + §4 UC + §5 DTO + §6.1 trace ≥30 items) TRƯỚC khi viết HTML |
| **L-09** | APA-001 toàn text hiển thị `APA001_N` key thay vì label | `_loadI18N` dùng `<script src=i18n/vi.json>` async + `fetch()` → cả 2 đều fail trên `file://`. `_showInitial()` gọi `i18n.getText()` khi `i18nData.vi` rỗng → fallback trả về key. | **I18N-LOCAL-001**: HTML mock PHẢI inline i18n bundle đồng bộ ngay đầu `<script>`. Không `fetch()`. Không `<script src=*.json>` để load text. `i18n/vi.json` chỉ để reference, runtime = inline. |
| **L-10** | Function area đặt ở cuối page (sau chart) | Tôi quên FA-001 — đã biết rule từ L-03 nhưng APA-001 build quick without re-check. | Mỗi layout render: function area NGAY dưới page-header, trên criteria/KPI. Có thể copy từ `_renderLoaded` ở APA-002 (đúng) thay vì tự viết lại |

### Principle to avoid repeat

1. **Dùng từ user** — không phải glossary tài chính. Luôn hỏi "bạn gọi cái này là gì?" trước khi viết i18n.
2. **Copy canonical pattern** — HOM-001 là standard. Không tự phát minh chart loading, component factory, state machine.
3. **Test file:// trước** — nếu màn canonical (HOM-001) chạy được mà màn mới không → đang copy sai pattern.
4. **SVG fallback bắt buộc** — CDN có thể bị block (Tracking Prevention, CORS, offline). Chart phải render bằng SVG.
5. **Inline i18n bundle** — HTML mock = file:// open. `fetch()` và `<script src=*.json>` đều unreliable. Inline JS object ngay đầu script để `_showInitial()` resolve text synchronously.

---

**Domain correctness → Screen correctness → UX correctness → Visual polish.**


---

## 27. SELF-CHECK MASTER LIST - TU CHAY KHI NAO CAN

Doc: Tat ca cac checklist tu Step 1 den Step 7 + cac check boc tach rieng ben duoi.

### §M-1: SELF-CHECK CHO TUNG STEP

#### STEP 1 - RESEARCH (tu chay 3 vong)

**VONG 1 - THU THAP:**
[ ] Da doc SPEC.md
[ ] Da doc investment-architecture
[ ] Da doc existing domain/design.md (neu co)
[ ] Da web research: tim 3-5 nguon reference khac nhau
[ ] Da trao doi "enterprise khac lam sao?" "chon nhanh hay cham?"
[ ] Da hoi user khi co doubt ve ngu nghia
[ ] Da tong hop ban dau: BC - Entity - VO - Enum - Event - Aggregate - Service - CRUD

**VONG 2 - TU DANH GIA:**
[ ] Da cross-check voi web research: entity/service co khop industry standard?
[ ] Da cross-check: validation rule co phu hop thuc te VN?
[ ] Da stress-test: case nao break invariant?
[ ] Da stress-test: co race condition?
[ ] Da stress-test: fee/amount co the am/overflow?
[ ] Da gap analysis: entity/vo nao thieu? Thua?
[ ] Da gap analysis: event nao con hon? Dan dan?
[ ] Da gap analysis: service method nao thieu?
[ ] Neu co issue: quay lai VONG 1, research them

**VONG 3 - CHOT DOMAIN:**
[ ] Da viet domain draft day du 11 muc (a-k)
[ ] Da tu kiem tra: tat ca entity co id?
[ ] Da tu kiem tra: tat ca event co producer va consumer?
[ ] Da tu kiem tra: tat ca service method co input/output/side effects?
[ ] Da tu kiem tra: tat ca validation co error message?
[ ] Da tu kiem tra: tat ca invariant co the break duoc? Neu co thi sao?
[ ] Neu con issue: quay lai VONG 2

**GATE Step 1:** [ ] 0 issue con lai -> Step 1 = DONE. Neu con: KHONG DI TIEP.

---

#### STEP 2 - DOMAIN AUDIT

[ ] Da audit entity: hien co vs can thiet = MISSING list
[ ] Da audit domain event: hien co vs can thiet = MISSING list
[ ] Da audit service: hien co vs can thiet = MISSING list
[ ] Da gap analysis: Entity nao chua co? Event nao chua co? Service nao chua co?
[ ] Da ghi ro MISSING list

**GATE Step 2:** [ ] Audit xong + MISSING list ro -> Step 2 = DONE.

---

#### STEP 3 - ALGORITHM DESIGN

[ ] Da viet moi service method = 1 ALGO-XXX file trong domain/service/
[ ] ALGO-XXX co: Input
[ ] ALGO-XXX co: Output
[ ] ALGO-XXX co: Algorithm body (pseudocode)
[ ] ALGO-XXX co: Edge cases
[ ] ALGO-XXX co: Invariants
[ ] ALGO-XXX co: Data lineage (nguon du lieu di vao dau, ra dau)
[ ] KHONG co service method chua co ALGO

**GATE Step 3:** [ ] 0 service method chua co ALGO -> Step 3 = DONE.

---

#### STEP 4 - DOMAIN DESIGN UPDATE

[ ] Da cap nhat domain/design.md: them/b sung Service Algorithm Index table
[ ] Index table co: ALGO-ID | Method | File path
[ ] Index table co tat ca ALGO-XXX da viet

**GATE Step 4:** [ ] design.md co Service Algorithm Index -> Step 4 = DONE.

---

#### STEP 5 - SPEC.md UPDATE

[ ] Da cap nhat SPEC.md §9 API/DTO
[ ] §9 API reflect: input/output tat ca ALGO
[ ] §9 DTO reflect: tat ca request/response types
[ ] API endpoint map to service method

**GATE Step 5:** [ ] SPEC.md §9 reflect ALGO outputs -> Step 5 = DONE.

---

#### STEP 6 - UI DESIGN

[ ] Chi viet HTML sau khi Step 1-5 DONE
[ ] Da viet wireframe truoc HTML
[ ] Da chay §36 §36A §36B §36D
[ ] Tat ca user-visible text = i18n.getText() (khong hardcode)
[ ] HTML mo duoc tren file:// (khong loi CDN/fetch)

**GATE Step 6:** [ ] HTML viet xong -> Step 6 = DONE.

---

#### STEP 7 - SELF-CHECK LAYOUT (BAT BUOC, SAU STEP 6)

**§SELF-1: PIXEL MATH**
[ ] R-01: Container max-width = 1400px
[ ] R-01b: Container padding = 24px (trai + phai)
[ ] R-02: Section gap = 15px (var --uk-app-gap)
[ ] R-03: KPI strip gap = 12px (var --uk-app-gap-sm) giua cac card
[ ] R-03b: KPI card width = (1352 - 3*12) / 4 = 329px (neu 4 KPI)
[ ] R-03c: Pair pane = (1352 - 12) / 2 = 670px (neu 2 pane)
[ ] R-08: Button height = 36px (var --uk-app-action-height)
[ ] R-10: Card radius = 10px (var --uk-app-radius-lg)
[ ] R-11: Card padding = 16px
[ ] R-06: Table TH/TD padding = 8px 16px hoac 10px 14px
[ ] R-07: Chart height = 320px (fixed, khong min-height)

**§SELF-2: §36 DOMAIN TRACEABILITY**
[ ] Moi KPI co domain meaning (tra loi "KPI nay cho biet gi?")
[ ] Moi table column map to DTO field
[ ] Moi row co identity (id hoac composite key)
[ ] Moi filter map to query DTO
[ ] Moi button map to use case
[ ] Moi badge map to state/enum
[ ] Empty state co domain meaning
[ ] Error state co operation meaning
[ ] Loading state co source operation
[ ] KHONG co orphan UI (item nao khong tra loi duoc cau tren -> XOA)

**§SELF-3: §36B CANONICAL STANDARD**
[ ] CSS dung --uk-app-* tokens (khong hardcode mau)
[ ] CSS header comment: screen type - pattern - density - anchor - domain trace
[ ] I18N service: i18n.getText('KEY') + day du keys trong bundle
[ ] 5-layer architecture: I18N - DomainDS - DialogService - MockService - ComponentFactory - ScreenController
[ ] State machine: INITIAL - LOADING - LOADED - ERROR + skeleton loaders
[ ] Empty state: domain-meaningful message
[ ] Error state: error message + retry button
[ ] A11Y: ARIA roles + sr-only captions + keyboard + status symbol + color
[ ] domain/design.md §6.1 Screen Item Traceability = 30+ items

**§SELF-4: §36D I18N COMPLIANCE**
[ ] Tat ca user-visible text co i18n key
[ ] i18n value = user-facing language, khong phai dev shorthand
[ ] KHONG co: DPO / asOf / #19 / DATA-04 / ? DPO / BQ / CERT trong i18n value
[ ] vi.json va en.json co cung keys
[ ] HTML chi dung i18n.getText(), khong hardcode text

**§SELF-5: LAYOUT & VISUAL (LAW + §A)**
[ ] FA-001: Function area nam NGAY duoi page header, truoc criteria/KPI
[ ] FA-002: Khong co button function o cuoi page
[ ] Filter dat truoc result ma no dieu khien
[ ] PRIMARY = task chinh da tuyen bo
[ ] Khong co leftover stretch / panel rong khong lo
[ ] Khong co "card card card" -> hieu duoc hierarchy
[ ] A11Y-001: Khong chi dua vao mau de bieu hien pos/neg/status
[ ] CHART-005: ECharts co SVG fallback (CDN co the bi block)
[ ] I18N-LOCAL-001: i18n bundle inline trong script, khong fetch()

**§SELF-6: P0 LINT (phai fix ngay)**

| Lint | Check | Fail neu |
|---|---|---|
| L1 | Co cau muc dich "De..." | Khong co |
| L2 | Primary region = task da tuyen bo | Primary != task |
| L7 | FINAL-SIMP-TEST: "bot 20-30% co tot hon?" | Tra loi YES |
| F1 | So co ky/don vi | Khong co |
| F2 | Bien dong co baseline | Khong co |
| F3 | So dung fmtNum/fmtMoney | Raw toFixed trong template |
| R-01 | Container padding = 24px | Khac 24px |
| R-02 | Section gap = 15px | Khac 15px |
| R-03 | KPI strip dung grid/calc | Dung flex |
| R-04 | KPI value = 24px hoac 20px | Khac |
| R-06 | Table TH/TD = 8px 16px hoac 10px 14px | Khac |
| R-08 | Button height = 36px | Khac |

**GATE Step 7:**
[ ] 0 P0 FAIL -> Step 7 = DONE.
[ ] Co P0 FAIL -> sua HTML truoc. Khong bao xong.
[ ] Co P1 FAIL -> ghi ro trong bao cao, nhung van tien hanh.
[ ] Sau khi sua P0 -> chay lai tu dau §SELF-1.

---

### §M-2: SELF-CHECK THEO THELOAI (rut gon, khi can nhanh)

Khi can kiem tra nhanh, chi chay nhung muc quan trong nhat:

#### DOMAIN CHECK (truoc khi viet bat cu gi)
[ ] Domain document day du 11 muc (BC - Entity - VO - Enum - Event - Aggregate - Service - CRUD - Validation - Invariant - External)
[ ] 0 orphan entity/event/service
[ ] Tat ca validation co error message
[ ] Tat ca invariant co kha nang break duoc xem xet

#### ALGO CHECK (truoc khi viet HTML)
[ ] Moi service method = 1 ALGO-XXX file
[ ] ALGO co: Input - Output - Algorithm - Edge cases - Invariants
[ ] design.md co Service Algorithm Index

#### HTML CHECK (sau khi viet HTML)
[ ] §36A: 0 orphan UI
[ ] §36B: Canonical standard (13/13)
[ ] §36D: I18N compliance (5/5)
[ ] §SELF-6: 0 P0 FAIL

#### LINT CHECK (truoc khi bao xong)
[ ] L1: Co cau muc dich
[ ] L2: Primary = task
[ ] F1: So co ky/don vi
[ ] F3: fmtNum/fmtMoney
[ ] R-01: Container padding 24px
[ ] R-02: Section gap 15px
[ ] R-08: Button 36px

---

### §M-3: WORKFLOW COMPLETE GATE

**TRUOC KHI BAO DONE, PHAI DAT TAT CA:**

```
[ ] Step 1 DONE: Domain document day du + 3 vong phan bien + web research
[ ] Step 2 DONE: Domain audit xong + MISSING list
[ ] Step 3 DONE: Tat ca ALGO-XXX files trong domain/service/
[ ] Step 4 DONE: design.md co Service Algorithm Index
[ ] Step 5 DONE: SPEC.md §9 reflect ALGO outputs
[ ] Step 6 DONE: HTML viet xong
[ ] Step 7 DONE: §SELF-1 den §SELF-6 = 0 P0 FAIL

TONG: 7/7 = WORKFLOW DONE -> BAO XONG
```

---

### §M-4: KHI NAO CAN CHAY SELF-CHECK

| Tinh huong | Checklist can chay |
|---|---|
| Bat dau man moi | §M-1 Step 1 den §M-1 Step 7 day du |
| Sua man hien co | §M-2 HTML CHECK + §SELF-6 P0 LINT |
| Review nhanh | §M-2 DOMAIN CHECK + §M-2 LINT CHECK |
| Kiem tra layout | §SELF-1 PIXEL MATH + §SELF-5 LAYOUT |
| Kiem tra domain | §M-1 Step 1 (3 vong) |
| Kiem tra ALGO | §M-1 Step 3 ALGO CHECK |
| Truoc khi bao xong | §M-3 WORKFLOW COMPLETE GATE |
| Gap loi P0 | §SELF-6 P0 LINT truoc, sua, chay lai |

---

**TU CHAY CHECKLIST = PHAN TRACH RESPONSIBILITY. KHONG HOI NGUOI DUNG "co dung chua" khi chua tu chay xong.**
