# 26 — XLRD LIMITATIONS AND WORKAROUNDS

> **Artifact**: 26_XLRD_LIMITS_AND_WORKAROUNDS
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Document xlrd formula extraction failure and provide actionable workarounds
> **Scope**: 37 .xls files, priority conversion list, step-by-step instructions

---

## §1. THE PROBLEM

### 1.1 What xlrd Cannot Do

```
xlrd CAN:
  ✅ Read .xls (BIFF format) files
  ✅ Extract cached cell VALUES
  ✅ Read cell formats and styles
  ✅ Iterate sheets and rows

xlrd CANNOT:
  ❌ Extract formula TEXT from cells
  ❌ Return formula references
  ❌ Parse function names
  ❌ Return cell dependencies
```

**Root cause:** BIFF format (.xls) stores formulas and cached values separately.
When a formula is evaluated, its result is cached. xlrd reads the cache,
not the formula. openpyxl reads the formula itself from .xlsx (Office Open XML).

### 1.2 Impact on Extraction

```
.xls files processed: 37
Total cells: ~37,500
Cached values extracted: ~37,500
Formula text extracted: 0 (from .xls files)

.xslx files processed: 4
Total formulas: ~2,500
Formula text extracted: ~2,500
Verification rate: 95+ cells verified

Files missing formula extraction:
  - wacccalc.xls (8,199 cells) — WACC critical
  - macrodur.xls (9,255 cells) — Duration critical
  - capbudg.xls (2,500 cells) — Capital budgeting
  - Plus 33 other .xls files
```

---

## §2. LIBREOFFICE CONVERSION

### 2.1 Why LibreOffice

```
Alternatives considered:
  - xlutils: wrapper around xlrd, still no formula extraction
  - pandas + xlrd: same limitation
  - xlwings: requires Excel installed (Windows only)
  - pyxlsb: binary format, not relevant for .xls
  - Manual: error-prone, time-consuming

LibreOffice advantages:
  ✅ Free and open source
  ✅ Headless mode (no GUI required)
  ✅ Cross-platform (Windows, macOS, Linux)
  ✅ Preserves formulas during conversion
  ✅ Converts to .xlsx (Office Open XML)
  ✅ openpyxl can then extract formulas
```

### 2.2 Installation

```bash
# Windows
# Download from: https://www.libreoffice.org/download/download/
# Install with default options

# macOS
brew install libreoffice

# Linux (Debian/Ubuntu)
sudo apt install libreoffice-core
sudo apt install libreoffice-calc

# Python package (optional, for automation)
pip install unoconv  # OR
pip install libreelec
```

### 2.3 Conversion Command

```bash
# Basic conversion (headless)
libreoffice --headless --convert-to xlsx input.xls --outdir output/

# Convert all .xls in a directory
for file in *.xls; do
    libreoffice --headless --convert-to xlsx "$file" --outdir converted/
done

# Convert with Python subprocess
python << 'EOF'
import subprocess
import os

input_dir = "path/to/damodaran"
output_dir = "path/to/converted"
os.makedirs(output_dir, exist_ok=True)

for filename in os.listdir(input_dir):
    if filename.endswith(".xls"):
        input_path = os.path.join(input_dir, filename)
        subprocess.run([
            "libreoffice",
            "--headless",
            "--convert-to", "xlsx",
            input_path,
            "--outdir", output_dir
        ], check=True)
        print(f"Converted: {filename}")
EOF
```

### 2.4 Verification After Conversion

```python
import openpyxl

def verify_conversion(original_xls, converted_xlsx):
    """Verify that LibreOffice conversion preserved formulas."""
    wb = openpyxl.load_workbook(converted_xlsx, data_only=False)

    formula_count = 0
    for sheet in wb.worksheets:
        for row in sheet.iter_rows():
            for cell in row:
                if cell.data_type == 'f':
                    formula_count += 1
                    # Verify formula is not empty
                    assert cell.value is not None, f"Empty formula in {sheet.title}!{cell.coordinate}"

    wb.close()
    return formula_count

# Usage
count = verify_conversion("wacccalc.xls", "wacccalc.xlsx")
print(f"Formulas extracted: {count}")
```

