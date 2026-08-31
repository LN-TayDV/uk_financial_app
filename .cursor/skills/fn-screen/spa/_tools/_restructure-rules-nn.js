/**
 * Restructure skills/rules into parent NN-slug / child NN_slug / leaf SKILL.md only.
 * Run after corpus moved out. Archives leftovers already snapshotted.
 */
const fs = require("fs");
const path = require("path");

const rules = path.resolve(__dirname, "../../../rules");

function read(p) {
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
}
function write(p, t) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, t.replace(/\r\n/g, "\n"), "utf8");
}
function rm(p) {
  if (!fs.existsSync(p)) return;
  const st = fs.statSync(p);
  if (st.isDirectory()) fs.rmSync(p, { recursive: true, force: true });
  else fs.unlinkSync(p);
}
function stripFm(t) {
  return t.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, "").trim();
}
function skill(name, title, sections) {
  // sections: [{h, body}] or string body with ## already
  let body;
  if (typeof sections === "string") {
    body = sections.trim();
  } else {
    const toc = sections.map((s, i) => `${i + 1}. [${s.h}](#${slug(s.h)})`).join("\n");
    body =
      `## Mục lục (§1…§${sections.length})\n\n${toc}\n\n` +
      sections
        .map((s, i) => `## §${i + 1} ${s.h}\n\n${s.body.trim()}`)
        .join("\n\n");
  }
  return `---\nname: ${name}\ndescription: >-\n  ${title}. Numbered rules leaf — single SKILL.md.\n---\n\n# ${title}\n\n${body}\n`;
}
function slug(h) {
  return h
    .toLowerCase()
    .replace(/[^a-z0-9àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ\s-]/gi, "")
    .replace(/\s+/g, "-")
    .slice(0, 60);
}
function oneSectionFromFile(filePath, heading) {
  const raw = stripFm(read(filePath));
  if (!raw) return null;
  return { h: heading, body: raw };
}
function mergeFiles(pairs) {
  return pairs
    .map(([fp, h]) => oneSectionFromFile(fp, h))
    .filter(Boolean);
}

const log = [];

