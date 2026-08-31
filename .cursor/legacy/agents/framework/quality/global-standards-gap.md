# So sánh Screen Agent vs chuẩn quốc tế (2024–2026)

> Đối chiếu framework `.claude/skills/agents/` với mô hình agent phổ biến và chuẩn kỹ thuật phần mềm (code format, test).  
> Mục tiêu: biết **đã mạnh ở đâu**, **còn thiếu gì** so với thực hành tốt trên thế giới.
>
> **Snapshot 2026-06, trước khi merge `.cursor/` → `.claude/` (2026-07-15).** Các dòng nhắc tới
> "Cursor conventions" / `.mdc` mô tả cơ chế đã bỏ (rules `.mdc` gộp thẳng vào `CLAUDE.md` liên
> quan) — giữ nguyên làm lịch sử đánh giá, không phản ánh cấu trúc hiện tại.

---

## 1. Tổng quan — điểm số tương đối

| Hạng mục | Agent financial-app | Chuẩn thế giới (SWE-agent, enterprise) | Gap |
|----------|-------------|----------------------------------------|-----|
| **Quy trình & governance** | ⭐⭐⭐⭐⭐ | Phase gate, human-in-loop, delivery gate | — |
| **Traceability (BA→code→test)** | ⭐⭐⭐⭐⭐ | TM catalog D1–D6, baseline+predict | {ScreenId} catalog đủ 42 TM |
| **Domain-aware docs** | ⭐⭐⭐⭐⭐ | risk/test matrix, FE/BE map | 1 màn `ready` |
| **Agent meta (sync/delivery)** | ⭐⭐⭐⭐⭐ | S1–S13 sync, user-only delivery | `.claude/skills/agents/` + AGENTS.md |
| **Cursor conventions** | ⭐⭐⭐⭐ | Rules .mdc, Skills, AGENTS.md open standard | File-scoped rules mới thêm |
| **Code style enforcement** | ⭐⭐⭐ | `.mdc` globs Java/Vue + code-style-rules | Spotless/ESLint CI chưa gắn phase |
| **Test pyramid** | ⭐⭐⭐ | Unit doc; catalog-first; `test{ScreenId}` Gradle | E2E Playwright chưa có |
| **API contract formal** | ⭐⭐ | OpenAPI / Pact | **Trung bình** |
| **Agent evals (meta)** | ⭐ | Golden tasks, regression agent | **Lớn** — chưa `.claude/skills/agents/framework/evals/` |
| **Cross-tool portability** | ⭐⭐⭐⭐ | AGENTS.md + portable `framework/` | Nested AGENTS per package — optional |

**Verdict (2026-06):** Process + governance + traceability = **class A**. Cấu trúc `.claude/skills/agents/` + `AGENTS.md` = **align chuẩn Cursor 2025–2026**. Engineering automation (E2E CI, evals, BA JSON Schema) = **class B** — roadmap P1–P4.

---

## 1b. Chuẩn Cursor / AGENTS.md (2025–2026)

| Chuẩn thế giới | Agent financial-app | Trạng thái |
|----------------|-------------|------------|
| `AGENTS.md` repo root (Linux Foundation AAIF) | ✅ `AGENTS.md` | Done |
| `.cursor/rules/*.mdc` + globs | ✅ gate + java + vue | Done |
| `.claude/skills/*/SKILL.md` + frontmatter | ✅ 4 phase skills | Done |
| Rules < 50 lines, one concern | ✅ gate ~45 lines | Done |
| Skills < 500 lines, progressive disclosure | ✅ + framework docs | Done |
| kebab-case portable paths | ✅ framework docs renamed | Done |
| Screen skill override | ✅ `screens/{id}/skills/` extends global | Done |
| Nested `AGENTS.md` monorepo | ⚠️ optional | P3 |

---

## 2. So với các loại agent trên thế giới

### 2.1 SWE-agent / Devin / Cursor Agent (coding agents)

| Họ có | Agent financial-app | Đánh giá |
|-------|-------------|----------|
| Chạy test trong loop | ✅ `./gradlew test{ScreenId}` bắt buộc | **Ngang** |
| Đọc codebase rồi sửa | ✅ workflow + coder-map | **Vượt** (map sâu hơn) |
| Không có domain gate | ✅ GATE + Phase 0 | **Vượt** |
| Benchmark (SWE-bench) | ❌ | **Thiếu** — chưa có bộ task vàng |
| Git branch / PR template | ⚠️ manual | **Thiếu** |
| Max diff / rollback | ⚠️ surgical rule only | **Thiếu** metric |

### 2.2 CrewAI / LangGraph / AutoGen (multi-agent orchestration)