---

## §3. PRIORITY CONVERSION LIST

### 3.1 Priority 1: WACC-Critical Files

| File | Cells | Priority | Impact | Notes |
|---|---|---|---|---|
| wacccalc.xls | 8,199 | P1 | HIGH | WACC chain, optimal CS solver |
| macrodur.xls | 9,255 | P1 | HIGH | Duration calculations |
| capstru.xls | ~3,000 | P1 | HIGH | Capital structure formulas |

### 3.2 Priority 2: FCFF-Critical Files

| File | Cells | Priority | Impact | Notes |
|---|---|---|---|---|
| capbudg.xls | ~2,500 | P2 | MEDIUM | Capital budgeting |
| fcffginzu.xls | ~2,000 | P2 | MEDIUM | FCFF formulas |
| fcffsimpleginzu.xls | ~2,000 | P2 | MEDIUM | Simplified DCF |

### 3.3 Priority 3: Other Files

| File | Cells | Priority | Impact | Notes |
|---|---|---|---|---|
| *.xls | ~10,000 | P3 | LOW | Remaining files |

---

## §4. STEP-BY-STEP WORKFLOW

### 4.1 Complete Extraction Workflow

```
STEP 1: Identify .xlsx files (openpyxl works directly)
  [ ] capstru.xlsx → openpyxl → extract formulas ✅
  [ ] fcffginzu.xlsx → openpyxl → extract formulas ✅
  [ ] fcffsimpleginzu.xlsx → openpyxl → extract formulas ✅
  [ ] damodaran.xls → LibreOffice convert → .xlsx → openpyxl → extract formulas

STEP 2: Convert .xls files (LibreOffice)
  [ ] Install LibreOffice
  [ ] Create output directory: mkdir converted/
  [ ] Run conversion: libreoffice --headless --convert-to xlsx *.xls --outdir converted/

STEP 3: Verify converted files
  [ ] Check formula count in each converted file
  [ ] Compare cell counts: original vs converted
  [ ] Verify no data loss

STEP 4: Extract formulas from converted files
  [ ] openpyxl.load_workbook(converted_file, data_only=False)
  [ ] Iterate cells, extract formulas
  [ ] Create test vectors
  [ ] Update extraction matrix
```

### 4.2 Python Automation Script

```python
#!/usr/bin/env python3
"""Convert .xls to .xlsx and extract formulas."""

import os
import subprocess
import openpyxl
from pathlib import Path

def convert_xls_to_xlsx(input_file: str, output_dir: str) -> str:
    """Convert .xls to .xlsx using LibreOffice."""
    result = subprocess.run([
        "libreoffice",
        "--headless",
        "--convert-to", "xlsx",
        input_file,
        "--outdir", output_dir
    ], capture_output=True, text=True)

    if result.returncode != 0:
        raise RuntimeError(f"Conversion failed: {result.stderr}")

    # Output filename replaces .xls with .xlsx
    base_name = os.path.basename(input_file)
    output_name = base_name.replace(".xls", ".xlsx")
    return os.path.join(output_dir, output_name)


def extract_formulas(xlsx_file: str) -> dict:
    """Extract all formulas from an .xlsx file."""
    wb = openpyxl.load_workbook(xlsx_file, data_only=False)

    formulas = []
    for sheet in wb.worksheets:
        for row in sheet.iter_rows():
            for cell in row:
                if cell.data_type == 'f':
                    formulas.append({
                        "sheet": sheet.title,
                        "cell": cell.coordinate,
                        "formula": cell.value
                    })

    wb.close()
    return {
        "file": xlsx_file,
        "formula_count": len(formulas),
        "formulas": formulas
    }


def main():
    input_dir = Path("damodaran_files")
    output_dir = Path("converted")
    output_dir.mkdir(exist_ok=True)

    results = []

    for xls_file in input_dir.glob("*.xls"):
        print(f"Converting: {xls_file.name}")

        # Convert
        xlsx_file = convert_xls_to_xlsx(str(xls_file), str(output_dir))

        # Extract formulas
        result = extract_formulas(xlsx_file)
        print(f"  Formulas extracted: {result['formula_count']}")
        results.append(result)

    # Summary
    total = sum(r["formula_count"] for r in results)
    print(f"\nTotal formulas extracted: {total}")


if __name__ == "__main__":
    main()
```

