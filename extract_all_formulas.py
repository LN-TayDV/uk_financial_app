#!/usr/bin/env python3
"""Phase 2: Extract ALL formulas + domain classification from ALL .xlsx files"""
import openpyxl, os, re

CONV_DIR = 'C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/archive/docs/excel/damodaran/converted'
DAMO_DIR = 'C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/archive/docs/excel/damodaran'
OUT_FILE = 'C:/Users/PC/Documents/AI_project/uk_financial_app/step1_rebuild/S01_ALL_FORMULAS.md'

def get_functions(formula):
    if not formula or not isinstance(formula, str):
        return []
    funcs = re.findall(r'\b([A-Z][A-Z0-9_]+)\s*\(', formula)
    seen = set()
    result = []
    for f in funcs:
        if f not in seen:
            seen.add(f)
            result.append(f)
    return result

def classify_formula(formula, funcs):
    """Classify financial meaning of a formula"""
    f = formula.upper()
    if 'NORMSDIST' in funcs and 'EXP' in funcs:
        return 'Black-Scholes option pricing'
    if 'LN' in funcs and 'EXP' in funcs and 'NORMSDIST' not in funcs:
        return 'Logarithmic calculation'
    if 'SLOPE' in funcs:
        return 'Regression slope'
    if 'STDEV' in funcs:
        return 'Standard deviation'
    if 'IRR' in funcs:
        return 'IRR calculation'
    if 'NPV' in funcs:
        return 'NPV calculation'
    if 'VLOOKUP' in funcs and ('RATING' in f or 'SPREAD' in f):
        return 'Rating/Spread lookup'
    if 'VLOOKUP' in funcs and 'ERP' in f:
        return 'ERP lookup'
    if 'VLOOKUP' in funcs and 'COUNTRY' in f:
        return 'Country parameter lookup'
    if 'VLOOKUP' in funcs:
        return 'Table lookup'
    if 'HLOOKUP' in funcs:
        return 'Horizontal lookup'
    if 'SUM' in funcs and 'IF' in funcs:
        return 'Conditional sum'
    if 'SUM' in funcs and ('MAX' in funcs or 'MIN' in funcs):
        return 'Sum aggregation with bound'
    if 'AVERAGE' in funcs:
        return 'Average calculation'
    if 'SUM' in funcs:
        return 'Sum aggregation'
    if 'MAX' in funcs or 'MIN' in funcs:
        return 'Range bound'
    if 'ROUND' in funcs or 'INT' in funcs:
        return 'Rounding/truncation'
    if 'IF' in funcs:
        return 'Conditional logic'
    return '-'

WB_DOMAIN = {
    'wacccalc': 'Cost of Capital',
    'macrodur': 'Risk Analytics / Duration',
    'capstruo': 'Capital Structure',
    'capstru': 'Capital Structure',
    'fcfeginzu': 'FCFE Valuation',
    'fcfest': 'FCFE Valuation',
    'fcfe2st': 'FCFE Valuation',
    'fcfe3st': 'FCFE Valuation',
    'fcffst': 'FCFF Valuation',
    'fcff2st': 'FCFF Valuation',
    'fcff3st': 'FCFF Valuation',
    'fcffeva': 'FCFF Valuation',
    'fcffgen': 'FCFF Valuation',
    'fcffginzu': 'FCFF Valuation',
    'fcffsimpleginzu': 'FCFF Valuation',
    'fcffneg': 'FCFF Valuation',
    'fcffginzulambda': 'FCFE Valuation',
    'evavaln': 'EVA Valuation',
    'ddmst': 'DDM Valuation',
    'ddm2st': 'DDM Valuation',
    'ddm3st': 'DDM Valuation',
    'dividends': 'Dividends',
    'optst': 'Real Options',
    'optlt': 'Real Options',
    'delay': 'Real Options',
    'expand': 'Real Options',
    'project': 'Real Options',
    'natres': 'Real Options',
    'equity': 'Real Options / Merton',
    'warrant': 'Real Options / Dilution',
    'flexval': 'Financial Flexibility',
    'abandon': 'Real Options',
    'capbudg': 'Capital Budgeting',
    'lboval': 'LBO Valuation',
    'levbeta': 'Leveraged Beta',
    'implprem': 'Implied Premium',
    'ratings': 'Credit Rating',
    'risk': 'Risk & Return',
    'eqmult': 'Equity Multiples',
    'firmmult': 'Firm Multiples',
    'synergyvaluation': 'Synergy Valuation',
}