| Họ có | Agent financial-app | Đánh giá |
|-------|-------------|----------|
| Role rõ (BA, Coder, Review) | ✅ skills + phase | **Ngang** |
| State machine | ✅ standard-fix-process | **Ngang** |
| Structured handoff | ⚠️ markdown free-form | **Thiếu** schema BA |
| Checkpoint / resume | ❌ | **Thiếu** |
| Tool registry typed | ⚠️ implicit (Gradle, grep) | **Thiếu** |

### 2.3 Enterprise QA agents (Testim, mabl, BDD pipelines)

| Họ có | Agent financial-app | Đánh giá |
|-------|-------------|----------|
| Gherkin / Cucumber | ⚠️ Given/When/Then trong BA only | **Thiếu** file `.feature` |
| Playwright E2E CI | ❌ TM manual | **Thiếu** |
| Visual regression | ❌ | **Thiếu** |
| Test case ID trace | ✅ TM-xx, Risk ID | **Vượt** (cho domain bug) |
| Exploratory matrix | ✅ test-matrix OP→TM | **Vượt** |

---

## 3. Định dạng code — gap vs chuẩn thế giới

### 3.1 Java (Google Java Style / Oracle / Spotless)

| Chuẩn | Agent hiện tại | Gap |
|-------|----------------|-----|
| Formatter cố định (Spotless, google-java-format) | "Match surrounding code" | Không rule bắt chạy formatter |
| Import order, line length | Không nêu | Agent có thể diff style lệch |
| Javadoc public API | Chỉ "comment JP nghiệp vụ" | Không phân biệt Javadoc vs inline |
| `@Override`, nullability | Không nêu | Optional enhancement |
| Conventional Commits | User rule only | Không trong agent doc |

**Khuyến nghị:** [code-style-rules.md](./quality/code-style-rules.md) — minimal, khớp repo hiện tại.

### 3.2 TypeScript / Vue (ESLint + Prettier + Vue style guide)

| Chuẩn | Agent hiện tại | Gap |
|-------|----------------|-----|
| ESLint / Prettier trước commit | Không trong phase Coder | FE fix không verify lint |
| Composition API convention | Không doc | Agent đoán pattern |
| Vuex action naming | fe-map có, không style rule | Nhỏ |

### 3.3 Diff discipline (OpenAI / Anthropic coding best practice)

| Chuẩn | Agent hiện tại |
|-------|----------------|
| Minimal diff | ✅ surgical fix |
| No drive-by refactor | ✅ cấm rewrite |
| Max files changed | ⚠️ BA scope list — không giới hạn số file |
| No unrelated formatting | ✅ review checklist |

**Agent financial-app mạnh ở diff discipline** — ngang chuẩn industry prompt.

---

## 4. Test case — gap vs mô hình thế giới

### 4.1 Testing pyramid (Mike Cohn / Google SWE Book)

```
        / E2E \          ← Agent: TM manual only
       / Integr. \       ← Agent: ❌ chưa có layer
      /   Unit    \      ← Agent: ✅ JUnit + AssertJ
     /  Contract   \     ← Agent: ❌ no OpenAPI/Pact
```

| Tầng | Chuẩn thế giới | Agent financial-app | Priority bổ sung |
|------|----------------|-------------|------------------|
| **Unit** | AAA, catalog D1–D6, baseline+predict | ✅ agent doc; Java Phase 4 only | Catalog {ScreenId} chưa đủ TM |
| **Integration** | @Embedded DB, Testcontainers, WS test | ❌ | P2 |
| **Contract** | Pact, OpenAPI diff | ❌ | P3 — DTO JSON snapshot |
| **E2E** | Playwright, Cypress in CI | ❌ manual TM | P2 — 1 flow critical/screen |
| **Mutation** | PIT / Stryker | ❌ | P4 |

### 4.2 BDD / ISTQB

| Chuẩn | Agent financial-app |
|-------|-------------|
| Test case ID | ✅ TM-xx |
| Preconditions / steps / expected | ✅ test-matrix columns |
| Gherkin `.feature` executable | ❌ — chỉ markdown |
| Priority / severity | ✅ 🔴🟠🟡 trong TM |
| Traceability matrix (req↔test) | ✅ Risk ID ↔ TM ↔ API |

**Agent mạnh về traceability matrix** — tương đương ISTQB Level 3 traceability, nhưng **chưa executable BDD**.

### 4.3 Naming & structure (xUnit patterns)

| Chuẩn | Agent financial-app | Ví thực tế {ScreenId} |
|-------|-------------|-------------------|
| `shouldExpected_whenCondition` | ✅ skill nêu | `shouldMapAllFdLayoutFields_toNotificationItemShape` |
| Class `*Test` suffix | ✅ | `Api01TreeViewDtoMappingTest` |
| `@DisplayName` / catalog TM trace | ✅ catalog D1–D6 + comment TM | Phase 4 Java optional |
| Arrange-Act-Assert comment | ❌ chưa doc | Code đã làm AAA implicit |
| Test data builder | ⚠️ private helper | `createLayout()` — good |
| Parameterized tests | ❌ | Nhiều key family → nên `@ParameterizedTest` |

