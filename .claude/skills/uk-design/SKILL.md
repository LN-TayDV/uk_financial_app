---

name: uk-design
description: >-
  Domain-Driven Screen Design SoT cho toàn bộ màn hình: Domain→Entity→Use Case→DTO/View Model→Screen→Screen Item→State→Interaction, kết hợp UI/UX, screen architecture, layout, grid/density, component, visual system, responsive, implementation và UI QA. Dùng cho sửa màn, thiết kế màn mới, reconstruct screen/group, /fn-fix, /fn-set, /fn-main, /fn-ui, /fn-audit, /screen. Không tự phát minh business meaning khi domain chưa được xác định; phải lấy domain từ investment-architecture hoặc nguồn SoT tương ứng.

version: 4.2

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
DDD DECISION TRACE             ← R-101…R-112 · .claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md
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

**Mỗi khái niệm domain chạm tới màn hình phải trả lời được: nó là node nào trong R-101…R-112?**
Không có node → **STOP**, handoff `investment-architecture` (§39.4). Xem **§3 AUTH-DDD** và **§4.4**.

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
| **Financial concept meaning** (SECONDARY) | **`uk-damodaran`** (§3.1) — không tạo application entity |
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
.claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md   ← R-101..R-112, DDD HOW-TO-DECIDE
    ↓
uk-design/SKILL.md §7 (§A)        ← canonical UI rule table ("RULES.md" ≡ file này)
    ↓