all_funcs = set()
all_wb_formulas = []

def scan_wb(fpath, orig_name):
    wb_funcs = set()
    wb_formulas = 0
    wb_data = []
    domain = WB_DOMAIN.get(orig_name, 'Unknown')
    try:
        wb = openpyxl.load_workbook(fpath, data_only=False)
    except Exception as e:
        return [], set(), str(e)
    for sh_name in wb.sheetnames:
        sh = wb[sh_name]
        try:
            for row in sh.iter_rows():
                for cell in row:
                    if cell.value and isinstance(cell.value, str) and cell.value.startswith('='):
                        formula = cell.value
                        funcs = get_functions(formula)
                        for f2 in funcs:
                            wb_funcs.add(f2)
                        wb_formulas += 1
                        wb_data.append({
                            'wb': orig_name,
                            'domain': domain,
                            'sheet': sh_name,
                            'cell': cell.coordinate,
                            'formula': formula[:150],
                            'functions': funcs,
                        })
        except Exception:
            pass
    wb.close()
    return wb_data, wb_funcs, None

wb_list = []
# Scan converted files
for fname in sorted(os.listdir(CONV_DIR)):
    if not fname.endswith('.xlsx'):
        continue
    orig_name = fname.replace('.xlsx', '')
    fpath = os.path.join(CONV_DIR, fname)
    wb_data, funcs, err = scan_wb(fpath, orig_name)
    wf = len(wb_data)
    wb_list.append((orig_name, wf, err, wb_data))
    if not err:
        all_wb_formulas.extend(wb_data)
        all_funcs.update(funcs)

# Scan original xlsx files
for fname in ['capstru.xlsx', 'fcffginzu.xlsx', 'fcffsimpleginzu.xlsx']:
    orig_name = fname.replace('.xlsx', '')
    fpath = os.path.join(DAMO_DIR, fname)
    wb_data, funcs, err = scan_wb(fpath, orig_name)
    wf = len(wb_data)
    if wf > 0:
        wb_list.append((orig_name, wf, err, wb_data))
        if not err:
            all_wb_formulas.extend(wb_data)
            all_funcs.update(funcs)

# Build markdown
lines = []
lines.append('# S01 — ALL FORMULA EXTRACTION\n\n')
lines.append('> Extracted via openpyxl (formula mode), ALL .xlsx files (converted + originals)\n')
lines.append('> Generated: 2026-10-05\n\n')
lines.append('## FORMULA SUMMARY\n\n')
lines.append('| Workbook | Domain | Formulas | Status |\n')
lines.append('|---|---|---|---|\n')
for orig_name, wf, err, wb_data in wb_list:
    domain = WB_DOMAIN.get(orig_name, 'Unknown')
    if err:
        lines.append(f'| {orig_name} | {domain} | ERROR | {err} |\n')
    else:
        lines.append(f'| {orig_name} | {domain} | {wf} | OK |\n')

total = sum(wf for _, wf, err, _ in wb_list if not err)
lines.append(f'\n**TOTAL: {total} formulas across {len(wb_list)} workbooks**\n\n')

# Function summary
lines.append('## UNIQUE FUNCTIONS\n\n')
lines.append(f'**{len(all_funcs)} unique functions**: {", ".join(sorted(all_funcs))}\n\n')