### 4.4 Coverage & quality gates

| Chuẩn CI enterprise | Agent financial-app |
|---------------------|-------------|
| JaCoCo ≥ 80% diff coverage | ❌ |
| SonarQube block merge | ❌ trong agent rule |
| Flaky test retry | ❌ |
| Test parallel / shard | Gradle default |

---

## 5. Agent-specific gaps (meta — ít người có)

| Thực hành 2025+ | Mô tả | Agent financial-app |
|-----------------|-------|-------------|
| **Golden task suite** | 10–20 task cố định, chấm agent PASS/FAIL | ❌ |
| **BA JSON Schema** | Output BA validate được | ❌ markdown |
| **Eval metrics** | % GATE bypass, % regression caught | ❌ |
| **Run log template** | Phase, files, tests, TM tick | ⚠️ informal |
| **Versioned rules** | rules v1, changelog | ❌ |

---

## 6. Ưu tiên bổ sung (theo ROI)

| P | Việc | Effort | Impact |
|---|------|--------|--------|
| **P0** | [test-case-philosophy.md](./testing/test-case-philosophy.md) baseline+predict + logic gate | ✅ Done |
| **P0** | [agent-sync-and-delivery.md](./quality/agent-sync-and-delivery.md) | ✅ Done |
| **P0** | [agent-test-case-rule.md](./testing/agent-test-case-rule.md) + [unit-test-vigilance.md](./testing/unit-test-vigilance.md) | ✅ Done |
| **P0b** | **{ScreenId} `test-case-catalog.md` đủ 42 TM** | ✅ Done |
| **P0b** | **Cột `Loại TM` baseline/predict trong test-matrix** | ✅ Done |
| **P0b** | **`test{ScreenId}` trong build.gradle** | ✅ Done |
| **P0b** | [bug-prediction-matrix-rule.md](./testing/bug-prediction-matrix-rule.md) | ✅ Done |
| **P0b** | Màn thứ 2 `ready` (scale proof) | **Chưa** — chờ task/user |
| **P1** | BA output JSON Schema (optional validate) | Trung bình | Structured handoff |
| **P2** | 1 Playwright smoke / màn `ready` (critical OP) | Cao | E2E gap |
| **P2** | DTO JSON snapshot test (golden file) | Trung bình | Contract nhẹ |
| **P3** | OpenAPI fragment per screen API inventory | Trung bình | Enterprise contract |
| **P3** | Agent golden tasks (`.claude/skills/agents/framework/evals/`) | Trung bình | Meta quality |
| **P4** | JaCoCo trên diff, mutation test | Cao | Enterprise CI |

---

## 7. Kết luận cho câu hỏi của bạn

> *So với agent trên thế giới, agent của tôi còn thiếu sót gì về định dạng code và test case?*

**Đã ổn (so với thế giới — process/domain):**

1. Phase 0 gate + BA GATE + **user delivery gate** — hiếm agent open-source làm đủ.
2. **baseline + predict** TM — vượt exploratory matrix thông thường.
3. **Catalog-first test** + logic gate Phase 4 — đúng hướng medical/aerospace traceability (markdown thay vì `@ScreenTm`).
4. risk-matrix + test-matrix + FE/BE map — **domain-first**.
5. Surgical diff + cấm refactor màn ổn — ngang Anthropic/OpenAI coding best practice.

**Còn sót (triển khai & engineering — không phải thiết kế process):**

1. **Chỉ 1 màn `ready`** — chưa chứng minh scale sang QMD005.
2. **Code format CI** — Spotless/ESLint chưa gắn phase Coder (ReadLints only).
3. **Test pyramid** — integration, contract, E2E Playwright chưa có.
4. **Agent evals** — chưa `.claude/skills/agents/framework/evals/` golden tasks.
5. **BA JSON Schema** — handoff vẫn markdown free-form.

**Đã đạt (2026-06 rà soát):**

- `.claude/skills/agents/` cấu trúc portable + `STRUCTURE.md`
- `AGENTS.md` cross-tool entry
- {ScreenId} catalog **42 TM** D1–D6 + cột baseline/predict
- `test{ScreenId}` trong `build.gradle`
- Rules: `screen-agent-gate`, `uk-monorepo-java`, `uk-monorepo-vue`
- Skills: frontmatter + `disable-model-invocation`

**Tóm lại:** **Thiết kế agent = class A.** **Triển khai đa màn + automation CI = class B.** Chưa giao hàng — chờ user review.

---

*Liên quan: [agent-test-case-rule.md](./testing/agent-test-case-rule.md) · [code-style-rules.md](./quality/code-style-rules.md) · [framework-evaluation.md](./quality/framework-evaluation.md)*