function build01() {
  const base = path.join(rules, "01-constitution");
  write(
    path.join(base, "SKILL.md"),
    skill("rules-01-constitution", "01 — Constitution (mục lục tầng)", [
      {
        h: "Phạm vi",
        body: "Tầng hiến định gốc. Mọi điều khoản sống trong folder con `NN_*/SKILL.md` — không file lẻ cạnh SKILL cha.",
      },
      {
        h: "Nhánh con",
        body: [
          "- [`01_final/SKILL.md`](./01_final/SKILL.md) — FINAL constitution",
          "- [`02_recursive-deployment/SKILL.md`](./02_recursive-deployment/SKILL.md) — Recursive **R0–R26**",
          "- [`03_continuous-validation/SKILL.md`](./03_continuous-validation/SKILL.md)",
          "- [`04_generation-and-adr/SKILL.md`](./04_generation-and-adr/SKILL.md) — Generation flow + ADR",
        ].join("\n"),
      },
      {
        h: "Quy ước đánh số",
        body: "Cha `^\\d{2}-…$` · Con `^\\d{2}_…$` · Lá = đúng 1× `SKILL.md`. Layer mới = 11+. Corpus → `fn-screen/`.",
      },
      {
        h: "Liên kết",
        body: "Ops [`../../RULES.md`](../../RULES.md) · Map [`../../MAP.md`](../../MAP.md) · Package [`../../fn-screen/`](../../fn-screen/README.md)",
      },
    ])
  );
  write(
    path.join(base, "01_final/SKILL.md"),
    skill(
      "rules-01-final",
      "01.01 — FINAL Constitution",
      mergeFiles([[path.join(base, "FINAL-CONSTITUTION.md"), "FINAL Constitution"]])
    )
  );
  write(
    path.join(base, "02_recursive-deployment/SKILL.md"),
    skill(
      "rules-01-recursive-deployment",
      "01.02 — Recursive Deployment (R0–R26)",
      mergeFiles([
        [
          path.join(base, "SPA-RECURSIVE-DEPLOYMENT-CONSTITUTION.md"),
          "Recursive Deployment Constitution",
        ],
      ])
    )
  );
  write(
    path.join(base, "03_continuous-validation/SKILL.md"),
    skill(
      "rules-01-continuous-validation",
      "01.03 — Continuous Validation",
      mergeFiles([
        [
          path.join(base, "SPA-FINANCIAL-DASHBOARD-CONTINUOUS-VALIDATION-CONSTITUTION.md"),
          "Continuous Validation Constitution",
        ],
      ])
    )
  );
  write(
    path.join(base, "04_generation-and-adr/SKILL.md"),
    skill(
      "rules-01-generation-and-adr",
      "01.04 — Generation Flow & ADR",
      mergeFiles([
        [path.join(base, "SPA-GENERATION-FLOW.md"), "SPA Generation Flow"],
        [path.join(base, "ADR-FN-SCREEN-PACKAGE-SSOT.md"), "ADR — fn-screen package SSOT"],
        [path.join(base, "ADR-NN-SLUG-LAYERS.md"), "ADR — NN-slug layers"],
        [path.join(base, "FINAL-SKILL-TREE.md"), "Skill tree (after cutover)"],
      ])
    )
  );
  for (const f of [
    "FINAL-CONSTITUTION.md",
    "SPA-RECURSIVE-DEPLOYMENT-CONSTITUTION.md",
    "SPA-FINANCIAL-DASHBOARD-CONTINUOUS-VALIDATION-CONSTITUTION.md",
    "SPA-GENERATION-FLOW.md",
    "ADR-FN-SCREEN-PACKAGE-SSOT.md",
    "ADR-NN-SLUG-LAYERS.md",
    "FINAL-SKILL-TREE.md",
    "README.md",
  ]) {
    rm(path.join(base, f));
  }
  // remove old root SKILL if we overwrote — already wrote
  log.push("01-constitution OK");
}

function thinLayer(layer, title, extraFiles) {
  const base = path.join(rules, layer);
  const parts = mergeFiles([
    [path.join(base, "SKILL.md"), "Layer rules"],
    ...(extraFiles || []).map(([n, h]) => [path.join(base, n), h]),
  ]);
  // If only SKILL existed, keep body without double wrap mess
  const old = stripFm(read(path.join(base, "SKILL.md")));
  write(
    path.join(base, "SKILL.md"),
    skill(`rules-${layer}`, title, parts.length ? parts : [{ h: "Rules", body: old || "(empty)" }])
  );
  rm(path.join(base, "README.md"));
  for (const [n] of extraFiles || []) rm(path.join(base, n));
  log.push(`${layer} thin OK`);
}

function build05() {
  const base = path.join(rules, "05-experience");
  write(
    path.join(base, "SKILL.md"),
    skill("rules-05-experience", "05 — Experience (mục lục)", [
      {
        h: "Nhánh con",
        body: "- [`01_dictionary/SKILL.md`](./01_dictionary/SKILL.md)\n- [`02_user-test/SKILL.md`](./02_user-test/SKILL.md)",
      },
      {
        h: "Liên kết",
        body: "Runtime RI map: `fn-screen/spa/` · Law cha [`../01-constitution/SKILL.md`](../01-constitution/SKILL.md)",
      },
    ])
  );
  write(
    path.join(base, "01_dictionary/SKILL.md"),
    skill(
      "rules-05-dictionary",
      "05.01 — Vietnamese Business Dictionary",
      mergeFiles([[path.join(base, "VIETNAMESE-BUSINESS-DICTIONARY.md"), "Dictionary"]])
    )
  );
  write(
    path.join(base, "02_user-test/SKILL.md"),
    skill(
      "rules-05-user-test",
      "05.02 — Vietnamese User Test",
      mergeFiles([[path.join(base, "SPA-VIETNAMESE-USER-TEST.md"), "User test"]])
    )
  );
  for (const f of [
    "README.md",
    "VIETNAMESE-BUSINESS-DICTIONARY.md",
    "SPA-VIETNAMESE-USER-TEST.md",
  ])
    rm(path.join(base, f));
  log.push("05 OK");
}

