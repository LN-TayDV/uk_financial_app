---
name: step-2
description: >-
  Domain design skill — bounded context, entity/VO/enum, business rule, use case,
  request/result DTO cho toàn bộ 68 màn hình. ĐỌC step1_output.md TRƯỚC.
  KHÔNG phát minh domain khi chưa có source.
version: 1.0
---

# /step-2 — Domain Design All 68 Screens

## ANTI-FABRICATION RULES (STRICT)

```
✅ PHẢI: đọc SPEC.md §5/§7 trước khi tạo entity/DTO
✅ PHẢI: grep domain/{CTX}/entity/design.md trước khi tạo mới
✅ PHẢI: mỗi entity phải trace được về SPEC.md §5
✅ PHẢI: mỗi DTO field phải trace được về SPEC.md §7
❌ KHÔNG: tạo entity không có trong SPEC.md
❌ KHÔNG: thêm DTO field không có trong spec
❌ KHÔNG: "theo kinh nghiệm" cho rule/threshold
```

## PREREQUISITE

```
✅ Đọc .claude/step1_output.md
✅ Kiểm tra MATRIX.md: uk-research = DONE
```

## PIPELINE

```
1. Đọc MATRIX.md — danh sách màn chưa done uk-domain
2. Với mỗi màn:
   a. Đọc SPEC.md
   b. Kiểm tra domain/{CTX}/entity/design.md đã có chưa
   c. Nếu chưa: tạo entity/VO/enum
   d. Kiểm tra domain/{CTX}/usecase/ đã có chưa
   e. Nếu chưa: tạo UC files
   f. Update SPEC.md §7 với DTO definitions
3. Update MATRIX.md uk-domain = DONE
```

## DOMAIN STRUCTURE

```
domain/{CTX}/
├── entity/
│   └── design.md          # Entity, VO, Enum
├── usecase/
│   └── UC-*.md           # Use case flows
├── rule/
│   └── BR-*.md           # Business rules
└── service/
    └── ALGO-*.md         # Algorithms
```

## BOUNDED CONTEXT MAPPING

| Context | Screens | BC Code |
|---|---|---|
| Cash & Liquidity | ACC-001/002/005 | BC-7 |
| Portfolio Management | PFL-001/002 | BC-14 |
| Analytics | ANL-001/002, UID-001 | BC-6 |
| Market Data | SEC-001/002/003 | BC-6 |
| Receivables | APA-001/002/003/101 | BC-14 |
| Cash Flow | CAS-001/002/003/101/102 | BC-7 |
| Consolidation | CFN-001..004/101/102 | BC-3/4/5 |
| Tax | TAX-001/002 | BC-14 |
| Governance | GOV-001 | N/A |
| Period Data | DAT-001..006/101/102/103 | N/A |
| Formula | FRM-001/002/101/102 | N/A |
| Order | ORD-001/002 | BC-14 |
| Settings | SET-001, SYS-101..107 | N/A |
| Transactions | TSX-001..003/101/102 | BC-14 |
| Home | HOM-001 | BC-15 |

## OUTPUT

- `domain/{CTX}/entity/design.md` — entity/VO/enum
- `domain/{CTX}/usecase/UC-*.md` — use cases
- `domain/{CTX}/rule/BR-*.md` — business rules
- `SPEC.md §7` — DTO definitions
- `MATRIX.md` — uk-domain column updated

## STOP CONDITION

```
✅ Tất cả 68 screens: entity/DTO designed
✅ SPEC.md §7 có DTO definitions
✅ MATRIX.md uk-domain = DONE
```
