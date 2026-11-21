# ARCHIVE MANIFEST — `.claude/archive/`

> **Frozen history** (2026-11-04). Archive là **reference-only**: không override LAW /
> governance hiện hành, không đọc mặc định (xem `CLAUDE.md` §4). Chỉ mở khi task trỏ
> đúng 1 file/câu hỏi cụ thể.

## Cấu trúc

```
archive/
├── README.md               # giải thích mục đích + quy tắc
├── MANIFEST.md             # file này
├── history/                # 16 file: artifact root .claude đã xóa
│   ├── CONSOLIDATION.md · CLAUDE.md (archived) · MAP.md · CLAUDE_RULE_SKILL_REGISTRY.md
│   ├── DESIGN_CLEANUP_MAP.md · RUNTIME_CONTEXT_AUDIT.md
│   ├── PHASE_D_BEFORE/AFTER_{INTEGRITY,MANIFEST.csv,STATS}
│   ├── MASTER_TODO.md · SCREEN_AUDIT_MANIFEST.md (root state đã chuyển về đây)
│   └── finora-fix-numeric.py · finora-progress.md (root scripts đã xóa)
├── pipelines/old-workflows/  # pipeline step1…step6 cũ (pre P-system)
│   ├── step1/ … step6/ + work/{tasks,diagnostics}
│   └── STEP1_MASTER.md, reference_data_damodaran.{md,json}, semantic_formula_catalog*
├── docs/                   # 409 file (hạ tầng document research)
│   ├── ddd/          DDD-DECISION-FRAMEWORK, DOMAIN-DESIGN-FRAMEWORK, book_full_text, reference/
│   ├── excel/        EXTRACTION_MATRIX, CONCEPT_RELATIONSHIP_GRAPH, DAMODARAN_*, DATASET_CATALOG, DDD_DOMAIN_MAP
│   ├── architecture/ UK_SCREEN_SYSTEM.md
│   ├── policy/       01_POLICY_REGISTRY.md, TT_91_2014_full.html
│   └── ui-excel/     damodaran_financial_excel_catalog.md, CBM xlsx
├── skills/                 # skill cũ còn tham chiếu: step-6, uk-code-vue-domain, uk-code-vue-screen, uk-research
└── skills-superseded/      # skill đã dừng: s6-domain-design-ddd, s8-spec-authoring, s14, s15, step-4, step-5, uk-domain
```

## Lặp lại — không đọc mặc định

| Thư mục | ~ số file | Dùng khi |
|---------|----------|----------|
| `history/` | 16 | Truy vết quyết định cũ của `.claude/` root |
| `pipelines/old-workflows/` | nhiều | Câu hỏi về pipeline step1–step6 đã ngừng |
| `docs/` | 409 | Cần trích sâu DDD/Damodaran (đã có index trong skill s3/s4) |
| `skills-superseded/` | 7 | So sánh skill cũ (s8 SPEC, s6 DDD) — chỉ khi so design |

## Quy tắc

- **KHÔNG xóa** khi chưa có quyết định; thêm file mới vào `history/` hoặc `skills-superseded/`
  kèm 1 dòng giải thích.
- Archive **không** là nguồn SoT: conflict → LAW.md / governance thắng.
- File PDF/DDD book `DDD-DECISION-FRAMEWORK.md` trong `docs/ddd/` = active reference (s5
  trỏ vào) — đọc được nhưng không sửa.