function build06() {
  const base = path.join(rules, "06-visual-system");
  write(
    path.join(base, "SKILL.md"),
    skill("rules-06-visual-system", "06 — Visual System (mục lục)", [
      {
        h: "Nhánh con",
        body: "- [`01_jp-visual/SKILL.md`](./01_jp-visual/SKILL.md)",
      },
    ])
  );
  write(
    path.join(base, "01_jp-visual/SKILL.md"),
    skill(
      "rules-06-jp-visual",
      "06.01 — JP Visual System",
      mergeFiles([[path.join(base, "JP-VISUAL-SYSTEM.md"), "JP Visual System"]])
    )
  );
  rm(path.join(base, "JP-VISUAL-SYSTEM.md"));
  rm(path.join(base, "README.md"));
  log.push("06 OK");
}

function build07() {
  const base = path.join(rules, "07-screen-builder");
  const oldSkill = stripFm(read(path.join(base, "SKILL.md")));
  write(
    path.join(base, "SKILL.md"),
    skill("rules-07-screen-builder", "07 — Screen Builder (mục lục)", [
      {
        h: "Nhánh con",
        body: "- [`01_domain-template/SKILL.md`](./01_domain-template/SKILL.md)",
      },
      {
        h: "Rules",
        body: oldSkill || "Gate PASS rồi mới build trong fn-screen/.",
      },
    ])
  );
  write(
    path.join(base, "01_domain-template/SKILL.md"),
    skill(
      "rules-07-domain-template",
      "07.01 — Domain Screen Template",
      mergeFiles([[path.join(base, "DOMAIN-SCREEN-TEMPLATE.md"), "Domain template"]])
    )
  );
  rm(path.join(base, "DOMAIN-SCREEN-TEMPLATE.md"));
  rm(path.join(base, "README.md"));
  log.push("07 OK");
}

