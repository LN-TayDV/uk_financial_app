# -*- coding: utf-8 -*-
with open('.claude/screens/FRM/001/a/SPEC.md', 'rb') as f:
    raw = f.read()
content = raw.decode('utf-8')

# Find by section 5 heading -- use raw bytes to avoid encoding issues
idx = content.index('# 5. Truong')
print(f"Found at index: {idx}")

notes = """

### Domain Alignment Notes (sec 4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Tab filter | FormulaQuery.theLoai | 5 formula groups per Ross taxonomy |
| Search box | FormulaQuery.q | Search by formula name or #ID |
| Status filter | FormulaQuery.status | ACTIVE / DRAFT / DEPRECATED |
| Grid: Ma cong thuc (#) | Formula.id | e.g., #30 = ROE, #45 = D/E |
| Grid: Ten cong thuc | Formula.name | Vietnamese name |
| Grid: Nhom | Formula.group | Ross group classification |
| Grid: Trang thai | Formula.status | ACTIVE / DEPRECATED |
| Grid: Phien ban | Formula.version | e.g., v1.0 |
| Detail: Bieu thuc | Formula.expression | LaTeX expression |
| Detail: Bien dau vao | Formula.variables | Input variable list |
| Detail: Vi du so | Formula.testCase | Example numeric evaluation |
| [Tinh] -> POST /formulas/{id}/evaluate | Real-time execution |
| [Xem] -> GET /formulas/{id} | Load detail |
| [Xem lich trinh] -> dependency graph | UC-FRM-002 |
| [Nhan ban] -> FRM-002 | UC-FRM-003 clone |
| [Dong bang] | UC-FRM-004 deprecate |
| Formula catalog SSOT | fn-formula.md #1-521 | Python FormulaCatalog |

### sec 4.3 --> sec 5 field mapping:
| sec 4.3 Zone | sec 5 Field | Domain Source |
|---|---|---|
| Group tabs | FormulaQuery.theLoai | FormulaCatalogDTO |
| Search | FormulaQuery.q | FormulaQuery.q |
| Status filter | FormulaQuery.status | FormulaQuery.status |
| Grid rows | formulas[] | FormulaCatalogDTO.formulas[] |
| Ma cong thuc | formula.id | FormulaDTO.id |
| Ten cong thuc | formula.name | FormulaDTO.name |
| Nhom | formula.group | FormulaDTO.group |
| Trang thai | formula.status | FormulaDTO.status |
| Phien ban | formula.version | FormulaDTO.version |
| Bieu thuc | formula.expression | FormulaDTO.expression |
| Bien dau vao | formula.variables | FormulaDTO.variables[] |
| Vi du so | formula.testCase | FormulaDTO.testCase |

"""

content = content[:idx] + notes + content[idx:]
with open('.claude/screens/FRM/001/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("FRM-001 domain notes DONE")