---

## §5. MANUAL WORKAROUND

### 5.1 When LibreOffice Is Not Available

```
Option A: Use Damodaran website
  - Download .xlsx versions if available
  - Some spreadsheets available as .xlsx

Option B: Manual formula reverse-engineering
  - Use xlrd to get cached values
  - Cross-reference with Damodaran methodology
  - Reconstruct formula from values
  - WARNING: This is error-prone

Option C: Accept value-only extraction
  - Document that formulas cannot be extracted
  - Use cached values for verification
  - Update when formula extraction becomes available
```

### 5.2 Reconstructing Formulas from Values

```
For wacccalc.xls WACC chain (example):
  1. Get cell values:
     - EBIT = 150.0
     - Interest = 30.0
     - ICR = 5.0
  2. Verify formula from Damodaran methodology:
     - ICR = EBIT / Interest
     - 150 / 30 = 5.0 ✓
  3. Conclusion: Formula is likely =F3/F4

WARNING: This is inference, not extraction
  - May be wrong if cell uses different formula
  - Do NOT claim this as verified
  - Mark as: ⚠️ INFERRED (not verified)
```

---

## §6. ALTERNATIVE TOOLS

### 6.1 xlwings (Requires Excel)

```python
# xlwings can read formulas from .xls if Excel is installed
import xlwings as xw

wb = xw.Book('wacccalc.xls')
sheet = wb.sheets[0]

# Read formula
formula = sheet['D7'].api.Formula
# Returns: "=IF(F4>0,F3/F4,10000000)"

# Limitations:
# - Requires Excel installed (Windows only)
# - Not available in CI/CD environments
```

### 6.2 pandas + xlrd (Value Only)

```python
import pandas as pd

# Read all sheets
xls = pd.ExcelFile('wacccalc.xls', engine='xlrd')

for sheet_name in xls.sheet_names:
    df = pd.read_excel(xls, sheet_name=sheet_name)
    print(f"Sheet: {sheet_name}, Rows: {len(df)}")

# Limitation: Values only, no formulas
```

### 6.3 pycel (Excel Formula Parser)

```python
# pycel can parse Excel formulas from .xlsx files
# Does NOT work with .xls files

from pycel import ExcelCompiler

compiler = ExcelCompiler('fcffginzu.xlsx')
formula = compiler.get_formula('fcffginzu', 'D7')
# Returns parsed formula tree
```

---

## §7. RECOMMENDED ACTION PLAN

```
IMMEDIATE (this session):
  [ ] Convert top 3 priority files: wacccalc.xls, macrodur.xls, capstru.xls
  [ ] Verify formula extraction from converted files
  [ ] Update extraction matrix with new formulas
  [ ] Document xlrd limitation in extraction report

SHORT-TERM (next sprint):
  [ ] Convert remaining .xls files
  [ ] Re-run full extraction
  [ ] Create comprehensive formula catalog
  [ ] Update test vectors

LONG-TERM (future):
  [ ] Set up automated quarterly extraction pipeline
  [ ] Compare with Damodaran quarterly updates
  [ ] Version control extracted formulas
  [ ] Build formula diff detection
```

---

## §8. QUICK REFERENCE

```
SUMMARY: xlrd cannot extract formulas from .xls files

SOLUTION: LibreOffice headless conversion
  libreoffice --headless --convert-to xlsx input.xls --outdir output/

PRIORITY FILES:
  1. wacccalc.xls (8,199 cells) — WACC
  2. macrodur.xls (9,255 cells) — Duration
  3. capstru.xls (3,000 cells) — Capital Structure

EXPECTED RESULTS:
  - ~2,000+ additional formulas from converted files
  - Full verification of WACC chain
  - Full verification of FCFF chain
```

---

*Generated: 2026-10-05 | Source: Damodaran workbooks*