function build08() {
  const base = path.join(rules, "08-validation");
  const agentOld = path.join(base, "agent-skills");

  write(
    path.join(base, "SKILL.md"),
    skill("rules-08-validation", "08 — Validation (mục lục)", [
      {
        h: "Nhánh con",
        body: [
          "- [`01_gate/SKILL.md`](./01_gate/SKILL.md)",
          "- [`02_reference-ux/SKILL.md`](./02_reference-ux/SKILL.md)",
          "- [`03_control-grammar/SKILL.md`](./03_control-grammar/SKILL.md)",
          "- [`04_spec-pack/SKILL.md`](./04_spec-pack/SKILL.md)",
          "- [`05_recursive-ux-playbook/SKILL.md`](./05_recursive-ux-playbook/SKILL.md)",
          "- [`06_agent-skills/SKILL.md`](./06_agent-skills/SKILL.md)",
        ].join("\n"),
      },
      {
        h: "Corpus (ngoài rules)",
        body: [
          "- Reviews: `fn-screen/reviews/`",
          "- Registry: `fn-screen/registry/FN-SCREEN-REGISTRY.md`",
          "- Quality: `fn-screen/quality/`",
        ].join("\n"),
      },
    ])
  );

  write(
    path.join(base, "01_gate/SKILL.md"),
    skill(
      "rules-08-gate",
      "08.01 — Constitution Gate (#0–26)",
      mergeFiles([
        [path.join(base, "CONSTITUTION-GATE.md"), "Constitution Gate"],
        [path.join(base, "ACCUMULATION-LOCK.md"), "Accumulation Lock"],
        [path.join(base, "SPA-FINANCIAL-HYPOTHESIS-REGISTER.md"), "Hypothesis Register"],
      ])
    )
  );

  write(
    path.join(base, "02_reference-ux/SKILL.md"),
    skill(
      "rules-08-reference-ux",
      "08.02 — Reference UX & IA",
      mergeFiles([
        [path.join(base, "SPA-REFERENCE-UX.md"), "Reference UX"],
        [path.join(base, "SPA-FOCUS-PATTERN.md"), "Focus Pattern"],
        [path.join(base, "SPA-IA-PLACEMENT.md"), "IA Placement"],
        [path.join(base, "SPA-SCREEN-ROLE-MAP.md"), "Screen Role Map"],
        [path.join(base, "SPA-DASHBOARD-SCREEN-TEMPLATE.md"), "Dashboard Screen Template"],
      ])
    )
  );

  write(
    path.join(base, "03_control-grammar/SKILL.md"),
    skill(
      "rules-08-control-grammar",
      "08.03 — Control Grammar & Time-series",
      mergeFiles([
        [path.join(base, "SPA-CONTROL-GRAMMAR.md"), "Control Grammar"],
        [path.join(base, "SPA-TIME-SERIES-INTERACTION.md"), "Time-series Interaction"],
      ])
    )
  );

  write(
    path.join(base, "04_spec-pack/SKILL.md"),
    skill(
      "rules-08-spec-pack",
      "08.04 — Screen Spec Pack (R26)",
      mergeFiles([
        [path.join(base, "SPA-SCREEN-SPEC-PACK.md"), "Spec Pack R26"],
        [path.join(base, "SPA-SCREEN-COMPONENT-CATALOG.md"), "Component Catalog"],
      ])
    )
  );

  write(
    path.join(base, "05_recursive-ux-playbook/SKILL.md"),
    skill(
      "rules-08-recursive-ux-playbook",
      "08.05 — Recursive UX Playbook",
      mergeFiles([
        [path.join(base, "SPA-RECURSIVE-UX-SKILL.md"), "Recursive UX Playbook"],
        [path.join(base, "_RECURSIVE-DEPTH-5.md"), "Recursive Depth-5"],
      ])
    )
  );

  // agent skills
  write(
    path.join(base, "06_agent-skills/SKILL.md"),
    skill("rules-08-agent-skills", "08.06 — Agent Skills (mục lục)", [
      {
        h: "Nhánh con",
        body: [
          "- [`01_spa-recursive-ux/SKILL.md`](./01_spa-recursive-ux/SKILL.md)",
          "- [`02_generate-screen-doc/SKILL.md`](./02_generate-screen-doc/SKILL.md)",
          "- [`03_generate-screen-content/SKILL.md`](./03_generate-screen-content/SKILL.md)",
          "- [`04_generate-screen-review/SKILL.md`](./04_generate-screen-review/SKILL.md)",
          "- [`05_firde/SKILL.md`](./05_firde/SKILL.md)",
        ].join("\n"),
      },
      {
        h: "Luật",
        body: "Mỗi skill = 1 việc. Không folder top-level dưới `skills/`. Playbook: `../05_recursive-ux-playbook/SKILL.md`.",
      },
    ])
  );

  const mapAgent = [
    ["spa-recursive-ux", "01_spa-recursive-ux", "rules-08-skill-spa-recursive-ux", "SPA Recursive UX"],
    ["generate-screen-doc", "02_generate-screen-doc", "rules-08-skill-generate-doc", "Generate Screen Doc"],
    ["generate-screen-content", "03_generate-screen-content", "rules-08-skill-generate-content", "Generate Screen Content"],
    ["generate-screen-review", "04_generate-screen-review", "rules-08-skill-generate-review", "Generate Screen Review"],
  ];
  for (const [old, neu, name, title] of mapAgent) {
    const src = path.join(agentOld, old, "SKILL.md");
    let body = stripFm(read(src));
    body = body
      .replace(/rules\/08-validation\/SPA-RECURSIVE-UX-SKILL\.md/g, "rules/08-validation/05_recursive-ux-playbook/SKILL.md")
      .replace(/08-validation\/SPA-RECURSIVE-UX-SKILL\.md/g, "08-validation/05_recursive-ux-playbook/SKILL.md")
      .replace(/screen-reviews\//g, "fn-screen/reviews/")
      .replace(/FN-SCREEN-REGISTRY\.md/g, "fn-screen/registry/FN-SCREEN-REGISTRY.md")
      .replace(/SPA-SCREEN-SPEC-PACK\.md/g, "04_spec-pack/SKILL.md")
      .replace(/CONSTITUTION-GATE\.md/g, "01_gate/SKILL.md")
      .replace(/SPA-RECURSIVE-DEPLOYMENT-CONSTITUTION\.md/g, "01-constitution/02_recursive-deployment/SKILL.md");
    write(
      path.join(base, "06_agent-skills", neu, "SKILL.md"),
      skill(name, `08.06 — ${title}`, [{ h: "Skill body", body: body || "(empty)" }])
    );
  }
  // firde merge levels
  {
    const firdeSkill = stripFm(read(path.join(agentOld, "firde", "SKILL.md")));
    const levels = stripFm(read(path.join(agentOld, "firde", "levels.md")));
    write(
      path.join(base, "06_agent-skills/05_firde/SKILL.md"),
      skill("rules-08-skill-firde", "08.06 — FIRDE", [
        { h: "Skill", body: firdeSkill || "Research-before-UI." },
        { h: "Levels", body: levels || "(see fn-screen/research)" },
        {
          h: "Liên kết",
          body: "Memos/corpus: `fn-screen/research/` · Gate: [`../../01_gate/SKILL.md`](../../01_gate/SKILL.md)",
        },
      ])
    );
  }

  // delete old flats + agent-skills dir
  for (const f of [
    "README.md",
    "CONSTITUTION-GATE.md",
    "ACCUMULATION-LOCK.md",
    "SPA-FINANCIAL-HYPOTHESIS-REGISTER.md",
    "SPA-REFERENCE-UX.md",
    "SPA-FOCUS-PATTERN.md",
    "SPA-IA-PLACEMENT.md",
    "SPA-SCREEN-ROLE-MAP.md",
    "SPA-DASHBOARD-SCREEN-TEMPLATE.md",
    "SPA-CONTROL-GRAMMAR.md",
    "SPA-TIME-SERIES-INTERACTION.md",
    "SPA-SCREEN-SPEC-PACK.md",
    "SPA-SCREEN-COMPONENT-CATALOG.md",
    "SPA-RECURSIVE-UX-SKILL.md",
    "_RECURSIVE-DEPTH-5.md",
  ])
    rm(path.join(base, f));
  rm(agentOld);
  log.push("08 OK");
}

function build09() {
  const base = path.join(rules, "09-product-ba");
  const product = path.join(base, "product");
  write(
    path.join(base, "SKILL.md"),
    skill("rules-09-product-ba", "09 — Product BA (mục lục)", [
      {
        h: "Nhánh con",
        body: [
          "- [`01_research-contract/SKILL.md`](./01_research-contract/SKILL.md)",
          "- [`02_product-scope/SKILL.md`](./02_product-scope/SKILL.md)",
          "- [`03_decision-spine/SKILL.md`](./03_decision-spine/SKILL.md)",
          "- [`04_firde-research/SKILL.md`](./04_firde-research/SKILL.md)",
        ].join("\n"),
      },
      {
        h: "Corpus",
        body: "`fn-screen/catalog/` · `fn-screen/mock/` · `fn-screen/research/` — không nằm trong rules/.",
      },
    ])
  );
  write(
    path.join(base, "01_research-contract/SKILL.md"),
    skill(
      "rules-09-research-contract",
      "09.01 — Research First Contract",
      mergeFiles([
        [
          path.join(base, "00-research-first-and-collaboration-contract.md"),
          "Research First",
        ],
      ])
    )
  );
  const scopeFiles = [
    "10-product-scope-boundary.md",
    "11-domain-model.md",
    "12-api-and-events.md",
    "13-nfr-audit-security.md",
    "14-integrations.md",
    "15-r2r-bctc-and-phase2-modules.md",
    "16-data-lineage-and-uat.md",
  ].map((n) => [path.join(product, n), n.replace(/\.md$/, "")]);
  write(
    path.join(base, "02_product-scope/SKILL.md"),
    skill("rules-09-product-scope", "09.02 — Product Scope", mergeFiles(scopeFiles))
  );
  const spineFiles = [
    "17-dinh-vi-decision-analytics.md",
    "18-risk-intelligence-vn-spine.md",
    "19-decision-graph-vn.md",
  ].map((n) => [path.join(product, n), n.replace(/\.md$/, "")]);
  write(
    path.join(base, "03_decision-spine/SKILL.md"),
    skill("rules-09-decision-spine", "09.03 — Decision Spine", mergeFiles(spineFiles))
  );
  write(
    path.join(base, "04_firde-research/SKILL.md"),
    skill("rules-09-firde-research", "09.04 — FIRDE Research (pointer)", [
      {
        h: "SSOT corpus",
        body: "Memos + seeds: [`../../../fn-screen/research/`](../../../fn-screen/research/)",
      },
      {
        h: "Thin skill",
        body: "[`../../08-validation/06_agent-skills/05_firde/SKILL.md`](../../08-validation/06_agent-skills/05_firde/SKILL.md)",
      },
      {
        h: "Gate",
        body: "[`../../08-validation/01_gate/SKILL.md`](../../08-validation/01_gate/SKILL.md) **#0–26** trước UI.",
      },
    ])
  );
  rm(path.join(base, "00-research-first-and-collaboration-contract.md"));
  rm(path.join(base, "README.md"));
  rm(product);
  log.push("09 OK");
}

function build10() {
  const base = path.join(rules, "10-domain");
  const modules = [
    ["HOME", "03_home", "HOME"],
    ["GOV", "04_gov", "GOV"],
    ["DATA", "05_data", "DATA"],
    ["CFO", "06_cfo", "CFO"],
    ["CF", "07_cf", "CF"],
    ["APAR", "08_apar", "APAR"],
    ["FORM", "09_form", "FORM"],
    ["SYS", "10_sys", "SYS"],
  ];
  write(
    path.join(base, "SKILL.md"),
    skill("rules-10-domain", "10 — Domain (mục lục)", [
      {
        h: "Nhánh con",
        body: [
          "- [`01_nguyen-tac/SKILL.md`](./01_nguyen-tac/SKILL.md)",
          "- [`02_time-series-tables/SKILL.md`](./02_time-series-tables/SKILL.md)",
          ...modules.map(([, neu, label]) => `- [\`${neu}/SKILL.md\`](./${neu}/SKILL.md) — ${label}`),
        ].join("\n"),
      },
      {
        h: "Index",
        body: stripFm(read(path.join(base, "FINANCIAL-SCREENS-INDEX.md"))) || "See module children.",
      },
      {
        h: "UI runtime",
        body: "`fn-screen/src/{FIN}/` — Screen Detail · không nhét HTML vào rules/.",
      },
    ])
  );
  write(
    path.join(base, "01_nguyen-tac/SKILL.md"),
    skill(
      "rules-10-nguyen-tac",
      "10.01 — Nguyên tắc chung",
      mergeFiles([[path.join(base, "00-nguyen-tac-chung.md"), "Nguyên tắc chung"]])
    )
  );
  write(
    path.join(base, "02_time-series-tables/SKILL.md"),
    skill(
      "rules-10-time-series-tables",
      "10.02 — Quy tắc bảng time-series",
      mergeFiles([
        [path.join(base, "00-quy-tac-bang-time-series-da-ky.md"), "Time-series tables"],
      ])
    )
  );
  for (const [old, neu, label] of modules) {
    const src = path.join(base, old, "README.md");
    write(
      path.join(base, neu, "SKILL.md"),
      skill(`rules-10-${neu}`, `10 — Domain ${label}`, [
        { h: "Module BA", body: stripFm(read(src)) || `(${label})` },
      ])
    );
    rm(path.join(base, old));
  }
  rm(path.join(base, "TS"));
  for (const f of [
    "README.md",
    "FINANCIAL-SCREENS-INDEX.md",
    "00-nguyen-tac-chung.md",
    "00-quy-tac-bang-time-series-da-ky.md",
  ])
    rm(path.join(base, f));
  log.push("10 OK");
}

function buildRootReadme() {
  write(
    path.join(rules, "README.md"),
    `# rules/ — mục lục cha→con (NN- / NN_)

**Ops:** [\`../RULES.md\`](../RULES.md) · **Map:** [\`../MAP.md\`](../MAP.md) · **Package:** [\`../fn-screen/\`](../fn-screen/README.md)

## Quy ước

| Cấp | Pattern | Ví dụ |
|-----|---------|--------|
| Cha (dưới rules/) | \`^\\\\d{2}-[a-z0-9]+(-[a-z0-9]+)*$\` | \`01-constitution\` |
| Con / cháu | \`^\\\\d{2}_[a-z0-9]+(-[a-z0-9]+)*$\` | \`02_recursive-deployment\` |
| Lá | đúng **1×** \`SKILL.md\` (§1…§N) | — |

Layer mới = \`11-\`… · Corpus → \`fn-screen/\` · Cấm file lẻ \`FINAL-*.md\` / \`ADR-*.md\` / README thứ 2 trong lá.

## Tầng 01→10

| NN | Path | Entry |
|----|------|-------|
| 01 | [\`01-constitution/\`](./01-constitution/SKILL.md) | FINAL · Recursive R0–R26 · Continuous · ADR |
| 02 | [\`02-business-decision/\`](./02-business-decision/SKILL.md) | |
| 03 | [\`03-truth-evidence/\`](./03-truth-evidence/SKILL.md) | |
| 04 | [\`04-simulation/\`](./04-simulation/SKILL.md) | |
| 05 | [\`05-experience/\`](./05-experience/SKILL.md) | dictionary · user-test |
| 06 | [\`06-visual-system/\`](./06-visual-system/SKILL.md) | JP visual |
| 07 | [\`07-screen-builder/\`](./07-screen-builder/SKILL.md) | domain template |
| 08 | [\`08-validation/\`](./08-validation/SKILL.md) | Gate · Spec Pack · agent-skills |
| 09 | [\`09-product-ba/\`](./09-product-ba/SKILL.md) | product · FIRDE pointer |
| 10 | [\`10-domain/\`](./10-domain/SKILL.md) | module BA |

## «đệ quy»

1. [\`01-constitution/02_recursive-deployment/SKILL.md\`](./01-constitution/02_recursive-deployment/SKILL.md) **R0–R26**
2. [\`08-validation/01_gate/SKILL.md\`](./08-validation/01_gate/SKILL.md) **#0–26**
3. [\`08-validation/06_agent-skills/01_spa-recursive-ux/SKILL.md\`](./08-validation/06_agent-skills/01_spa-recursive-ux/SKILL.md)
4. Sửa \`fn-screen/\` → \`build-spa.ps1\` → \`fn-screen/quality/\`
`
  );
}

// --- run ---
build01();
thinLayer("02-business-decision", "02 — Business Decision");
thinLayer("03-truth-evidence", "03 — Truth & Evidence");
thinLayer("04-simulation", "04 — Simulation");
build05();
build06();
build07();
build08();
build09();
build10();
buildRootReadme();
console.log(log.join("\n"));
console.log("done");