lines.append('| Category | Functions |\n|---|---|\n')
MATH = sorted(f for f in all_funcs if f in {'SUM', 'AVERAGE', 'MAX', 'MIN', 'ROUND', 'INT', 'EXP', 'LN', 'POWER'})
LOOKUP = sorted(f for f in all_funcs if f in {'VLOOKUP', 'HLOOKUP'})
LOGIC = sorted(f for f in all_funcs if f in {'IF'})
FINANCIAL = sorted(f for f in all_funcs if f in {'NPV', 'IRR', 'XIRR', 'PV', 'FV', 'PMT', 'RATE'})
STAT = sorted(f for f in all_funcs if f in {'STDEV', 'SLOPE', 'CORREL', 'VAR', 'AVERAGEA', 'MEDIAN', 'PERCENTILE', 'RANK'})
OTHER = sorted(f for f in all_funcs if f not in set(MATH+LOOKUP+LOGIC+FINANCIAL+STAT))

if MATH: lines.append(f'| Math & Aggregate | {", ".join(MATH)} |\n')
if LOOKUP: lines.append(f'| Lookup | {", ".join(LOOKUP)} |\n')
if LOGIC: lines.append(f'| Logic | {", ".join(LOGIC)} |\n')
if FINANCIAL: lines.append(f'| Financial | {", ".join(FINANCIAL)} |\n')
if STAT: lines.append(f'| Statistical | {", ".join(STAT)} |\n')
if OTHER: lines.append(f'| Other | {", ".join(OTHER)} |\n')

# Per-workbook formula details (top 15 per wb)
lines.append('\n---\n\n## FORMULA DETAILS (top 15 per workbook)\n\n')
for orig_name, wf, err, wb_data in wb_list:
    if err or not wb_data:
        continue
    domain = WB_DOMAIN.get(orig_name, 'Unknown')
    lines.append(f'### {orig_name} — *{domain}*\n\n')
    lines.append(f'| Cell | Formula | Functions | Financial Meaning |\n')
    lines.append(f'|---|---|---|---|\n')
    for item in wb_data[:15]:
        fdisp = item['formula'][:80].replace('|', '\\|')
        funcs_str = ', '.join(item['functions'][:4])
        meaning = classify_formula(item['formula'], item['functions'])
        lines.append(f'| {item["cell"]} | `{fdisp}` | {funcs_str} | {meaning} |\n')
    if len(wb_data) > 15:
        lines.append(f'\n*... and {len(wb_data)-15} more formulas*\n')

# Domain matrix
lines.append('\n---\n\n## DOMAIN → FORMULA MATRIX\n\n')
domain_formula_counts = {}
for orig_name, wf, err, wb_data in wb_list:
    if err:
        continue
    domain = WB_DOMAIN.get(orig_name, 'Unknown')
    if domain not in domain_formula_counts:
        domain_formula_counts[domain] = {'files': 0, 'formulas': 0, 'sheets': set(), 'functions': set()}
    domain_formula_counts[domain]['files'] += 1
    domain_formula_counts[domain]['formulas'] += wf
    for item in wb_data:
        domain_formula_counts[domain]['sheets'].add(item['sheet'])
        for f2 in item['functions']:
            domain_formula_counts[domain]['functions'].add(f2)

lines.append('| Domain | Files | Formulas | Unique Functions | Sheets |\n')
lines.append('|---|---|---|---|---|\n')
for domain in sorted(domain_formula_counts.keys()):
    d = domain_formula_counts[domain]
    funcs_str = ', '.join(sorted(d['functions'])) if d['functions'] else '-'
    lines.append(f'| {domain} | {d["files"]} | {d["formulas"]} | {funcs_str} | {len(d["sheets"])} |\n')

output = '\n'.join(lines)
with open(OUT_FILE, 'w', encoding='utf-8') as f:
    f.write(output)
print(f'Done: {total} formulas, {len(wb_list)} workbooks, {len(all_funcs)} functions')
print(f'Written to: {OUT_FILE}')