uk-design/screen/*.md             ← §B: detail reference
    ↓
archive/docs/ddd/                 ← DDD reference knowledge (NOT runtime)
```

### AUTH-DDD — không redefine DDD decision

`DDD-DECISION-FRAMEWORK.md` (R-101…R-112) là **central DDD tactical decision authority**.
`uk-design` **consume** nó, **không** được định nghĩa lại:

| Khi cần quyết định | Đi tới node |
|---|---|
| Field này là Entity hay Value Object? | R-103 |
| Cái gì nằm trong aggregate, cái gì chỉ join khi đọc? | R-104 |
| Logic thuộc Aggregate / Domain Service / Calculation / Application Service? | R-105 |
| State change này có phải domain event không? Loại event nào? | R-106 |
| Đây là Transaction (có lifecycle + compensation) hay chỉ là state change? | R-107 |
| Event→Command automation là Policy hay Process Manager? | R-108 |
| Read model này là Projection, Calculation Result hay Analytics Result? | R-109 / R-110 / R-111 |
| Currency / Market / SecurityType có phải Reference Data? | R-112 |

**Cấm:** tự đặt tiêu chí phân loại riêng trong uk-design. Nếu `uk-design` cần một quyết định
DDD mà R-101…R-112 chưa trả lời → **hỏi `investment-architecture`**, không tự bịa (AUTH-05).

### DDD reference boundary

`archive/docs/ddd/` holds the **extracted DDD knowledge** (reference only).
`uk-design` absorbs **only the subset that Screen Design actually needs**:

| DDD concept | Kept in uk-design? | Why |
|---|---|---|
| Subdomain type (Core/Supporting/Generic) | YES | Sets the **evidence bar**, not the layout (§4.4.8) |
| Bounded Context | YES (as logical boundary) | Screen must know which model applies; UL scope stops at BC |
| Aggregate boundary | YES | Screen must know which boundary applies; screen composition ≠ aggregate boundary |
| Entity vs Value Object (R-103) | YES | VO = display-only/derived; row identity = composite values (§4.4.4, §4.4.19) |
| Domain Event (R-106) | YES (past tense + event TYPE) | Timeline = public event stream; notification vs ECST drives the **Stale** state (§4.4.7, §4.4.13, §4.4.14) |
| Transaction + lifecycle + compensation (R-107) | YES | Status badge / stepper must render the declared state machine (§4.4.16) |
| Policy (R-108) | YES (negative rule only) | Auto-refresh belongs to the domain, not the screen (§4.4.15) |
| Domain Service vs Application Service (R-105) | YES | Screen maps to Application Service, not Domain Service |
| Command / Query / Projection (R-109) | YES | Screen = read model; button = command; command MAY return data (§4.4.2, §4.4.11, §4.4.12) |
| Calculation Result / Analytics Result (R-110/111) | YES | Decides what a KPI/chart may contain; forbids computing in the screen (§4.4.17, §4.4.18) |
| Reference Data (R-112) | YES | Currency/Market/SecurityType = filter source, not entity; needs as-of (§4.4.17) |
| Optimistic concurrency / version (V-06) | YES | Source of the **Conflict** state (§14) |
| Ubiquitous Language (V-01) + Semantic Domains | YES | One term = one meaning *inside* a BC; same word across BCs is NOT a bug (§4.4.21) |
| Essential vs accidental complexity (P-08) | YES | The actual test behind COMPLEXITY-001 C4 (§4.4.23) |
| Purpose-scoped abstraction (P-04, Ch3 semantic domains) | YES | A screen is a model for one purpose, not a replica (§4.4.24) |
| Outbox | NO | Infrastructure concern — nhưng **hệ quả** của nó (publish sau commit) là lý do màn có thể thấy trạng thái pre-commit ngay sau command → §4.4.11. Nguồn: `Ch9 printed p144-146` |
| Saga | NO | Orchestration concern, not screen |
| Process Manager | NO | Stateful automation, not screen (§4.4.15 states why) |
| Context Map (Conformist/ACL/OHS) | NO | Cross-team concern, not screen |
| EventStorming method | NO | Discovery tool (`uk-business`), not screen design |
| Microservices | NO | Physical deployment, not screen |
| Data Mesh | NO | Analytics architecture, not screen |
| Testing pyramid / diamond | NO | Backend concern, not screen |

### Authority

| `investment-architecture` quyết | `uk-design` quyết |
|---|---|
| Domain · Entity · VO · Enum | Screen · Screen Architecture |
| Business Rule · Invariant | Screen Item · Layout · Presentation |
| Calculation · Analytics | State · Interaction · UX |
| Business relationship | Visual · Responsive · Implementation |

### 3.1 AUTHORITY MODEL — 3 tầng, không đảo

```text
DOMAIN / ARCHITECTURE ......... PRIMARY   structural authority
  investment-architecture · DDD-DECISION-FRAMEWORK · uk-business
        ↓ domain meaning
FINANCIAL SEMANTICS ........... SECONDARY  semantic reference
  uk-damodaran · financial literature
        ↓ cross-check
UK-DESIGN ..................... DESIGN     presentation authority
        ↓
UI / INTERACTION
```

`uk-damodaran` giải thích **một financial concept nghĩa là gì** (WACC, beta, FCFF, terminal value…).
Nó **KHÔNG** có quyền tạo Entity · Aggregate · Bounded Context · Use Case của application.
Financial theory ≠ application architecture.

**Khi nào load `uk-damodaran`:** màn có valuation · DCF · WACC · CAPM · beta · risk premium ·
FCFF/FCFE · terminal value · EV/equity value · cost of capital · financial ratio · investment
return/risk · portfolio analytics. **Chỉ load phần liên quan.**
**Khi nào KHÔNG load:** settings · CRUD config · navigation · system prefs · generic user mgmt ·
operational forms · technical screens — trừ khi có financial semantic dependency.
*(Hợp đồng targeted loading: §16 READ POLICY.)*

### 3.2 ANTI-INVENTION — 6 cấm, 1 hệ quả

Các rule này **bổ sung** cho §1 · §4.1–4.3 · §4.4.17–18 (không thay thế chúng).

| # | Cấm | Ví dụ sai |
|---|---|---|
| **INV-1** | `UI cần X` → **tạo** Entity X | Cột "Risk Score" ⇒ `RiskScoreEntity` |
| **INV-2** | `Mockup có X` → coi X là domain truth | `<select>Active/Closed</select>` ⇒ domain đã có 2 state đó |
| **INV-3** | `Financial concept tồn tại` → **tạo** application entity | "Damodaran nói WACC" ⇒ `WaccEntity` |
| **INV-4** | `Thiếu số liệu` → **tự bịa công thức** | Tự chế ratio để KPI trông hợp lý |
| **INV-5** | `UI hiện tại` → sửa **domain** cho khớp | Domain đúng, UI sai ⇒ **sửa UI** |
| **INV-6** | `Từ ngữ nghe đẹp hơn` → đổi ubiquitous language | `Market Value` → `Portfolio Worth` mất nghĩa canonical |

> **Hệ quả — UNKNOWN là trạng thái HỢP LỆ.** Thiếu evidence ⇒ `DO NOT INVENT`.
> Được phép **không hoàn thành một phần design** và ghi khoảng trống.
> Đây là cơ chế chống bịa hiệu quả nhất — **đừng lấp chỗ trống bằng phỏng đoán.**

**Evidence status bắt buộc cho mỗi concept quan trọng** (`domain/design.md` §6.1):

| Status | Nghĩa là |
|---|---|
| `VERIFIED` | có canonical source |
| `DERIVED` | suy ra trực tiếp từ verified relationship, không tạo concept mới |
| `FINANCIAL_REFERENCE` | `uk-damodaran` giải thích, **chưa** có application concept |
| `MOCK` | chỉ để prototype |
| `UNVERIFIED` | chưa đủ evidence |
| `DOMAIN_GAP` | màn cần concept, architecture chưa định nghĩa |

⛔ Không được silently nâng `UNVERIFIED` → `VERIFIED`. Không dùng `maybe / probably / looks like`
thay cho `is / must / canonical` — thiếu source thì ghi `UNVERIFIED` (§44).

**Báo cáo khi có gap** — không tự điền:

```text
DOMAIN_GAP:      Concept · Why screen needs it · Evidence found · Missing
                 → owner: investment-architecture / uk-business · uk-design: DO NOT INVENT
FINANCIAL_GAP:   Concept · uk-damodaran meaning · Application meaning: UNKNOWN
                 → do not assume equivalence
PROPOSAL:        uk-design có thể đề xuất, NHƯNG phải label PROPOSAL + DOMAIN DECISION REQUIRED.
                 Đề xuất KHÔNG phải CANONICAL, KHÔNG tạo entity (§62).
```

**Confidence của màn** (`HIGH` / `MEDIUM` / `LOW`) — `LOW` khi còn `DOMAIN_GAP` hoặc metric
`UNVERIFIED`. Màn `LOW` **không** được gọi là *canonical*.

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

These rules prevent designing screens backwards from the UI.

**Nguồn (2 tầng — không trộn):**

| Tầng | File | Vai trò |
|---|---|---|
| **Quyết định (SoT)** | `.claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md` (R-101…R-112) | Node quyết định — uk-design trỏ tới, không định nghĩa lại (AUTH-DDD) |
| **Tri thức tham chiếu** | `archive/docs/ddd/reference/*.md` | Nội dung rule + provenance gốc |

#### Bắt buộc: mọi rule 4.4.x phải mang `SOURCE:` (không được bỏ)

| Lớp | Marker | Nghĩa |
|---|---|---|
| Book-supported | `SOURCE: Ch6 printed p84-90` | đã đối chiếu với text sách |
| Project-authored | `SOURCE: PROJECT` | do project viết — **sách không có khái niệm này** |
| Cần nguồn ngoài | `SOURCE LOCATION: NEEDS EXTERNAL VERIFICATION` | có method thật nhưng không có trong sách — **không assert citation** |
| Cần xác minh | `SOURCE LOCATION: NEEDS VERIFICATION` | chưa tìm thấy passage với confidence |

**Quy ước số trang (bắt buộc):** luôn ghi `Ch<N> printed p<...>`. Bare `p.84` là **ambiguous, cấm**.
Sách có 2 hệ thống đánh số: `printed` (mặc định) và `PDF` (`PDF page = printed page + 26`).

**Giới hạn phải biết trước khi trích sách (theo `archive/docs/ddd/README.md`):**

1. **Sách KHÔNG có khái niệm Screen/UI.** Chữ "screen" xuất hiện **1 lần / 340 trang** (printed p76, thoáng qua).
   ⇒ **Phần `Screen ...` của mọi rule 4.4.x là `SOURCE: PROJECT`, không phải book-derived** — kể cả
   `4.4.1`, `4.4.2`, `4.4.3`, `4.4.7`, `4.4.9`, `4.4.10`, `4.4.16`, `4.4.17`, `4.4.18`, `4.4.24`.
   Claim ngược lại = **VETO** (vi phạm provenance).
   → Cách viết đúng: tách 2 lớp — `screen-side claim SOURCE: PROJECT` + `underlying claim
   SOURCE: Ch<N> printed p<...>`. Không gộp chung 1 citation.
2. **Sách là nguồn thứ cấp** ★★★★. Canonical gốc là Evans (2003) — **không có** trong archive này.
   Không được dùng sách làm căn cứ cho một rule load-bearing mà chỉ sách nói.

**4.4.1 Screen never creates domain** — `SOURCE: PROJECT`
*Precursor book-sourced: Ch6 printed p77 (domain model free of infrastructural concerns).*

```
BUSINESS → DOMAIN MODEL → USE CASE → DTO/VIEW MODEL → SCREEN
```
Screen is the CONSUMER. Never the SOURCE. Domain is SOURCE OF TRUTH.

**4.4.2 CRUD ≠ Domain** — screen-side claim `SOURCE: PROJECT`; underlying claim book-sourced

A CRUD screen does not prove the entity is a domain entity. Always ask: *What business operation does this UI element represent?*

| Screen pattern | Domain equivalent | R-node |
|---|---|---|
| Create / Update / Delete button | Command (imperative) | R-105 |
| Table / list | Read model / projection | R-109 |
| Filter / search | Query | R-109 |
| KPI card | Calculation Result **hoặc** Projection — phải phân loại, không đoán | R-110 / R-109 |
| Chart | Analytics Result (cần comparison dimension) | R-111 |
| Status badge | Transaction state / latest event state | R-107 |
| Modal / dialog | Use case execution | R-105 |

**Command ≠ Event — tense is the discriminator.**

| | Command | Event |
|---|---|---|
| Tense | **Imperative** — an action to perform | **Past tense** — something that already happened |
| Examples | `Create order` · `Update holding` · `Delete account` · `Submit order` · `Publish campaign` | `OrderCreated` · `HoldingUpdated` · `AccountDeleted` · `OrderSubmitted` · `CampaignPublished` |
| May be rejected? | Yes — invalid, or contradicts a business rule | No — it already happened |
| Screen mapping | The button/control that issues it | The record it produces; read back via a read model |

A control that *issues* `Create order` is a Command. `OrderCreated` is the Event that results.
Naming a command in the past tense is an error, not a style choice.

> `SOURCE: Ch12 printed p190 · Ch15 printed p234` — commands "are formulated in the imperative" and can be rejected.
> `SOURCE: Ch6 printed p91` — events are named in past tense.
> Ref: `archive/docs/ddd/reference/06-events-commands-queries.md`.
> ⚠️ Sửa 2026-10-04: citation cũ ghi `Ch15 printed p190` — sai. Imperative command nằm ở **Ch12 p190**, Ch15 là p234.

**4.4.3 Screen does not define aggregate boundaries** — `SOURCE: PROJECT` (screen framing) + book-supported (boundary rule)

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
  limited to one aggregate ID. *(passage "The system can define as many models as needed to present
  data to users" verified in `archive/docs/ddd/book_full_text.md` §Read models; printed page falls
  inside the verified range `SOURCE: Ch8 printed p128-133`.)*
- The inverse is forbidden: **never turn a projection into an aggregate**, and never let screen
  layout dictate where an aggregate boundary sits. Boundaries are set by invariants
  (`SOURCE: Ch6 printed p84-90`), not by what a screen displays.
- Within the domain model, external aggregates are still referenced ONLY by ID
  (`SOURCE: Ch6 printed p84-90`). That is a WRITE-side modelling rule — a read model may still
  join and denormalise them.

Write-side rule that DOES still bind:

- "I need to modify multiple aggregates in one transaction" = WRONG boundary. Re-model.
  (Ch6 printed p87-88 — unchanged, and independent of how many aggregates a screen reads.)

**4.4.4 Value Object → display-only field** — `SOURCE: Ch6 printed p78-82`

Value Objects are IMMUTABLE. A screen field backed by a VO cannot be edited independently — it is derived or computed.
Money/quantity is the prime VO case (`SOURCE: Ch6 printed p78-82`): a raw `number` in the view re-introduces
primitive obsession at the presentation edge → xem **4.4.20**.

**4.4.5 Domain Service ≠ Application Service — screen maps to Application Service** — `SOURCE: Ch6 printed p92-93 · Ch8 printed p121-123` (R-105)

- Domain Service: pure logic, no I/O, no state.
- Application Service: orchestrates, calls domain, handles I/O.
- Screen button → Application Service (use case). NEVER → Domain Service directly.
- R-105 also has a third bucket: **Calculation Component** (pure function, e.g. XIRR). A KPI backed by it is a
  **Calculation Result (R-110)** — a DTO field, never a use case, never a button. Xem **4.4.17**.

**4.4.6 Screen = read model, NOT domain** — `SOURCE: Ch7 printed p103-106 · Ch8 printed p129-133` (R-109)

- KPI, chart, table, filter, list: all are **read-side**.
- They are wipeable and regeneratable.
- Never treat a screen field as domain state.
- **Quan trọng:** "read-side" ≠ "cùng một loại". Phải phân biệt **Projection (R-109)** vs
  **Calculation Result (R-110)** vs **Analytics Result (R-111)** — xem **4.4.17**.

**4.4.7 Domain events → audit trail / timeline** — `SOURCE: PROJECT` (screen mapping) + `Ch6 printed p91` (past tense)

- Domain events are PAST TENSE: `OrderPlaced`, `PaymentCaptured`, `PositionClosed`.
- Audit trail screens map to the **public domain event stream** (R-106) — không phải DB change log → **4.4.14**.
- Status badge = latest domain event state — nhưng nếu là **Transaction** thì state phải theo lifecycle khai báo → **4.4.16**.
- Event **type** quyết định cách màn refresh → **4.4.13**.

**4.4.8 Subdomain type sets the EVIDENCE BAR, not the layout** — `SOURCE: Ch1 Table 1-1 (printed p3-19) · Ch10 printed p159-166` (R-101)

Classifier (5 câu hỏi — trả lời đủ 5, không suy đoán):

| Ask | Core | Generic | Supporting |
|---|---|---|---|
| Competitive advantage? | YES | No | No |
| Complexity? | High | **High** | Low (CRUD/ETL) |
| Volatility? | High | Low | Low |
| Solution exists? | No | YES | No |
| Implementation | In-house | Buy/adopt | In-house/outsource |

Hệ quả lên màn hình:

| Subdomain | Evidence bar màn hình | Được phép | **Cấm** |
|---|---|---|---|
| **Core** | Cao — invariant/algorithm phải lộ | Giải thích con số, đường biên, cảnh báo vi phạm | Bảng + nút CRUD trần, không nói rõ giới hạn |
| **Supporting** | Thấp — CRUD/ETL là **đúng** | Table + form gọn, filter, export | Bắt buộc thêm timeline/audit/event-stream UX; vẽ domain diagram vào SPEC |
| **Generic** | Cao **ở tích hợp**, thấp ở domain | Hiện provider + as-of + giới hạn rate/limit | Trình bày dữ liệu provider như domain truth của ta |

⚠️ **Sửa 2026-10-04:** bảng cũ ghi `Generic = Medium — external provider`. Sai theo nguồn —
Generic có **Complexity = High**; độ phức tạp Generic biểu hiện trên màn là **provider / limit / staleness**,
không phải độ phức tạp UI. Sửa lại: `High (integration)`.

**4.4.9 Every UI element must answer: "What domain meaning does this represent?"** — `SOURCE: PROJECT` (V-09)

- Display → domain field / VO (R-103)
- Input → command parameter (R-105)
- Filter → query parameter (R-109)
- Button → use case / command (R-105)
- KPI → Projection (R-109) **hoặc** Calculation Result (R-110) — phải chọn, xem **4.4.17**
- Chart → Analytics Result (R-111), cần comparison dimension
- Status → Transaction state (R-107) **hoặc** domain event state (R-106)
- Dropdown reference data → Reference Data (R-112)

**4.4.10 Forbidden screen patterns** — `SOURCE: PROJECT`

- Screen → Table → CRUD → Entity (inverted flow) — AP-06
- Creating Entity just because UI needs a field — AP-07
- Editing a Value Object field independently — R-103
- Mapping Domain Service directly to a button — R-105
- Treating screen state as domain state — P-03
- Building a screen before domain is defined — `uk-design` §5.1 Step 1 GATE
- **Computing a value in the screen that no DTO field carries** — R-111 → **4.4.18**
- **Rendering a state label the domain never declared** — R-107 → **4.4.16**
- **Labelling a DB change log as a business timeline** — R-106 → **4.4.14**

---

### 4.4.11 Command CAN return data — a command with no visible result is a UX bug

> `SOURCE: Ch8 printed p128-133` (CQRS). Ref: `archive/docs/ddd/reference/06-events-commands-queries.md`
> và `09-architecture.md` — *"COMMON MISTAKE: Believing commands cannot return data. They CAN — from the
> strongly consistent model."* Phần ánh xạ sang state/interaction của màn: `SOURCE: PROJECT`.

Command execution model là **strongly consistent**. Vì vậy:

| API trả về | Màn hình phải làm |
|---|---|
| Command payload có dữ liệu kết quả | Render kết quả **ngay** từ response (không cần round-trip) |
| Command trả chỉ ack, không có payload | **Phải** re-issue Query → vào state `Refreshing`, rồi `Loaded` |
| Command trả 409 / version conflict | Vào state `Conflict` (V-06), **không** tự overwrite |

**Cấm:**
- Nút bấm xong không có phản hồi nhìn thấy được (chỉ đóng modal) → user không biết việc đã xảy ra.
- Im lặng để màn hiện dữ liệu cũ sau khi mutate → đây là **stale display**, không phải UX.
- Đọc kết quả từ một **eventually-consistent projection** rồi coi như kết quả chắc chắn.

**Liên quan Outbox (AP-10):** vì event publish sau commit, màn có thể thấy trạng thái pre-commit trong
khoảnh khắc ngay sau command. Nếu domain không cam kết read-after-write thì màn **phải** hiển thị
`Refreshing` + as-of, không được ngầm coi là đã đồng bộ.

### 4.4.12 Query ≠ Command — filter / search / sort / page không bao giờ mutate

> `SOURCE: Ch8 printed p128-129` (Query = request for data, does NOT modify state).
> Áp dụng "filter là Query, không mang write path" cho screen: `SOURCE: PROJECT`.

- Filter · search · sort · pagination · expand/collapse selection = **Query**. Chỉ map tới query DTO.
- Query **không** mang write path. Không có endpoint `POST /filter`.
- Màn hình tự tính lại filter → coi như đọc nhầm projection khác → **orphan data** (FAIL §36A).
- Mọi filter phải trace tới **1 field của query DTO** + **1 use case** (đã có ở §36A — giữ nguyên).

### 4.4.13 Event type quyết định cách màn xử lý dữ liệu mới

> `SOURCE: Ch15 printed p236-240` (V-08). Ref: `06-events-commands-queries.md`.
> Bảng "loại event ⇒ màn được phép làm gì": `SOURCE: PROJECT`.

| Event type | Payload | Màn hình được phép làm |
|---|---|---|
| **Event Notification** | chỉ link/topic, consumer phải query | **Phải** re-query mới lấy được dữ liệu. **Cấm** đọc giá trị từ payload |
| **ECST** | toàn bộ state thay đổi | Được prefill, nhưng là **eventually consistent** → phải hiện as-of / `Stale` |
| **Domain Event** | đủ dữ liệu nghiệp vụ | Audit/timeline được render trực tiếp từ payload |

Nếu màn không biết event type đó là gì → hỏi domain owner. **Không đoán.**
Nếu không có cơ chế refresh nào → màn phải có **as-of timestamp hiển thị được** (FIN-002).

### 4.4.14 Không phải state change nào cũng là domain event — cấm timeline giả

> `SOURCE: Ch6 printed p91` + `DDD-DECISION-FRAMEWORK.md` R-106 COMMON MISTAKE
> (*"Not 'PortfolioUpdated' for every field change"*). Cấm gắn nhãn nghiệp vụ lên DB change log: `SOURCE: PROJECT`.

- Mỗi thay đổi field **không** phải domain event. Chỉ **significant business events** mới là event.
- Vùng "Lịch sử" / "Audit trail" / "Timeline" chỉ được dựng từ **public domain event stream**.
- DB audit / field-change log **không phải** event stream. Dán nhãn nghiệp vụ lên nó = **fake UI** (§4.3).
- Không có event stream → **không dựng vùng timeline**. Đừng bịa row để "cho có lịch sử".

### 4.4.15 Auto-refresh là Policy ở domain — không phải logic màn hình

> `SOURCE: Ch12 printed p191` (Policy) + `DDD-DECISION-FRAMEWORK.md` R-108.
> Phần "không tự theo dõi state trong màn": `SOURCE: PROJECT`.

- Nếu màn tự refresh vì *"khi X xảy ra thì luôn đọc lại Y"* → đó là **Policy** khai báo ở domain.
  Màn chỉ **render trạng thái được đưa xuống** + hiện as-of. Không tự suy luận chuỗi event.
- Màn **tự theo dõi state để quyết định refresh** → nghi vấn **Process Manager** → **không phải việc màn** →
  handoff ngược lại `investment-architecture` (AUTH-DDD).
- R-108 COMMON MISTAKE *"Putting policy logic in Application Service"* — lưu ý: **không** đặt policy
  trong screen **hoặc** trong Application Service. Policy thuộc domain.

### 4.4.16 Transaction lifecycle → badge/stepper phải render state machine đã khai báo

> `SOURCE: PROJECT` (screen mapping) + `DDD-DECISION-FRAMEWORK.md` R-107

Khi use case thao tác trên một **Transaction** (business action có lifecycle + compensation — R-107):

- Màn **phải** render: state hiện tại · các transition hợp lệ · terminal state · compensation làm gì.
- Badge/stepper label **phải** lấy từ enum đã khai báo. **Cấm** tự chế nhãn trạng thái.
- R-107 COMMON MISTAKE *"Creating `status VARCHAR` without defining valid states/transitions"* —
  nếu domain chưa khai báo transitions → **STOP**, hỏi domain owner. Không tự suy ra từ UI flow.
- **Terminal state** → không còn action hợp lệ: **disable** action (kèm lý do), **không** ẩn đi
  (REL-010: action phải ở vùng dự đoán được).
- Hệ quả với SPEC: `domain/design.md` phải có state machine trước khi viết badge.

### 4.4.17 Screen Item → nguồn dữ liệu: phân loại trước, thiết kế sau

> Phân loại: `SOURCE: DDD-DECISION-FRAMEWORK.md` R-103/104/106/107/109/110/111/112 (project-authored
> decision framework, **không** phải book citation).
> Ánh xạ sang screen item: `SOURCE: PROJECT` — sách không có khái niệm Screen (xem giới hạn ở đầu §4.4).

**Đây là bảng tra cứu bắt buộc cho từng screen item trước khi layout** (§10 contract):

| Screen item | Phân loại domain | Màn ĐƯỢC | Màn KHÔNG ĐƯỢC |
|---|---|---|---|
| Table / list | **Projection** (R-109) | render row, sort/filter/page qua Query | coi là authoritative; edit tại chỗ; tự tính cột dẫn xuất |
| KPI một số đơn | **Calculation Result** (R-110) | format + hiện as-of | hiện lifecycle/status; vẽ trend khi không có time series |
| Chart / insight | **Analytics Result** (R-111) | render **kèm comparison dimension** | tự bịa benchmark; tính bên trong template |
| Status badge / stepper | **Transaction state** (R-107) | render state đã khai báo + terminal | bịa nhãn trạng thái; hiện transition không tồn tại |
| Timeline / lịch sử | **Public domain event stream** (R-106) | render event past-tense | render DB change log (**4.4.14**) |
| Dropdown Currency/Market/SecurityType | **Reference Data** (R-112) | list + filter + as-of | gắn business state; cho sửa; coi là entity |
| Nút hành động | **Command** qua Application Service (R-105) | mở use case | gọi Domain Service trực tiếp |

**Gate:** mỗi KPI/chart **phải** ghi trong `domain/design.md` §6.1 cột *Source class* ∈
`{Projection | Calculation | Analytics | Reference Data}`. Không ghi → **FAIL §36A**.

> *Source class* ở đây = **UI/data-origin class** (R-109/110/111/112).
> ⚠️ **KHÔNG phải** runtime `sourceClass` ∈ `A`–`E` của fixture — cái đó là
> *runtime provenance code*, legend chưa định nghĩa. Phân biệt 3 từ trùng nhau:
> `investment-architecture/ARCHITECTURE.md` §53.5.

**Analytics Result bắt buộc có comparison dimension** (R-111): benchmark · peer group · kỳ trước · target.
Không có dimension so sánh → đó là **một con số**, không phải insight → label là số, đừng vẽ như phân tích.

### 4.4.18 Cấm tính trong screen / template

> `SOURCE: PROJECT` (screen rule) + R-111 COMMON MISTAKE *"Putting analytical logic in screen/UI (belongs in analytics engine)"*

- **Cấm:** inline arithmetic trong template (`a * b - c`), cột dẫn xuất tự tính, KPI tự tính từ
  các ô khác trên cùng màn, sort/filter client-side trên data đã phân trang server-side.
- **Cho phép:** format (`fmtNum/fmtMoney/fmtPct/fmtRatio`), sort/filter **trên query DTO đã trả về**,
  hiển thị, và **presentation-only transform** đã ghi rõ trong SPEC.
- Mọi giá trị đưa lên màn là **DTO field**. Không có DTO field → **thiếu API contract**, quay về
  Step 5, không tự bịa ở FE.
- Lint: `F3` (raw number) mở rộng → thêm `F4: cột/KPI tự tính trong template` = **P0**.

### 4.4.19 Row identity — VO row key theo giá trị, không theo ID giả

> `SOURCE: Ch6 printed p78` (AP-05: *"Adding an ID field to something that should be identified by its
> values"* — opens bugs) + `DDD-DECISION-FRAMEWORK.md` R-103. Quy tắc áp cho row key: `SOURCE: PROJECT`.

§36A đòi *"every row has identity"*. Refine:

| Row là gì | Key hợp lệ |
|---|---|
| Entity | business id (immutable suốt lifecycle, R-103) |
| Value Object | **composite value key** — ví dụ `(currency, asOfDate)` |
| Transaction row | transaction id + sequence/lifecycle state |

- **Cấm** synthetic `rowIndex` / auto-increment id làm key cho row VO → selection, diff, export đều sai.
- Composite key được phép và là **preferred** cho VO row.

### 4.4.20 Money & precision — quyết định ở domain, không phải ở view

> `SOURCE: Ch6 printed p78-82` (Money = prime VO) + AP-04 Primitive Obsession +
> `DDD-DECISION-FRAMEWORK.md` R-110 COMMON MISTAKE *"Not defining conventions"*.
> Lint F5 (mức P0) là `SOURCE: PROJECT`.

- Mọi amount field trong DTO mang **currency + scale/precision**. Màn format qua `fmtMoney` (FIN-001 / IMP-04).
- **Cấm** `toFixed` / `Math.round` trong template quyết định làm tròn nghiệp vụ.
- Rounding, day-count, compounding, xử lý thiếu dữ liệu là **domain convention** (R-110) → phải có trong
  `domain/design.md` / `fn-formula.md` **trước**. Màn chỉ nhận con số đã quyết định.
- Một amount **thiếu currency** = **P0** (F1), không phải chi tiết trình bày.

### 4.4.21 Ubiquitous Language — một thuật ngữ = một nghĩa trong một BC

> `SOURCE: Ch2 printed p25-26` (V-01) + `Ch3 printed p35` (cùng từ, khác nghĩa ở BC khác).
> Quy tắc "đừng đồng nhất hoá nhãn giữa 2 BC": `SOURCE: PROJECT`.

| Phạm vi | Rule |
|---|---|
| **Trong 1 màn / 1 BC** | Một từ = **một** nghĩa. Không synonym. Domain expert dùng từ đó trong hội thoại thì màn phải dùng từ đó. |
| **Giữa các BC** | Cùng từ **được phép** khác nghĩa — ví dụ `Position` ở Trading ≠ ở Risk. Đây **không phải** bug i18n. |

- **Cấm "fix" sai:** đồng nhất hoá nhãn giữa 2 BC chỉ để nhất quán hình thức → phá ubiquitous language.
- Mỗi mới được đặt nhãn mới → hỏi **"bạn gọi cái này là gì?"** (lesson L-01/L-02, §26) trước khi viết i18n.
- Nguồn: `investment-architecture` là SoT cho danh sách thuật ngữ; uk-design chỉ render.

### 4.4.22 Subdomain type quyết định mức kỳ đĩa — không phải layout

> `SOURCE: Ch5 printed p71-72 · Ch10 printed p159, p166` (P-09 pragmatism, AP-13 over-engineering).
> Suy ra evidence bar cho từng loại subdomain trên màn: `SOURCE: PROJECT`.

- **Supporting (CRUD/ETL):** table + form gọn là **đáp án đúng**. Bắt buộc thêm timeline/audit/
  domain-diagram chỉ vì "màn khác có" → **over-engineering (AP-13)**, không phải chất lượng.
- **Generic:** dữ liệu từ provider ngoài → màn phải hiện provider + as-of + giới hạn. Cấm trình bày
  như domain truth của ta.
- **Core:** không được nới rule (§SELF-6 P0 vẫn áp dụng đầy đủ).
- Nói cách khác: SIMP-001 giữ nguyên cho mọi subdomain; subdomain chỉ đổi **evidence bar**.

### 4.4.23 COMPLEXITY C4 — test essential vs accidental

> `SOURCE: Ch11 printed p180 · Ch13 printed p203` (P-08) — cho `COMPLEXITY-001` một **procedure**,
> không chỉ nhãn. Bảng phân nhánh essential/accidental: `SOURCE: PROJECT`.

```
Màn phức tạp (C4) → hỏi: độ phức tạp này do ĐÂM sinh ra không?
  ├─ Do lịch sử tích luỹ (màn thêm dần bảng/KPI/tab qua nhiều năm) → ACCIDENTAL
  │    → XOÁ. Dừng. Không polish. (P-08: "growth-driven complexity is accidental
  │      until proven otherwise")
  └─ Do nghiệp vụ thật (nhiều state thật, nhiều invariant thật, nhiều vai trò thật) → ESSENTIAL
       → Giữ, nhưng PHẢI cấu trúc hoá: tab / stepper / master-detail / drill
         (không nén tất cả vào 1 fold)
```

- **Cấm** dùng "nhiều vì nghiệp vụ phức tạp" làm lý do giữ một màn rối — phải chỉ ra **state/invariant/role
  cụ thể** nào đòi nó. Không chỉ ra được → accidental.
- Câu hỏi chẩn đoán cho L8 / IA-11: *"bớt 20–30% có tốt hơn không?"* → YES nghĩa là **accidental**.

### 4.4.24 Màn hình là model cho MỘT mục đích — không phải bản sao của domain

> `SOURCE: Ch2 printed p27-28` (P-04, Box: *"All models are wrong, but some are useful"*) +
> `Ch3 printed p43-45` (semantic domains — *"a cardboard refrigerator model solves 'will it fit through the
> door?'"*). Suy ra "đánh giá theo mục đích đã tuyên bố": `SOURCE: PROJECT`.

- Màn hình cố tình **bỏ sót** field/flow không phục vụ mục đích là **đúng**, không phải thiếu.
- Vì vậy `QA-06` (superficial compliance) và `§4.3` (no fake UI) phải đánh giá theo **mục đích đã tuyên bố**
  (SIMP-001: 1 câu "Để …"), không theo độ đầy đủ của domain.
- **Nhưng:** bỏ sót ≠ được bịa. Bỏ sót cái gì **không liên quan tới mục đích** → OK.
  Bịa cái gì **không có DTO field** → FAIL (4.4.18).
- Test: màn trả lời trọn vẹn câu đã tuyên bố ở SPEC §1 → DONE, kể cả chỉ hiện 8/20 field.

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
    - Re-decide DDD classification yourself (see AUTH-DDD §3)

    If inputs missing:
    → STOP. Report: "DOMAIN DESIGN INPUT MISSING"
    → Request uk-business / investment-architecture to produce artifacts.

    GATE Step 1 (all 4 phải đạt):
    [ ] 4 artifact trên tồn tại
    [ ] Mỗi khái niệm domain có **decision node** trong
        `.claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md`:
          - field/record      → R-103 (Entity vs VO)
          - ranh giới ghi     → R-104 (Aggregate)
          - hành vi           → R-105 (Aggregate / Domain Service / Calculation / App Service)
          - event             → R-106 (+ event type: private/public/notification/ECST)
          - lifecycle/action  → R-107 (Transaction? states? compensation?)
          - automation        → R-108 (Policy?)
          - read model        → R-109 / R-110 / R-111
          - dropdown data     → R-112 (Reference Data?)
    [ ] Traceability table (Concept | Node | Rule Applied | Result | Rationale) có trong
        entity/design.md — theo template ở DDD-DECISION-FRAMEWORK.md §TRACEABILITY
    [ ] Không còn khái niệm nào trên màn hồ đu không có node → **FAIL Step 1**
    → 0 vi phạm = Step 1 DONE. Không đi tiếp khi còn node chưa quyết.

  Step 2: DOMAIN AUDIT
    - Audit entity hien co vs can thiet
    - Audit domain event hien co vs can thiet
    - Audit service hien co vs can thiet
    - Xac dinh MISSING: Entity nao chua co - Event nao chua co - Service nao chua co

    2b: SCREEN-SIDE GAP CHECK (bat buoc - keo thong tu R-node)
    - R-106: moi domain event da khai bao **event type** chua?
             (private / public / notification / ECST) -> quyet dinh cach man refresh (§4.4.13)
    - R-107: co use case nao lam viec tren **Transaction** chua?
             → domain da khai bao states + transitions + compensation chua? (§4.4.16)
             Chua co states → STOP, khong tu ve badge/stepper.
    - R-109/110/111: moi KPI/chart da gan **source class** chua?
             (Projection | Calculation | Analytics | Reference Data) (§4.4.17)
             Analytics chua co comparison dimension → gap.
    - R-110: moi formula da chot **convention** (lam tron, day-count, thieu du lieu) chua? (§4.4.20)
    - R-112: moi dropdown da xac dinh la **reference data** hay entity chua? (§4.4.17)
    - V-06: aggregate co **version** de sinh ra state `Conflict` khong? (§14)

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

    --- §SELF-2b: DDD-NODE TRACE (bat buoc - §36A.2) ---
    [ ] Moi KPI/chart co Source class: Projection | Calculation | Analytics | Reference Data
    [ ] Analytics item co comparison dimension (benchmark / peer / prior period / target)
    [ ] Moi gia tri la DTO field - KHONG co phep tinh trong template
    [ ] Row key = business id (Entity) hoac composite value key (VO), khong phai synthetic id
    [ ] Moi amount field co currency + scale; khong toFixed quyet dinh lam tron
    [ ] Vung "lich su"/timeline trace toi public domain event stream (khong phai DB change log)
    [ ] Moi status/stepper trace toi Transaction lifecycle da khai bao (states + transitions)
    [ ] Co state STALE + as-of neu nguon la event notification / ECST
    [ ] Co state CONFLICT neu aggregate co version field
    [ ] Moi Command co Result hien thi hoac state REFRESHING

    --- §SELF-2c: ANTI-INVENTION GATE (§36A.3) ---
    [ ] Moi concept quan trong co evidence status: VERIFIED | DERIVED | FINANCIAL_REFERENCE | MOCK | UNVERIFIED | DOMAIN_GAP
    [ ] Khong entity nao sinh chi vi UI can mot field (INV-1)
    [ ] Khong state/enum nao lay tu mockup hoac tu <option> cua HTML (INV-2)
    [ ] Financial concept tren man KHONG tu dong thanh Entity (INV-3) - trace ve R-101..R-112 hoac gap
    [ ] Khong cong thuc nao tu bia; moi so tren man la DTO field (INV-4)
    [ ] Mockup hien co = presentation artifact, KHONG phai domain evidence (INV-2)
    [ ] Moi gap da bao: DOMAIN_GAP | FINANCIAL_GAP | PROPOSAL - khong lap bang phong doan
    [ ] Confidence man da ghi HIGH | MEDIUM | LOW; LOW thi KHONG goi la canonical
    [ ] Man co financial semantics: da cross-check uk-damodaran (SECONDARY)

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
    [ ] F4: Cot/KPI tu tinh trong template (khong phai DTO field) -> P0 FAIL [§4.4.18]
    [ ] F5: Amount thieu currency, hoac toFixed quyet dinh lam tron -> P0 FAIL [§4.4.20]
    [ ] D1: Command khong co Result va khong co REFRESHING -> P0 FAIL [§4.4.11]
    [ ] D2: Vung "lich su"/timeline khong trace toi public domain event stream -> P0 FAIL [§4.4.14]
    [ ] D3: Status/stepper label khong co trong Transaction lifecycle da khai bao -> P0 FAIL [§4.4.16]
    [ ] D4: Analytics/chart khong co comparison dimension -> P1 FAIL [§4.4.17]
    [ ] D5: Man doc du lieu ma khong co as-of timestamp khi nguon la notification/ECST -> P1 FAIL [§4.4.13]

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
| AUTH-06 | **Cấm duplicate documentation.** Một sự thật (rule · mapping · danh sách · count) chỉ có **một** nơi canonical. Không viết bản thứ hai ở file khác "cho dễ đọc" — **mở rộng nơi canonical** thay vì nhân bản. Cần trích dẫn → dùng **pointer + ID**, không copy nội dung. | M |
| AUTH-07 | Đổi phạm vi rule (Vue ↔ SPA) → ghi vào Conflict Register §A7. | M |
| AUTH-08 | `uk-design` là **design/presentation authority** (§3.1 tầng 3) — **KHÔNG phải domain authority**. Không định nghĩa lại Entity · VO · Enum · Business Rule · Calculation · Bounded Context; không tự quyết BC/domain. Phán quyết thuộc `investment-architecture` hoặc user. | M |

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
| SCR-003 | ⚠️ **2026-10-04 (đã chốt):** danh sách prefix cũ `HOM PFL SEC ORD TAX ACC ANL SET APA CAS CFN DAT FRM GOV SYS TSX UID` là **design intent**, không khớp runtime. **Prefix chuẩn = 12 prefix runtime** lấy từ `view/_registry/programs.json`: `apar cbm cf cfo data demo form func gov home sbiz sys` (**62 program**, mỗi `path` kết thúc `/a`). **12 context không có prefix runtime nào**: `ACC ANL CAS CFN FRM ORD PFL SEC SET TAX TSX UID`. ⚠️ **Hai đơn vị đo**: registry có **62 program**, nhưng runtime có **81 `getModel()` screen id** (= 62 + 19 sub-section `APAR004_B` `DATA002/003/004/006_B` `DEMO001_B…O`) — đừng so chéo. ✅ `APA`↔`apar` mapping **đã xác nhận** (doc i18n key `APAR001_*` + runtime `getModel('APAR001_A')`); `DAT`↔`data` và `HOM`↔`home` **UNVERIFIED**. **Màn mới: chọn prefix theo `programs.json`.** | M |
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

**Read states** (mỗi vùng dữ liệu):

| State | Khi nào | Bắt buộc hiển thị |
|---|---|---|
| `INITIAL` | trước lần query đầu | skeleton (không spinner trần — §2.1) |
| `LOADING` | đang query | skeleton theo vùng |
| `LOADED` | có data | nội dung + as-of nếu là read-side |
| `EMPTY` | query trả 0 dòng | message có domain meaning + gợi ý điều hướng |
| `PARTIAL` | 1 vùng lỗi, vùng khác OK | đánh dấu đúng vùng lỗi, **không** làm cả màn trắng |
| `STALE` | dữ liệu cũ hơn yêu cầu freshness | **as-of timestamp** + nhãn cũ. Nguồn: R-106 event type = notification/ECST → §4.4.13 |
| `REFRESHING` | sau Command, đang re-query | giữ nội dung cũ + affordance đang tải. Nguồn: §4.4.11 |
| `CONFLICT` | version lệch (409 / stale write) | message + 2 lựa chọn: tải lại hoặc ghi đè có cảnh báo. Nguồn: V-06 / R-107 |
| `ERROR` | query/command fail | message + **retry button** |

- `STALE` **không** phải `ERROR`: data vẫn đúng, chỉ cũ. Giữ data + gắn as-of.
- `REFRESHING` **không** phải `LOADING`: đã có data để hiện.
- `CONFLICT` là bắt buộc khi aggregate có version field (V-06). Không có state này trên màn write
  ⇒ màn sẽ **ghi đè mất** thay đổi của người khác.

**Command flow:** `Idle → Running → Completed → Result`
- `Result` **bắt buộc** hiển thị (payload của command, hoặc dữ liệu sau `REFRESHING`) — §4.4.11.
- Command bị reject (vi phạm business rule) → `Running → Rejected` + message, **không** im lặng.
- `Running` ≠ `disabled` (R-ix-04).

**Suy ra state từ R-node:** mỗi state phải trace tới 1 trong: UI-state-machine hiện có ·
Command response · Query empty/error · **Transaction state machine (R-107)** · event-type consistency
(R-106). State nào không truy được nguồn → **bịa → xoá**.

---

## 15. MOCK DATA CONSISTENCY

Mock không có nghĩa là dữ liệu tùy ý. Tất cả mock screen phải dùng cùng domain universe. IDs nhất quán xuyên màn.

---

## 16. READ POLICY

## READ FIRST

```
.claude/LAW.md
```

## DDD — đọc CÓ ĐỊNH CHỈ, không đọc cả thư mục

| Khi nào | Đọc đúng file này | Không đọc |
|---|---|---|
| Cần quyết định Entity/VO/BC/Service/Event/Transaction/Policy/Projection | `.claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md` — **node R-101…R-112** (đọc tới node cần dùng, dừng) | `reference/*.md` |
| Cần **ý do** sau một rule DDD (vì sao aggregate nhỏ, vì sao VO, vì sao event) | `archive/docs/ddd/reference/{05-tactical-model,06-events-commands-queries,07-logic-placement,09-architecture}.md` — **1 file cho 1 câu hỏi** | cả 12 file |
| Cần decision flow end-to-end của domain (không phải screen) | `archive/docs/ddd/DOMAIN-DESIGN-FRAMEWORK.md` §Step 1–9 | `book_full_text.md` · `*.pdf` |
| Cần kiểm tra 1 model đúng chưa | `archive/docs/ddd/reference/12-validation.md` (V-01…V-12) | — |

**Cấm:** đọc `archive/docs/ddd/book_full_text.md` hoặc `*.pdf` khi thiết kế màn.
Đó là bản sao có bản quyền, 340 trang, và **không có khái niệm Screen** (README §giới hạn).
Mọi rule `Screen ...` đã ở §4.4 với provenance rồi — **không cần mở sách để design màn**.

## Nguồn domain đã có sẵn — đọc khi màn nằm trong BC đã map

| File | Có gì | Dùng khi nào |
|---|---|---|
| `skills/uk-doc/damodaran-input-formula-bc-map.md` | BC-1…BC-15 (Cost of Capital, Capital Structure, Firm/Equity Valuation, Options, Real Options, Risk & Beta, Credit Risk, Duration, Dividend Policy, Private Firm) + input taxonomy + formula chains + VAS-vs-IFRS divergence | Màn thuộc valuation domain và cần biết **input nào thuộc BC nào** để đặt filter/context đúng chỗ |

> ⚠️ Đây là **output nghiên cứu của `uk-doc`**, KHÔNG phải SoT. Nó cho bạn **ngữ cảnh phân bố** để
> đặt câu hỏi đúng; **không** dùng nó để quyết định R-101…R-112. Quyết định đó thuộc
> `DDD-DECISION-FRAMEWORK.md` + `investment-architecture`.

## READ WHEN NEEDED (chọn đúng section)

> ⚠️ **2026-10-04:** phần split file chưa hoàn tất. `RULES.md` ≡ **`SKILL.md` §7** (đã hợp nhất).
> Nhiều dòng dưới đây là **tên section chuẩn hoá**, chưa tồn tại dưới dạng file riêng —
> nội dung của chúng **đã nằm trong `SKILL.md`**. Cột "Thực tế" là nơi đọc thật.
> Đừng săn file không tồn tại; đừng tạo file mới chỉ để lấp chỗ trống (§20).

| Section chuẩn hoá | File? | Đọc thật ở đâu |
|---|---|---|
| `RULES.md` | ⚠️ chưa có | `SKILL.md` **§7** |
| `design/layout-grid-density.md` | ⚠️ chưa có | §7 §A2 `GRID` · `DENS` · §A2.1 · §23 `LINT-R*` |
| `design/spatial-relational.md` | ⚠️ chưa có | §7 §A2 `REL` · `SPACE` · §12 |
| `design/visual-system.md` | ⚠️ chưa có | §7 §A2 `HIER` · `FIN` · `CHART` · §A2.1.2 |
| `design/principles.md` | ⚠️ chưa có | §7 §A2 `SIMP` · `COMPLEXITY` · §4.1–4.3 |
| `design/accessibility.md` | ⚠️ chưa có | §7 §A2 `A11Y` · §24 §36A/§36B |
| `screen/architecture.md` | ⚠️ chưa có | §8 (S1–S12 · role · SPEC template) |
| `screen/table.md` | ⚠️ chưa có | §7 §A4 `IMP-03`/`IMP-15`/`R-comp-*` · §A2.1 Step 5 |
| `screen/dashboard.md` | ⚠️ chưa có | §8 S1/S2 · §11 PATTERN-001/002 · §7 §A2 `SPACE-012`, `CHART-*` |
| `screen/form.md` | ✅ **có** | `screen/form.md` |
| `screen/patterns.md` | ⚠️ chưa có | §11 PATTERN-001…010 |
| `screen/navigation.md` | ⚠️ chưa có | §7 §A3 `NAV-*` · §18 · §A11 `FA-*` |
| `implementation/patterns.md` | ⚠️ chưa có | §7 §A4 `IMP-11…13` (`R-fin-L-0x`) |
| `implementation/ui-stack.md` | ⚠️ chưa có | §7 §A4 `IMP-01…10` · §2.1 5-layer |
| `implementation/interaction.md` | ⚠️ chưa có | §7 §A2 `A11Y` · §A4 `R-ix-*` · §A5 `RESP-*` |
| `implementation/commands.md` | ⚠️ chưa có | §39 (bên dưới) |
| `responsive/viewport.md` | ⚠️ chưa có | §A2.1 Step 1 · §A5 `RESP-*` |
| `responsive/responsive-rules.md` | ⚠️ chưa có | §7 §A5 `RESP-001…007` |
| `qa/audit.md` | ⚠️ chưa có | §23 LINT · §24 · §25 5-layer |
| `qa/review.md` | ⚠️ chưa có | §7 §A6 `QA-01…08` · §24 |
| `qa/testing.md` | ⚠️ chưa có | §7 §A6 `QA-03` · §17 STOP CONDITION |
| `workflow/discovery.md` | ⚠️ chưa có | §5.1 Step 1–2 · §3 AUTH-DDD |
| `workflow/design.md` | ⚠️ chưa có | §18 `/fn-ui` · §5.1 Step 6 |
| `workflow/implementation.md` | ⚠️ chưa có | §18 `/fn-fix` · §2.0 (mock trước) |
| `workflow/review.md` | ⚠️ chưa có | §18 `/fn-audit` · §7 §A6 |

> `AGENTS.md` và `fn-router.md` còn trỏ tới `implementation/{ui-stack,patterns,interaction}.md`,
> `screen/dashboard.md`, `screen/navigation.md`, `RULES.md`. **Tất cả đều chưa tồn tại dưới dạng file.**
> Nội dung đã ở `SKILL.md` theo bảng trên. Đây là hạn chế đã biết, không phải SoT — không được
> suy ra rằng skill đã được split.

## DO NOT READ unless dependency

```
toàn bộ investment-architecture · toàn bộ screens · toàn bộ skill · archive · backend · database · docs
archive/docs/ddd/book_full_text.md · archive/docs/ddd/*.pdf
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
AND §36A.2 DDD-Node Trace (R-101…R-112) = 11/11 ✅
AND §36A.3 Anti-Invention Gate (INV-1…INV-6) = 9/9 ✅
AND §36B Canonical Standard (HOM-001 quality) = 13/13 ✅
AND §36D I18N Compliance = 5/5 ✅
AND LINT-D* = 0 P0 ✅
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

### `/fn-main`

Main analysis (S1 Decision / S2 Analytical). Đọc: §8 (S-type) · §11 `PATTERN-001`/`PATTERN-002` ·
§7 §A2 `SPACE-012` (dashboard order) · `CHART-001…005` · `TABLE-FIRST-001` · §12 RELATIONAL PATTERN.
> `screen/dashboard.md` **chưa tồn tại** — nội dung nằm ở các section trên (xem §16).

### `/fn-set`

SET master-detail: xem [`screen/form.md`](./screen/form.md)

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
             + R-node trace R-101…R-112 recorded (§5.1 Step 1 GATE · AUTH-DDD)
APPLICATION → Use Cases · Request DTO · Result DTO identified
             + Command trả về payload gì (nếu không → REFRESHING) — §4.4.11
SCREEN     → Purpose · Architecture · Every item mapped · Tables · Columns · Rows · Inputs · Filters · Buttons · Modals · Charts · KPIs
             + mỗi KPI/chart có Source class + comparison dimension nếu Analytics — §4.4.17
STATE      → Initial · Loading · Loaded · Empty · Processing · Success · Error
             + Stale · Refreshing · Conflict (§14)
DATA       → Mock consistent · IDs consistent · Lineage traceable
             + VO row dùng composite key, không synthetic id — §4.4.19
             + amount có currency + scale — §4.4.20
UX         → Navigation meaningful · Interaction meaningful · A11y considered
UI         → Layout · Grid · Density · Visual hierarchy · Responsive · Visual QA
FINAL      → No orphan UI · No fake action · No unexplained metric
             + No value computed in screen — §4.4.18
             + No fabricated timeline / state label — §4.4.14 · §4.4.16
§36A       → §36A Domain Traceability = 12/12 ✅
           → §36A.2 DDD-Node Trace = 11/11 ✅
           → §36A.3 Anti-Invention Gate = 9/9 ✅
§36B       → §36B Canonical Standard (HOM-001 quality) = 13/13 ✅
§36D       → §36D I18N Compliance = 5/5 ✅
RATIO      → §A2.1 Canonical Ratio = 10/10 ✅
LINT-D     → LINT-D* = 0 P0 ✅
```

**Không có màn nào DONE nếu §36B FAIL, RATIO FAIL, §36A.2 FAIL, §36A.3 FAIL, hoặc LINT-D* có P0.**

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
| F4 | Cột/KPI tự tính trong template — không phải DTO field | P0 |
| F5 | Amount thiếu currency, hoặc `toFixed` quyết định làm tròn nghiệp vụ | P0 |

### DDD Traceability (LINT-D*) — theo `DDD-DECISION-FRAMEWORK.md` R-node

| ID | Signal | Sev |
|---|---|---|
| D1 | Command không có `Result` hiển thị và không có state `REFRESHING` | P0 |
| D2 | Vùng "lịch sử"/timeline không trace tới **public domain event stream** (lấy từ DB change log) | P0 |
| D3 | Status/stepper chứa nhãn nằm ngoài **Transaction lifecycle đã khai báo** (R-107) | P0 |
| D4 | KPI/chart phân loại `Analytics Result` nhưng không có **comparison dimension** (R-111) | P1 |
| D5 | Màn đọc dữ liệu mà không có **as-of** khi nguồn là event notification / ECST (R-106, V-08) | P1 |
| D6 | KPI/chart thiếu **Source class** trong `domain/design.md` §6.1 (R-109/110/111/112) | P0 |
| D7 | Màn write không có state `CONFLICT` trong khi aggregate có version field (V-06) | P1 |
| D8 | Filter/search/sort gắn write path thay vì query DTO | P0 |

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

**§36A.2 — DDD-node trace (bổ sung 2026-10-04, theo §4.4):**

```
[ ] Mỗi KPI/chart ghi **Source class** ∈ {Projection | Calculation | Analytics | Reference Data} (R-109/110/111/112)
[ ] Mỗi Analytics item có **comparison dimension** (benchmark / peer / prior period / target) — R-111
[ ] Không có giá trị nào được tính trong template; mọi số là DTO field — §4.4.18
[ ] Row key là business id (Entity) hoặc composite value key (VO), không phải synthetic id — §4.4.19
[ ] Mọi amount field mang currency + scale; không `toFixed` quyết định làm tròn — §4.4.20
[ ] Mọi "lịch sử / timeline" trace tới **public domain event stream**, không phải DB change log — §4.4.14
[ ] Mọi status/stepper trace tới **Transaction lifecycle đã khai báo** (states + transitions) — R-107 / §4.4.16
[ ] Có state `STALE` + as-of nếu nguồn là event notification/ECST — §4.4.13
[ ] Có state `CONFLICT` nếu aggregate có version field — V-06
[ ] Mọi Command có **Result** hiển thị hoặc `REFRESHING` — §4.4.11
[ ] Mỗi thuật ngữ trong màn = 1 nghĩa; 2 màn khác BC được phép dùng cùng từ khác nghĩa — §4.4.21
```

**§36A.3 — Anti-invention gate (bổ sung 2026-10-04, theo §3.2):**

```
[ ] Mỗi concept quan trọng có evidence status ∈ {VERIFIED, DERIVED, FINANCIAL_REFERENCE,
    MOCK, UNVERIFIED, DOMAIN_GAP} — không có concept nào để trống — §3.2
[ ] Không entity nào được tạo chỉ vì UI cần một field — INV-1
[ ] Không state/enum nào lấy từ mockup hoặc từ option của HTML — INV-2
[ ] Financial concept trên màn (WACC/beta/DSO/CAGR/…) KHÔNG tự động thành Entity — INV-3
    → phải trace về R-101…R-112 đã có, hoặc đánh FINANCIAL_REFERENCE / DOMAIN_GAP
[ ] Không công thức nào tự bịa; số trên màn đều là DTO field — INV-4 + §4.4.18
[ ] Mockup hiện có được coi là presentation artifact, KHÔNG phải domain evidence — INV-2
[ ] Mọi gap đã được báo (DOMAIN_GAP / FINANCIAL_GAP / PROPOSAL), không lấp bằng phỏng đoán — §3.2
[ ] Confidence màn đã ghi HIGH/MEDIUM/LOW; LOW thì không gọi là canonical — §3.2
[ ] Nếu màn có financial semantics: đã cross-check với uk-damodaran (SECONDARY) — §3.1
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
[ ] Không fake UI: mọi element trace được ≥1 trong DTO / UC / Rule / State — không card trang trí, không KPI không nguồn, không button không use case (§36A)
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

**DDD-NODE CHECK (them vao VONG 3):**
[ ] Moi khai niem domain da co decision node R-101…R-112 (xem §5.1 Step 1 GATE)
[ ] Khong co khai niem tren man hinh ma chua qua node nao
[ ] Traceability table (Concept | Node | Rule Applied | Result | Rationale) co trong entity/design.md

---

#### STEP 2 - DOMAIN AUDIT

[ ] Da audit entity: hien co vs can thiet = MISSING list
[ ] Da audit domain event: hien co vs can thiet = MISSING list
[ ] Da audit service: hien co vs can thiet = MISSING list
[ ] Da gap analysis: Entity nao chua co? Event nao chua co? Service nao chua co?
[ ] Da ghi ro MISSING list

**GATE Step 2:** [ ] Audit xong + MISSING list ro -> Step 2 = DONE.
[ ] 2b SCREEN-SIDE GAP CHECK xong: R-106 event type · R-107 lifecycle · R-109/110/111 source class · R-110 convention · R-112 reference data · V-06 version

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

**§SELF-2b: DDD-NODE TRACE (§36A.2)**
[ ] Moi KPI/chart co Source class: Projection | Calculation | Analytics | Reference Data
[ ] Analytics item co comparison dimension (benchmark / peer / prior period / target)
[ ] Moi gia tri la DTO field - KHONG tinh trong template
[ ] Row key = business id (Entity) hoac composite value key (VO), khong synthetic id
[ ] Moi amount co currency + scale; khong toFixed quyet dinh lam tron
[ ] Vung "lich su"/timeline trace toi public domain event stream
[ ] Moi status/stepper trace toi Transaction lifecycle da khai bao
[ ] Co state STALE + as-of neu nguon la notification/ECST
[ ] Co state CONFLICT neu aggregate co version field
[ ] Moi Command co Result hien thi hoac REFRESHING

**§SELF-2c: ANTI-INVENTION GATE (§36A.3)**
[ ] Moi concept quan trong co evidence status: VERIFIED | DERIVED | FINANCIAL_REFERENCE | MOCK | UNVERIFIED | DOMAIN_GAP
[ ] Khong entity nao sinh chi vi UI can mot field (INV-1)
[ ] Khong state/enum nao lay tu mockup hoac tu <option> cua HTML (INV-2)
[ ] Financial concept tren man KHONG tu dong thanh Entity (INV-3) - trace ve R-101..R-112 hoac gap
[ ] Khong cong thuc nao tu bia; moi so tren man la DTO field (INV-4)
[ ] Mockup hien co = presentation artifact, KHONG phai domain evidence (INV-2)
[ ] Moi gap da bao: DOMAIN_GAP | FINANCIAL_GAP | PROPOSAL - khong lap bang phong doan
[ ] Confidence man da ghi HIGH | MEDIUM | LOW; LOW thi KHONG goi la canonical
[ ] Man co financial semantics: da cross-check uk-damodaran (SECONDARY)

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
| F4 | Cot/KPI la DTO field | Tu tinh trong template |
| F5 | Amount co currency + scale | thieu currency / toFixed lam tron |
| D1 | Command co Result hoac REFRESHING ||im|
| D2 | Timeline trace public event stream | Lay tu DB change log |
| D3 | Status/stepper theo Transaction lifecycle | Label tu che |
| D4 | Analytics co comparison dimension | Khong co |
| D6 | KPI/chart co Source class | §6.1 khong ghi |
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

#### DDD-NODE CHECK (audit DDD trace)
[ ] Moi khai niem co decision node R-101…R-112; khong co khai niem "mua" tren man
[ ] R-106: moi event da khai bao event type (private/public/notification/ECST)?
[ ] R-107: moi Transaction da khai bao states + transitions + compensation? (neu co man ghi su)
[ ] R-109/110/111: moi KPI/chart da gan Source class? Analytics da co comparison dimension?
[ ] R-112: moi dropdown da khai bao la Reference Data hay entity?
[ ] V-06: aggregate co version → man write phai co state `Conflict`?
[ ] Khong co gia tri tinh trong template; khong co state label tu che

#### ALGO CHECK (truoc khi viet HTML)
[ ] Moi service method = 1 ALGO-XXX file
[ ] ALGO co: Input - Output - Algorithm - Edge cases - Invariants
[ ] design.md co Service Algorithm Index

#### HTML CHECK (sau khi viet HTML)
[ ] §36A: 0 orphan UI
[ ] §36A.2: 11/11 DDD-node trace
[ ] §36A.3: 9/9 anti-invention gate (evidence status + no fake concept)
[ ] §36B: Canonical standard (13/13)
[ ] §36D: I18N compliance (5/5)
[ ] §SELF-6: 0 P0 FAIL (gồm F4 · F5 · D1 · D2 · D3 · D6)

#### LINT CHECK (truoc khi bao xong)
[ ] L1: Co cau muc dich
[ ] L2: Primary = task
[ ] F1: So co ky/don vi
[ ] F3: fmtNum/fmtMoney
[ ] F4: Moi gia tri la DTO field, khong tinh trong template
[ ] D1: Command co Result hoac REFRESHING
[ ] D2: Timeline tu public event stream, khong DB change log
[ ] D3: Status/stepper theo Transaction lifecycle da khai bao
[ ] R-01: Container padding 24px
[ ] R-02: Section gap 15px
[ ] R-08: Button 36px

---

### §M-3: WORKFLOW COMPLETE GATE

**TRUOC KHI BAO DONE, PHAI DAT TAT CA:**

```
[ ] Step 1 DONE: Domain document day du + 3 vong phan bien + web research
                + DDD-NODE CHECK: moi khai niem co R-101…R-112, traceability table co
[ ] Step 2 DONE: Domain audit xong + MISSING list
                + 2b SCREEN-SIDE GAP CHECK (R-106/R-107/R-109-111/R-112/V-06)
[ ] Step 3 DONE: Tat ca ALGO-XXX files trong domain/service/
[ ] Step 4 DONE: design.md co Service Algorithm Index
[ ] Step 5 DONE: SPEC.md §9 reflect ALGO outputs + command payload declared (§4.4.11)
[ ] Step 6 DONE: HTML viet xong
[ ] Step 7 DONE: §SELF-1 den §SELF-6 = 0 P0 FAIL
              + §SELF-2b DDD-NODE TRACE = 11/11
              + §SELF-2c ANTI-INVENTION GATE = 9/9
              + LINT-D* = 0 P0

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

---

## 39. WORKFLOW ROUTER

> `fn-router.md` §2 trỏ `/uk-design` tới **§39**. Đây là section đó.
> (§28–38 không tồn tại — skill đã hợp nhất hết vào §1–§27. Số 39 được giữ nguyên để không
> phá vỡ `fn-router.md`.)

### 39.1 Chọn workflow theo ý định

| User nói | Workflow | Phạm vi | Dừng ở đâu |
|---|---|---|---|
| «thiết kế màn mới», «thêm màn», «tạo màn» | **`/screen`** | 1 màn: SPEC → HTML mock | **STOP** chờ user duyệt mock (§2.0) |
| «reconstruct group», «thiết kế lại nhóm», «chuẩn hoá cả nhóm» | **`/fn-ui`** | cả group: domain → screen arch → từng màn → consistency → QA | STOP + báo cáo |
| «sửa màn», «fix bug», «refactor màn», «nút sai chỗ», «CSS lệch» | **`/fn-fix`** | surgical, scope-locked 1 màn | STOP sau verify |
| «audit màn», «xem màn», «check màn» | **`/fn-audit`** | **read-only** mặc định (QA-01) | **STOP** — chỉ fix khi user nói "fix" |
| «cấu hình», «master-detail», «màn SET» | **`/fn-set`** | `screen/form.md` | STOP |
| «màn phân tích», «dashboard», «main analysis» | **`/fn-main`** | §8 S1/S2 + PATTERN-001/002 + CHART-* | STOP |
| «audit toàn hệ thống» | ⚠️ chỉ khi user **nói rõ** | full sweep | STOP |

### 39.2 Bắt buộc đọc trước khi chọn workflow

| Bước | Đọc | Nếu thiếu |
|---|---|---|
| 0 | `.claude/LAW.md` | không có → dừng |
| 1 | Màn đích: `SPEC.md` · `{ctx-nnn}.html` · `domain/design.md` · `entity/design.md` | `/fn-fix` + `/fn-audit` chạy được với code hiện có; `/screen` mới thì **dừng** |
| 2 | `.claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md` — node R-101…R-112 | chỉ khi `/fn-audit` hoặc `/fn-fix` chạm DDD trace |
| 3 | §16 READ POLICY — chọn **đúng 1 section** | — |

### 39.3 Ranh giới workflow (đừng trộn)

| Workflow | KHÔNG được chạy |
|---|---|
| `/fn-fix` | domain discovery · 3-round research · audit màn khác · đụng màn không liên quan |
| `/fn-audit` | tự sửa (trừ khi user nói "fix") · đọc full project |
| `/fn-ui` | tự định nghĩa domain (hỏi `investment-architecture`) |
| `/screen` | viết Vue/TS/API **trước khi** user duyệt mock (§2.0) |

### 39.4 Khi UI cần business meaning mà chưa rõ

`uk-design` **dừng** và handoff ngược lên — không tự bịa (AUTH-05, §4.4.1):

```
UI cần nghĩa nghiệp vụ chưa rõ
   → investment-architecture  (domain · entity · rule · calculation)
   → uk-business              (nếu cần research + artifact uk-business)
   → quay lại uk-design
```

| Triệu chứng trên màn | Handoff vì |
|---|---|
| Không biết field này là Entity hay VO | R-103 chưa quyết |
| KPI này là Projection / Calculation / Analytics? | R-109/110/111 chưa quyết |
| Chart không rõ so sánh với cái gì | R-111 thiếu comparison dimension |
| Muốn vẽ stepper nhưng không biết state hợp lệ | R-107 chưa khai báo lifecycle |
| Muốn có vùng "lịch sử" nhưng không rõ event nào đã phát | R-106 chưa khai báo event stream |
| Muốn refresh tự động khi có thay đổi | R-108 — đây là Policy, không phải screen |
| Màn phức tạp, chưa biết giữ hay bỏ phần nào | §4.4.23 essential vs accidental |
| Metric tài chính trên màn chưa rõ nghĩa | `uk-damodaran` (SECONDARY) → rồi về `investment-architecture` |

**Trả kết quả về đúng trạng thái, không trả "design cho xong":**

| Tình huống | Status phải ghi | Hành động |
|---|---|---|
| Domain có, financial nghĩa rõ | `VERIFIED` / `DERIVED` | design bình thường |
| Financial có trong theory, application chưa có model | `FINANCIAL_GAP` | `uk-damodaran` giải thích; **do not assume equivalence** |
| Màn cần concept, architecture chưa định nghĩa | `DOMAIN_GAP` | báo gap + owner; **DO NOT INVENT** |
| Chỉ là prototype placeholder | `MOCK` | được phép, nhưng **không** trình bày như domain truth |
| `uk-design` muốn đề xuất domain concept | `PROPOSAL` | label **PROPOSAL**, kèm *DOMAIN DECISION REQUIRED* — không tự tạo entity |
