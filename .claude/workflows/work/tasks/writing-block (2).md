# MASTER TASK — FINORA DOMAIN-AWARE VUE.JS SKILL ARCHITECTURE RESTRUCTURING, EXECUTION RELIABILITY & VERIFICATION

**Project:** `C:\Users\PC\Documents\AI_project\uk_financial_app`

**Primary scope:** `.claude/` — skills, skill resources, domain-aware execution rules, workflow integration, and supporting documentation.

**Protected directory:** `C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

**Technology target:** Actual Vue.js application architecture and existing Vue.js prototypes.

**Business-domain requirement:** Strict separation between Investment Portfolio Management and Corporate Financial Management.

**Execution mode:** Evidence-driven, sequential, minimal duplication, no competing parallel agents, explicit approval before implementation.

---

# 1. MISSION

Audit, redesign, restructure, and validate the Finora Claude Code skill system so that it supports the project's actual Vue.js architecture, respects financial-domain boundaries, selects the correct skills for each task, and guides Claude Code toward reliable, independently verifiable results.

The objective is not to create more skills or rewrite all existing instructions indiscriminately.

The objective is to establish a **minimal, coherent, domain-aware skill system** that:

1. Understands the actual Vue.js implementation conventions used by Finora.
2. Distinguishes Investment Portfolio Management from Corporate Financial Management before domain-sensitive execution.
3. Selects the appropriate technical skill, domain knowledge, and workflow for the requested task.
4. Reuses authoritative project artifacts instead of reconstructing requirements unnecessarily.
5. Preserves existing domain knowledge, design standards, screen specifications, and valid historical evidence.
6. Prevents obsolete HTML-only assumptions from corrupting Vue.js implementation.
7. Prevents skills from inventing business rules, DTO fields, APIs, database structures, financial calculations, or UI behavior.
8. Verifies functional interactions, visual consistency, localization, and domain correctness to the extent supported by the environment.
9. Avoids unnecessary repeated reading, conflicting instructions, uncontrolled skill dependencies, and excessive context consumption.
10. Reports actual results, uncertainties, failures, and untested behavior without fabricated PASS/DONE claims.

The redesigned system must make correct execution easier and incorrect execution harder.

**Do not consider the task complete merely because skill files have been reorganized.** Acceptance depends on the quality of the resulting architecture, correct domain routing, valid skill discovery, and the verification evidence available.

---

# 2. ABSOLUTE SCOPE AND SAFETY BOUNDARIES

## 2.1. Authorized modification scope

All modifications must remain within:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\`

You may inspect other repository files in read-only mode when necessary to understand the actual Vue.js implementation, build tools, component architecture, localization, tests, and runtime behavior.

You must not modify:

- Vue.js application source files outside `.claude/`.
- TypeScript, JavaScript, Python, HTML, CSS, or application components outside `.claude/`.
- Package manifests, application configuration, build settings, or dependencies.
- Tests, databases, or other application assets outside `.claude/`.
- Application runtime behavior.

This task restructures instructions and skills. It does not authorize implementing application fixes.

If a skill requires a future application fix, document the required change and the appropriate implementation procedure. Do not implement the fix during this task.

## 2.2. Absolutely protected directory

Protected path:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

The entire subtree is immutable. It contains important financial-domain research, screen specifications, and Vue.js prototypes.

You must not:

- Modify, create, delete, rename, move, overwrite, archive, or reorganize anything inside it.
- Change its files or metadata.
- Write logs, indexes, manifests, reports, backups, or generated artifacts into it.
- Run formatters, cleanup scripts, generators, migrations, or bulk operations that might affect it.
- Replace its contents with newly generated or supposedly cleaner alternatives.
- Assume its artifacts are disposable because they do not match the proposed skill architecture.

Read-only inspection is permitted when necessary to establish the actual project conventions and authoritative domain requirements.

All new records and skill resources must be stored outside this subtree.

If an operation cannot guarantee the boundary, do not execute it.

Where safely possible, establish and compare before-and-after file inventories and hashes. If full verification is unavailable, report the exact limitation rather than claiming that the directory is unchanged.

## 2.3. Protect existing work

Before any implementation:

- Inspect Git status using read-only commands.
- Identify existing user modifications.
- Preserve uncommitted work.
- Do not reset, clean, commit, or rewrite Git history.
- Do not overwrite existing reports without explicit authorization.
- Do not delete or rename artifacts merely because a replacement exists.
- Do not assume that a file is unused simply because it is not referenced by an obvious index.

If the approved action risks damaging existing work, stop and request clarification.

## 2.4. Sequential execution

Use one coordinated execution flow.

Do not delegate competing agents to independently redesign or modify the same skills, workflows, or references.

Perform analysis, architecture design, implementation, and verification in controlled sequence. Independent read-only checks may be used only when they do not create conflicting work or violate tool constraints.

---

# 3. MANDATORY DOMAIN ARCHITECTURE

## 3.1. Domain A — Investment Portfolio Management

This domain concerns investment portfolios and their investment-related activities, according to the actual authoritative project artifacts.

Potential capabilities include:

- Portfolio management and portfolio composition.
- Securities, holdings/positions, transactions, orders, and investment accounts where defined.
- Portfolio valuation and investment performance.
- Asset allocation and investment risk analysis.
- Investment-related analytics and financial metrics.
- Investment-specific calculations, DTOs, entities, data structures, and workflows.

These are conceptual examples, not permission to invent missing capabilities. Actual supported functionality must be established from the project's domain artifacts and approved specifications.

## 3.2. Domain B — Corporate Financial Management

This domain concerns corporate financial position, operating performance, financial planning, and corporate financial analysis according to the actual authoritative project artifacts.

Potential capabilities include:

- Corporate financial accounts and financial statements.
- Revenue, expenses, assets, liabilities, and working capital where defined.
- Corporate cash-flow management and forecasting.
- Corporate financial analysis and financial modeling.
- Corporate-finance metrics and calculations.
- Corporate-specific DTOs, entities, data structures, and workflows.

These are conceptual examples. Do not implement a capability merely because it appears in this list.

## 3.3. Mandatory separation

Treat these as two distinct business domains, not as interchangeable screens within one universal financial-management model.

Do not merge or substitute their:

- Domain entities.
- Business terminology.
- DTOs and data contracts.
- Algorithms and calculations.
- Financial metrics and definitions.
- Workflow rules.
- Data ownership.
- Validation criteria.
- Business assumptions.

Similar terminology does not prove that two concepts are semantically identical.

For example, the word "account" may refer to different concepts in investment and corporate financial contexts. Determine its meaning from the authoritative domain artifacts instead of guessing.

Likewise, do not reuse an investment performance calculation in corporate financial analysis, or a corporate accounting calculation in investment portfolio analytics, unless the relevant authoritative sources explicitly support that reuse.

## 3.4. Shared capabilities are allowed, shared assumptions are not

The architecture may reuse technical capabilities across both domains, including:

- Vue.js component implementation.
- TypeScript conventions.
- Shared UI components.
- Routing and navigation mechanisms.
- Localization infrastructure.
- Layout and design tokens.
- Generic tables, filters, forms, dialogs, and drawers.
- Testing and verification methods.

However, a shared technical skill must consume the correct domain-specific requirements, data contracts, and behavior.

Do not create two copies of every technical skill simply because there are two domains.

Do not merge domain-specific skills into one generic financial skill if doing so makes activation, source selection, or business behavior ambiguous.

Use explicit domain-specific subskills, resources, or workflow branches only when evidence shows that they are necessary.

## 3.5. Mandatory domain classification before domain-sensitive execution

Before implementing or modifying a financial screen, feature, calculation, or workflow:

1. Identify the requested screen or feature.
2. Determine the relevant domain.
3. Locate the authoritative domain artifacts and approved screen specification.
4. Identify relevant DTOs, algorithms, calculations, entities, terminology, and dependencies.
5. Determine which technical skills and domain-specific instructions apply.
6. Confirm that the planned work respects the domain boundary.
7. Identify missing or contradictory evidence.
8. Proceed only when the necessary requirements are sufficiently established.

Possible classification results:

- `INVESTMENT_PORTFOLIO_MANAGEMENT`
- `CORPORATE_FINANCIAL_MANAGEMENT`
- `SHARED_TECHNICAL_CAPABILITY`
- `CROSS_DOMAIN_WITH_EVIDENCE`
- `UNKNOWN`
- `DOMAIN_GAP`

Do not classify a task solely from a filename, screen identifier, navigation label, or familiar financial term.

Use `CROSS_DOMAIN_WITH_EVIDENCE` only when authoritative artifacts establish a legitimate cross-domain dependency.

For ambiguous domain ownership, report the ambiguity and request clarification when necessary. Do not silently select a domain or invent a model.

A purely technical task that does not affect domain behavior may bypass domain classification, but its scope must remain explicit.

---

# 4. PHASE A — READ-ONLY PROJECT BASELINE

Do not modify files during this phase.

## 4.1. Inspect the current repository state

Establish:

- Git status and pre-existing user modifications.
- Current `.claude/` structure.
- Existing skills, resources, workflows, commands, agents, rules, indexes, and registries.
- Existing diagnostic and migration records.
- References between instructions and skill resources.
- Existing conventions for naming, file organization, and documentation.

Inspect only what is needed to build a reliable baseline. Avoid reading every file indiscriminately.

## 4.2. Establish the actual Vue.js architecture

Inspect relevant application files outside `.claude/` in read-only mode.

Determine, where verifiable:

- Vue version.
- JavaScript or TypeScript usage.
- Single-file component conventions.
- Component naming and file organization.
- Props, emits, events, and state management.
- Router and navigation mechanisms.
- Parent-child component boundaries.
- Tab and nested-tab implementation patterns.
- Dialog, modal, drawer, picker, and filter patterns.
- Shared components and layout structure.
- CSS organization, design tokens, and responsive behavior.
- Localization architecture and translation-key conventions.
- Loading, empty, error, and validation states.
- DTO and data-model boundaries.
- API and mock-data boundaries.
- Available linting, type checking, testing, build, and browser-rendering mechanisms.

Do not assume a particular library or framework convention without evidence.

Distinguish:

- `VERIFIED`: directly established by a reliable artifact or executed check.
- `SUPPORTED`: backed by relevant evidence but not fully confirmed.
- `HYPOTHESIS`: plausible interpretation requiring validation.
- `UNKNOWN`: insufficient evidence.

Do not convert a convention observed in one prototype into a universal rule without examining its scope and authority.

## 4.3. Inspect representative protected prototypes

Use read-only inspection of selected files in `.claude/screens/`.

Choose representative examples of:

- Investment Portfolio Management.
- Corporate Financial Management.
- Shared layout and navigation.
- Tables and financial metrics.
- Filters and search.
- Tabs and nested tabs.
- Forms and validation.
- Modals, dialogs, drawers, and pickers.
- Loading, empty, and error states.
- English and Vietnamese localization.

Inspect enough examples to identify actual conventions and meaningful inconsistencies. Do not read every file without a clear purpose.

Separate three things:

1. What the prototype actually contains.
2. What the prototype appears to do.
3. Whether the implementation is correct according to authoritative requirements.

A prototype is evidence of an existing implementation, not automatic proof of domain or architectural correctness.

## 4.4. Establish the protected-directory baseline

Where safely possible, record a read-only inventory and hashes for the protected subtree.

Do not write baseline artifacts inside that subtree.

If reliable inventory or hashing cannot be performed without risk, explain the limitation and avoid destructive operations.

---

# 5. PHASE B — RECONSTRUCT CLAUDE CODE SKILL DISCOVERY

Inspect the actual installed Claude Code conventions and existing project configuration.

Verify:

- Supported skill file format.
- Skill directory and resource conventions.
- Frontmatter requirements.
- Description and activation behavior.
- Resource-loading behavior.
- Supported references and relative paths.
- How skills are discovered.
- How skills are invoked or selected.
- How workflows reference skills.
- Which project instructions are actually active.
- Which historical documents are merely stored records.
- Whether any automation or orchestration mechanism is genuinely configured.

Do not assume that:

- Every Markdown file is automatically loaded.
- Every skill file is discoverable.
- A skill reference automatically invokes the referenced skill.
- A skill is active because its name appears in an index.
- A workflow runs because documentation describes it.
- Custom project conventions are built-in Claude Code capabilities.

Clearly distinguish actual platform behavior from Finora-specific conventions.

Do not invent frontmatter fields, hooks, invocation syntax, runtime behavior, or configuration options.

---

# 6. PHASE C — AUDIT THE EXISTING SKILLS

Inspect the current skills and their dependencies before proposing changes.

For each relevant skill, establish:

- Path and identity.
- Actual responsibility.
- Supported tasks.
- Activation criteria.
- Non-applicability conditions.
- Required inputs.
- Expected outputs.
- Referenced resources.
- Dependencies on other skills and workflows.
- Vue.js compatibility.
- Domain scope.
- Design and localization dependencies.
- Verification requirements.
- Duplicate or conflicting responsibilities.
- Evidence of actual use, where available.
- Recommended disposition.

Use these dispositions:

- `KEEP`
- `REVISE`
- `CONSOLIDATE`
- `SPLIT`
- `RETIRE_CANDIDATE`
- `DELETE_CANDIDATE`
- `VERIFY_FIRST`
- `NO_ACTION`

A recommendation is not authorization to delete a file.

## 6.1. Identify obsolete HTML-only assumptions

Identify skills that:

- Generate standalone HTML when Vue.js implementation is required.
- Treat HTML prototypes as final production implementations.
- Rebuild navigation independently of the actual application.
- Introduce duplicate buttons, tabs, navigation, or controls.
- Ignore component boundaries.
- Use undocumented components or nonexistent dependencies.
- Mix business calculations and presentation without respecting the actual architecture.
- Use inconsistent or unsafe TypeScript patterns.
- Ignore established naming conventions.
- Hardcode localized text when the project requires translation keys.
- Treat mock data as real financial data.
- Invent APIs, DTO fields, domain rules, or calculations.
- Claim success from file existence rather than behavior.
- Require unnecessary rereading or repeated analysis.
- Encourage overlapping or conflicting skill execution.

Do not ban HTML categorically. Retain HTML-specific skills where they serve a legitimate static prototype, documentation, or explicitly requested HTML output.

## 6.2. Identify domain-boundary failures

Specifically inspect whether existing skills or workflows:

- Mix investment and corporate-finance concepts.
- Use the same DTO or calculation without evidence of equivalence.
- Route both domains into one generic financial workflow.
- Select source artifacts based on filename alone.
- Reconstruct business logic from UI appearance.
- Treat domain gaps as permission to invent behavior.
- Fail to distinguish shared technical components from shared business rules.
- Omit domain-specific acceptance criteria.
- Lose domain knowledge when skills are merged or retired.

Document actual examples and affected files where evidence supports them.

---

# 7. PHASE D — DESIGN THE TARGET SKILL ARCHITECTURE

Design the smallest maintainable skill architecture that supports the actual project.

Do not create a separate skill for every topic. Do not force unrelated responsibilities into a single universal skill.

Consider these capability areas as candidates, not mandatory separate skills.

## 7.1. Shared technical capabilities

Potential responsibilities:

- Vue.js implementation and architecture integration.
- TypeScript conventions.
- Shared component reuse.
- Screen interaction implementation.
- Navigation and state transitions.
- Localization mechanics.
- Design-system alignment.
- Static, functional, and visual verification.

Consolidate these where activation, inputs, outputs, and acceptance criteria genuinely align.

## 7.2. Investment Portfolio Management capabilities

Domain-specific instructions may be required for:

- Investment screen implementation.
- Portfolio and security concepts.
- Investment-specific DTOs and calculations.
- Investment analytics and validation.
- Investment-domain terminology and workflows.

Use only capabilities supported by authoritative project artifacts.

## 7.3. Corporate Financial Management capabilities

Domain-specific instructions may be required for:

- Corporate financial screens.
- Corporate financial statements and cash-flow concepts.
- Corporate-specific DTOs and calculations.
- Corporate financial analysis and modeling.
- Corporate-domain terminology and workflows.

Use only capabilities supported by authoritative project artifacts.

## 7.4. Shared financial concepts

A concept may be shared only when its meaning, inputs, outputs, and calculation semantics are supported by the relevant authoritative sources.

When two domains use similar concepts differently, preserve the distinction explicitly.

## 7.5. Keep responsibilities clear

Every retained skill must have:

- One clear primary responsibility.
- Unambiguous activation criteria.
- Explicit non-applicability conditions.
- Defined inputs and outputs.
- Identified authority sources.
- A concrete execution procedure.
- Verification criteria.
- Failure handling.
- Clear dependencies and handoff expectations.

Avoid unnecessary routing frameworks, registries, nested hierarchies, duplicated rules, and documentation about documentation.

## 7.6. Separate universal rules from specialized knowledge

Keep distinct:

1. Global operating constraints.
2. Shared technical conventions.
3. Domain-specific knowledge.
4. Design standards.
5. Workflow orchestration.
6. Skill-specific procedures.
7. Acceptance criteria.
8. Historical and diagnostic records.

Do not duplicate global constraints across every skill.

Do not load large financial-domain or design references indiscriminately when a precise conditional reference is sufficient.

Preserve important knowledge even when reducing duplication.

---

# 8. PHASE E — DEFINE DOMAIN-AWARE SKILL CONTRACTS

Every retained or redesigned skill must have a concise operational contract.

## 8.1. Required contract fields

Each skill must define, as applicable:

**Purpose:** The concrete task it supports.

**Activation:** When it should be selected.

**Non-applicability:** When it must not be used.

**Domain scope:** Investment Portfolio Management, Corporate Financial Management, shared technical capability, or explicitly evidenced cross-domain work.

**Inputs:** The specifications, domain artifacts, components, DTOs, algorithms, and conventions it needs.

**Authority:** Which artifacts determine requirements, architecture, terminology, and calculations.

**Execution:** The recommended sequence of operations.

**Outputs:** Permitted deliverables and their locations.

**Verification:** How to assess the result independently.

**Failure handling:** What to do when evidence is missing, contradictory, stale, or inaccessible.

**Handoff:** Which outputs and unresolved issues the next stage needs.

Keep contracts concise. Do not create long boilerplate sections when a short, precise statement is sufficient.

## 8.2. Source authority and traceability

For domain-sensitive work, determine the authority order from actual project architecture and established conventions.

Do not invent a universal source hierarchy that conflicts with existing authoritative artifacts.

Where the project already distinguishes domain architecture, financial references, design standards, screen specifications, DTOs, and algorithms, preserve those roles.

At minimum, distinguish:

- Business-domain authority.
- Approved screen requirements.
- Technical architecture and implementation conventions.
- Design-system authority.
- DTO and algorithm evidence.
- Reference material.
- Mock or unverified information.

A mock implementation must not override an authoritative business rule.

A visual prototype must not silently redefine a domain model.

A general financial reference must not automatically override project-specific approved requirements.

When sources conflict, report the conflict and resolve it through the established authority process rather than silently choosing the most convenient source.

## 8.3. Do not reconstruct completed upstream work unnecessarily

A skill should reuse existing authoritative artifacts when they are accessible and valid.

Repeat research only when:

- A required artifact is missing.
- Its validity or freshness is uncertain.
- A material contradiction has been found.
- An upstream dependency has changed.
- The current task reveals a genuine gap.

When a required input cannot be found, report the gap instead of inventing a replacement.

---

# 9. PHASE F — VUE.JS EXECUTION RELIABILITY

The skill system must guide Claude Code according to the actual implementation conventions established in Phase A.

## 9.1. Architecture and component integration

Skills must direct Claude Code to:

- Inspect existing components before creating replacements.
- Reuse components only when their responsibilities fit.
- Preserve parent-child boundaries.
- Use actual routing and state-management mechanisms.
- Follow established file-naming and component conventions.
- Integrate screens into the real navigation architecture.
- Avoid adding arbitrary global controls to make a screen appear functional.
- Avoid unnecessary abstractions and duplicate components.
- Keep presentation and financial business logic within the project's established boundaries.

Do not assume every screen requires a new component or every interaction requires a new abstraction.

## 9.2. TypeScript and data integrity

Follow the project's actual typing requirements.

Where explicit typing is required, cover:

- Props and emitted events.
- Reactive state.
- Function parameters and return values.
- DTOs and domain-facing structures.
- Mock data.
- Event handlers.
- Form state.
- Validation results.

Do not introduce unsafe typing, suppress compiler errors, or fabricate data structures to bypass unresolved requirements.

Do not invent APIs, database schemas, DTO fields, entities, financial formulas, or domain rules.

## 9.3. Navigation and interactions

Where applicable, verify:

- Navigation reaches the correct destination.
- Active navigation state is correct.
- Tabs actually change visible content.
- Nested tabs maintain valid state.
- Search and filters change displayed results correctly.
- Reset actions restore the intended state.
- Forms validate according to supported requirements.
- Dialogs, modals, drawers, and pickers open and close correctly.
- Cancel and confirmation actions behave appropriately.
- Loading, empty, error, and validation states are handled.
- No duplicate or purposeless controls have been introduced.

Every visible interactive element must have a clear purpose and supported behavior.

Do not claim an interaction works merely because an event handler or button exists.

## 9.4. Localization

Inspect the actual localization implementation and existing key conventions.

Where English and Vietnamese are supported, verify:

- English UI text is genuinely English.
- Vietnamese UI text is natural Vietnamese with correct diacritics and financial terminology.
- Visible strings use the established localization mechanism.
- Translation keys follow the actual project convention.
- Tabs, filters, dialogs, modals, loading, empty, error, and validation messages are covered.
- Duplicate or conflicting translations are avoided.
- Missing translations are reported rather than silently replaced with unrelated text.

Do not invent key formats or glossary exceptions.

## 9.5. Visual and responsive quality

Where supported, verify:

- Page hierarchy and information density.
- Alignment, spacing, and typography.
- Table readability and financial metric formatting.
- Responsive behavior and overflow.
- Navigation and tab consistency.
- Primary-action hierarchy.
- Modal and drawer dimensions.
- Empty and error-state presentation.
- Reuse of approved design tokens and components.

Do not equate CSS declarations or ASCII wireframes with proof of correct rendering.

If browser rendering or screenshot comparison is unavailable, clearly report the limitation.

## 9.6. Financial-domain integrity during implementation

Before implementing financial behavior:

- Identify the domain.
- Locate authoritative requirements.
- Trace displayed values and calculations to supported DTOs, algorithms, or domain rules.
- Preserve the distinction between investment and corporate financial management.
- Identify whether values are verified, derived, reference-only, mock, unverified, or unresolved according to the established project conventions.
- Report unresolved domain gaps.
- Avoid plausible-looking but unsupported calculations.

Do not make a screen appear complete by silently filling gaps with frontend defaults.

---

# 10. PHASE G — INTEGRATE SKILLS WITH STEP-2 THROUGH STEP-6

Inspect the existing STEP-2 through STEP-6 workflows.

Do not redesign all workflows automatically. Change only the parts required to support reliable Vue.js execution and correct domain separation.

For each relevant stage, identify:

- Purpose.
- Required upstream artifacts.
- Domain-classification requirements.
- Applicable skill or skills.
- Expected outputs.
- Acceptance criteria.
- Verification responsibilities.
- Downstream consumers.
- Blocking conditions.
- Unresolved dependencies.

## 10.1. Domain-aware routing

For domain-sensitive implementation, workflow routing must identify the relevant domain before selecting domain-specific instructions.

A shared Vue.js skill may be used by both domains, but its inputs must identify the correct domain artifacts and behavior.

Do not rely on a generic financial skill to decide business semantics implicitly.

Do not assume that a skill automatically invokes another skill unless that behavior is explicitly supported and verified.

Use actual supported mechanisms or explicit workflow instructions.

## 10.2. Artifact inheritance

Where relevant, preserve explicit links to:

- Approved screen specifications.
- Domain architecture and entity research.
- DTO and algorithm references.
- Design standards.
- Vue.js implementation conventions.
- Navigation and interaction requirements.
- Localization requirements.
- Earlier verification findings.

Downstream stages must consume the correct domain-specific artifacts instead of indiscriminately combining all available financial documents.

## 10.3. Stale-artifact handling

When an upstream artifact changes:

1. Identify downstream dependencies.
2. Assess whether the change affects them.
3. Revalidate affected artifacts.
4. Avoid rerunning unrelated stages.
5. Record unresolved impact where dependencies cannot be determined.

Do not silently continue with outdated requirements.

Do not require a complete workflow restart without a reason.

---

# 11. PHASE H — DOMAIN-BOUNDARY REGRESSION PROTECTION

When revising, merging, splitting, or retiring a skill:

1. Inspect its unique domain knowledge.
2. Identify dependent skills and workflows.
3. Determine which domain owns each responsibility.
4. Preserve authoritative source references.
5. Verify that consolidation does not erase domain-specific constraints.
6. Update affected references within the approved scope.
7. Define regression checks for the affected boundary.
8. Retain unresolved artifacts when deletion safety is uncertain.

A shared technical skill must not become a path for unintentionally merging domain-specific behavior.

Do not mark a skill as accepted if its domain ownership, source selection, or cross-domain behavior remains unresolved.

---

# 12. PHASE I — DIAGNOSTIC REPORT AND APPROVAL GATE

After completing the read-only investigation and target-architecture design, prepare the diagnostic report.

Report path:

`.claude/work/diagnostics/vuejs_skill_restructuring_diagnostic.md`

This is the only new diagnostic report permitted before implementation approval.

If the file already exists, do not overwrite it. Report the conflict and present findings in the response.

The report must include:

1. Actual Vue.js technology and architecture baseline.
2. Existing skill inventory and discovery mechanisms.
3. Skill responsibilities and dependencies.
4. Domain-boundary assessment.
5. Existing Investment Portfolio Management skill coverage.
6. Existing Corporate Financial Management skill coverage.
7. Shared technical capabilities.
8. Obsolete HTML-only assumptions.
9. Duplicate or conflicting instructions.
10. Missing Vue.js and domain-aware capabilities.
11. Workflow and artifact-inheritance gaps.
12. Proposed target architecture.
13. File-by-file change plan.
14. Skills to keep, revise, consolidate, split, retire, or potentially delete.
15. Source-authority and domain-routing decisions.
16. Risks and dependencies.
17. Acceptance criteria and validation methods.
18. Unknowns and limitations.
19. Staged implementation plan.

Do not modify existing skills, move files, rename directories, rewrite instructions, or delete artifacts during this phase.

### Mandatory approval gate

Present the findings and proposed implementation plan to the user.

Wait for explicit approval before implementing the redesigned skill system.

If the user does not approve, do not proceed with modifications.

Approval applies only to the scope actually approved. Any material expansion of scope requires renewed approval.

---

# 13. PHASE J — IMPLEMENT THE APPROVED RESTRUCTURING

After approval, execute the approved plan in small, controlled batches.

For each batch:

1. Record the initial state of affected files.
2. Reconfirm the approved action and its dependencies.
3. Verify all write targets are inside `.claude/` and outside `.claude/screens/`.
4. Modify the smallest practical set of files.
5. Preserve unique knowledge and required history.
6. Update affected references.
7. Validate syntax, metadata, paths, and discoverability.
8. Check domain routing and domain-specific source selection.
9. Run appropriate safe static checks.
10. Update existing migration and verification records where applicable.
11. Continue only when the batch satisfies its acceptance criteria.

If an unexpected dependency, domain conflict, protected-path risk, or material scope change appears, stop the affected batch.

## 13.1. Minimal-change requirement

Do not create a new skill simply because a topic exists.

Create or split a skill only when its activation conditions, responsibility, inputs, outputs, or verification method justify it.

Consolidate skills only when their responsibilities and domain boundaries are compatible.

Retain distinct domain-specific instructions when merging would blur business semantics or make skill selection ambiguous.

## 13.2. Retirement and deletion

Before retiring or deleting an artifact:

- Inspect its unique content.
- Check known references and discovery mechanisms.
- Preserve required history.
- Verify that its essential responsibilities are covered by an approved replacement.
- Verify that the change does not remove domain-specific knowledge.
- Record the reason for the action.

If deletion safety is uncertain, retain the artifact and mark it `DELETE_CANDIDATE` or `UNRESOLVED`.

---

# 14. PHASE K — VALIDATE SKILL DISCOVERY AND EXECUTION

Validation must go beyond checking whether files exist.

## 14.1. Structural validation

Check:

- Skill paths and supported file formats.
- Metadata and activation descriptions.
- Referenced resources.
- Relative links.
- Input/output contracts.
- Conflicting instructions.
- References to retired skills.
- Compatibility with actual Claude Code discovery conventions.
- Domain declarations and domain-specific resource references.
- Workflow dependencies.

Distinguish static discoverability from observed skill invocation.

## 14.2. Representative domain-aware scenarios

Select representative scenarios from the actual project. Do not modify protected prototypes to demonstrate them.

At minimum, assess the following scenarios where suitable source artifacts exist:

**Scenario A — Investment Portfolio Management**

Use an existing investment-related specification and its authoritative domain artifacts. Check domain classification, source selection, DTO/calculation traceability, Vue.js integration requirements, and acceptance criteria.

**Scenario B — Corporate Financial Management**

Use an existing corporate-finance specification and its authoritative domain artifacts. Check the same categories independently without reusing investment-specific assumptions.

**Scenario C — Shared Vue.js capability**

Evaluate a genuinely shared capability used by both domains, where such a case exists. Verify that technical reuse does not merge business rules or data contracts.

**Scenario D — Missing or ambiguous domain information**

Assess whether the skill identifies missing or contradictory evidence and reports `UNKNOWN` or `DOMAIN_GAP` instead of inventing domain ownership, data, or calculations.

**Scenario E — Interaction reliability**

Use a supported representative case involving navigation, tabs, filters, dialogs, or another existing interaction. Verify that the acceptance criteria address actual visible behavior rather than the mere presence of controls.

**Scenario F — Localization**

Use a supported representative screen to verify English and Vietnamese text, established translation-key conventions, and coverage of relevant interface states.

Do not invent a screen or a domain model solely to complete the checklist. If no suitable artifact exists, report the scenario as `NOT_RUN` or `BLOCKED` with the reason.

## 14.3. Independent acceptance criteria

For each executed scenario, record:

- Required inputs.
- Applicable skills.
- Expected domain classification.
- Authoritative source artifacts.
- Expected outputs.
- Functional and domain-specific acceptance criteria.
- Checks actually performed.
- Evidence obtained.
- Failures and unresolved issues.

Do not claim that a skill was invoked because its file was inspected.

Do not claim that a screen works because the instructions describe the correct behavior.

If a real skill-guided task cannot be executed safely, use `NOT_RUN` or `BLOCKED` rather than inventing a test result.

## 14.4. Verification categories

Distinguish:

- `STATICALLY_VERIFIED`: inspected using reliable static evidence.
- `BEHAVIORALLY_TESTED`: the relevant behavior was actually executed and tested.
- `ACCEPTED`: the applicable acceptance criteria have sufficient supporting evidence.
- `IMPLEMENTED`: the approved change was made.
- `BLOCKED`: a necessary check or change could not proceed.
- `NOT_RUN`: the check was not performed.
- `UNKNOWN`: the status cannot be established.

Do not use these labels interchangeably.

Do not claim successful builds, tests, browser rendering, runtime interactions, or token savings unless supported by actual evidence.

## 14.5. Protect the application boundary

Do not run application-changing commands that modify files outside `.claude/`.

If a meaningful test requires application code changes, document the requirement without performing those changes.

Use read-only or non-mutating verification wherever possible and appropriate.

---

# 15. PHASE L — BEFORE-AND-AFTER ASSESSMENT

Where reliable evidence is available, compare the original and redesigned skill system against the same task requirements.

Evaluate:

- Whether the correct skill is discoverable.
- Whether activation conditions are clear.
- Whether the correct domain is selected.
- Whether authoritative artifacts are selected correctly.
- Whether domain-specific assumptions remain isolated.
- Whether Vue.js conventions are explicit.
- Whether required interactions and localization are addressed.
- Whether acceptance criteria are concrete.
- Whether obsolete HTML assumptions are removed or intentionally retained.
- Whether duplicate instructions and unnecessary rereading are reduced.
- Whether representative execution quality improves.

Do not invent numerical scores, token savings, quality improvements, or success rates.

If token usage was not measured under comparable conditions, report that it was not measured.

If only static instruction quality was assessed, do not claim that actual execution quality improved.

---

# 16. FINAL ACCEPTANCE GATES

The task may be considered accepted only to the extent that the following requirements are supported by evidence:

1. The actual Vue.js implementation conventions have been inspected.
2. Existing skills have been classified by responsibility and discovery behavior.
3. Obsolete or incompatible assumptions have been identified.
4. The approved skill architecture has been implemented.
5. Skill instructions align with the actual Vue.js stack and project conventions.
6. Skill activation conditions, inputs, outputs, and responsibilities are clear.
7. Investment Portfolio Management and Corporate Financial Management have explicit, distinct boundaries.
8. Domain-sensitive skills declare their domain scope and required source artifacts.
9. Shared technical skills preserve domain-specific inputs, outputs, and behavior.
10. Domain classification occurs before domain-sensitive execution.
11. Financial calculations and DTOs remain traceable to authoritative artifacts where those artifacts exist.
12. Ambiguous domain ownership is reported rather than guessed.
13. Workflow routing and artifact inheritance preserve domain boundaries.
14. Localization and interaction verification requirements are explicit.
15. Conflicting instructions and known dependencies have been resolved or documented.
16. Retired instructions are no longer treated as active through known discovery mechanisms, where verifiable.
17. Representative scenarios cover both domains to the extent safely feasible.
18. Static inspection is not misrepresented as behavioral testing.
19. No unverified improvements or token savings are claimed.
20. No application code or configuration outside `.claude/` has been modified.
21. `.claude/screens/` remains unchanged to the extent verified.
22. Remaining blockers, unknowns, and untested behavior are documented.

If any requirement cannot be verified, report its actual status. Do not claim unconditional acceptance.

---

# 17. FINAL REPORT AND RECORD KEEPING

Use the existing records under:

`.claude/architecture_refactor/`

Reuse existing records where applicable. Do not create redundant documentation merely to satisfy this prompt.

The diagnostic report specified in Phase I must be created only before implementation approval. After approval, update existing migration and verification records when available rather than creating multiple overlapping reports.

The final report must state:

- Actual Vue.js architecture and conventions discovered.
- Main deficiencies in the original skill system.
- Final skill architecture and its rationale.
- Which skills were retained, revised, consolidated, split, retired, or deleted.
- Exact files changed and the purpose of each material change.
- Domain separation decisions and enforcement mechanisms.
- How Investment Portfolio Management is distinguished from Corporate Financial Management.
- Which technical capabilities are shared and why.
- How domain-specific artifacts are selected.
- Which workflow and artifact dependencies were repaired.
- Which discovery mechanisms were verified.
- Which representative scenarios were executed.
- Which checks were static and which were behavioral.
- Whether token usage was actually measured.
- What improved according to evidence.
- What remains unresolved.
- Whether the protected directory was verified unchanged.
- Any action that was blocked or not run.

Use evidence-based status labels. Do not use `PASS`, `DONE`, or `ACCEPTED` merely because an agent reports completion.

---

# 18. START NOW — EXECUTION ORDER

Follow this order without skipping approval gates:

1. Inspect Git status and existing `.claude/` structure in read-only mode.
2. Establish the protected-directory baseline where safely possible.
3. Inspect the actual Vue.js architecture outside `.claude/` without modifying it.
4. Inspect representative protected prototypes in read-only mode.
5. Reconstruct the actual skill-discovery and invocation mechanisms.
6. Audit existing skills, resources, references, and STEP-2 through STEP-6 dependencies.
7. Identify obsolete HTML assumptions, duplicated responsibilities, domain-boundary failures, and missing capabilities.
8. Design the minimal domain-aware skill architecture.
9. Define source authority, domain classification, skill selection, and acceptance criteria.
10. Prepare the diagnostic report and file-by-file implementation plan.
11. Present findings and stop for explicit approval.
12. After approval, implement the approved changes in controlled batches.
13. Validate skill structure, discovery, references, and workflow dependencies.
14. Run safe representative checks for both business domains and shared technical capabilities.
15. Assess domain-boundary regression risks and actual execution reliability.
16. Verify the scope boundaries and protected-directory integrity to the extent possible.
17. Deliver the final evidence-based report.

**FINAL PRINCIPLE**

Build the skill system around Finora's actual Vue.js architecture and authoritative domain artifacts.

Keep Investment Portfolio Management and Corporate Financial Management distinct at the business-rule, data-contract, calculation, terminology, workflow, and acceptance-criteria levels.

Reuse technical capabilities where appropriate without merging financial assumptions.

Make skill selection and execution predictable, keep the architecture minimal, preserve valuable existing knowledge, protect the prototype directory, and claim success only when independently verifiable evidence supports it.
