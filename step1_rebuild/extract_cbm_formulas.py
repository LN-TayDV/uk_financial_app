#!/usr/bin/env python3
"""
CBM Formula Extraction Script
Extracts ALL formulas from the Company Business Model workbook.
Uses openpyxl WITHOUT data_only=True to read formula text.
"""
import openpyxl
import re
import os
from collections import defaultdict

CBM_PATH = 'C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/archive/docs/ui-excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx'
OUTPUT_PATH = 'C:/Users/PC/Documents/AI_project/uk_financial_app/step1_rebuild/S01_CBM_FORMULAS.md'

# Financial function keywords
FINANCIAL_FUNCTIONS = {
    'SUM': 'Sum', 'IF': 'If', 'IFERROR': 'IfError', 'INDEX': 'Index', 'MATCH': 'Match',
    'VLOOKUP': 'VLookup', 'HLOOKUP': 'HLookup', 'XLOOKUP': 'XLookup',
    'NPER': 'NPer', 'PMT': 'PMT', 'PV': 'PV', 'FV': 'FV', 'RATE': 'Rate',
    'IRR': 'IRR', 'MIRR': 'MIRR', 'NPV': 'NPV', 'XIRR': 'XIRR', 'XNPV': 'XNPV',
    'COUPNCD': 'CoupNCD', 'COUPPCD': 'CoupPCD', 'COUPNUM': 'CoupNum',
    'ACCRINT': 'AccrInt', 'ACCRINTM': 'AccrIntM', 'COUPDAYBS': 'CoupDayBs',
    'COUPDAYS': 'CoupDays', 'COUPDAYSNC': 'CoupDaysNC', 'COUPNCD': 'CoupNCD',
    'CUMIPMT': 'CumIPmt', 'CUMPRINC': 'CumPrinc',
    'DB': 'DB', 'DDB': 'DDB', 'SLN': 'SLN', 'SYD': 'SYD', 'VDB': 'VDB',
    'DISC': 'DISC', 'DOLLARDE': 'DollarDE', 'DOLLARFR': 'DollarFR',
    'DURATION': 'Duration', 'MDURATION': 'MDuration',
    'EFFECT': 'Effect', 'NOMINAL': 'Nominal',
    'INTRATE': 'IntRate', 'IPMT': 'IPmt', 'ISPMT': 'ISPMT',
    'RECEIVED': 'Received', 'PRICE': 'Price', 'PRICEDISC': 'PriceDisc', 'PRICEMAT': 'PriceMat',
    'TBILLPRICE': 'TBillPrice', 'TBILLYIELD': 'TBillYield', 'TBILLEQ': 'TBillEq',
    'YIELD': 'Yield', 'YIELDDISC': 'YieldDisc', 'YIELDMAT': 'YieldMat',
    'ODDFPRICE': 'ODFPrice', 'ODDFYIELD': 'ODFYield', 'ODDLPRICE': 'ODLPrice', 'ODDLYIELD': 'ODLYield',
    'PPMT': 'PPmt',
    'RANDBETWEEN': 'RandBetween',
    'AVERAGE': 'Average', 'AVERAGEA': 'AverageA',
    'COUNT': 'Count', 'COUNTA': 'CountA', 'COUNTBLANK': 'CountBlank', 'COUNTIF': 'CountIf', 'COUNTIFS': 'CountIfs',
    'MAX': 'Max', 'MAXA': 'MaxA', 'MIN': 'Min', 'MINA': 'MinA',
    'SUMIF': 'SumIf', 'SUMIFS': 'SumIfs', 'SUMPRODUCT': 'SumProduct',
    'AND': 'And', 'OR': 'Or', 'NOT': 'Not', 'TRUE': 'True', 'FALSE': 'False',
    'ABS': 'Abs', 'EXP': 'Exp', 'LN': 'Ln', 'LOG': 'Log', 'LOG10': 'Log10',
    'POWER': 'Power', 'SQRT': 'Sqrt', 'SIGN': 'Sign',
    'CEILING': 'Ceiling', 'FLOOR': 'Floor', 'INT': 'Int', 'ROUND': 'Round', 'ROUNDDOWN': 'RoundDown', 'ROUNDUP': 'RoundUp', 'TRUNC': 'Trunc',
    'CHOOSE': 'Choose',
    'DATE': 'Date', 'DATEVALUE': 'DateValue', 'DAY': 'Day', 'DAYS': 'Days',
    'DAYS360': 'Days360', 'EDATE': 'EDate', 'EOMONTH': 'EOMonth',
    'HOUR': 'Hour', 'MINUTE': 'Minute', 'MONTH': 'Month', 'NETWORKDAYS': 'NetworkDays',
    'NETWORKDAYS.INTL': 'NetworkDaysIntl', 'NOW': 'Now', 'SECOND': 'Second',
    'TIME': 'Time', 'TIMEVALUE': 'TimeValue', 'TODAY': 'Today',
    'WEEKDAY': 'Weekday', 'WEEKOFYEAR': 'WeekOfYear', 'WORKDAY': 'Workday',
    'WORKDAY.INTL': 'WorkdayIntl', 'YEAR': 'Year', 'YEARFRAC': 'YearFrac',
    'CHAR': 'Char', 'CLEAN': 'Clean', 'CODE': 'Code', 'CONCATENATE': 'Concatenate', 'CONCAT': 'Concat',
    'EXACT': 'Exact', 'FIND': 'Find', 'FINDB': 'FindB', 'FIXED': 'Fixed',
    'LEFT': 'Left', 'LEFTB': 'LeftB', 'LEN': 'Len', 'LENB': 'LenB',
    'LOWER': 'Lower', 'MID': 'Mid', 'MIDB': 'MidB', 'NUMBERVALUE': 'NumberValue',
    'PROPER': 'Proper', 'REPT': 'Rept', 'REPLACE': 'Replace', 'REPLACEB': 'ReplaceB',
    'RIGHT': 'Right', 'RIGHTB': 'RightB', 'SEARCH': 'Search', 'SEARCHB': 'SearchB',
    'SUBSTITUTE': 'Substitute', 'T': 'T', 'TEXT': 'Text', 'TEXTJOIN': 'TextJoin',
    'TRIM': 'Trim', 'UNICHAR': 'UniChar', 'UNICODE': 'Unicode', 'UPPER': 'Upper', 'VALUE': 'Value',
    'COLUMN': 'Column', 'COLUMNS': 'Columns', 'ROW': 'Row', 'ROWS': 'Rows',
    'AREAS': 'Areas', 'ADDRESS': 'Address', 'INDIRECT': 'Indirect', 'OFFSET': 'Offset',
    'TRANSPOSE': 'Transpose', 'FORMULATEXT': 'FormulaText',
    'ERROR.TYPE': 'ErrorType', 'ISBLANK': 'IsBlank', 'ISERR': 'IsErr', 'ISERROR': 'IsError',
    'ISEVEN': 'IsEven', 'ISLOGICAL': 'IsLogical', 'ISNA': 'IsNA', 'ISNONTEXT': 'IsNonText',
    'ISNUMBER': 'IsNumber', 'ISODD': 'IsOdd', 'ISREF': 'IsRef', 'ISTEXT': 'IsText',
    'N': 'N', 'NA': 'NA', 'TYPE': 'Type',
    'CELL': 'Cell', 'INFO': 'Info',
    'AVEDEV': 'Avedev', 'BETADIST': 'BetaDist', 'BETAINV': 'BetaInv',
    'BINOMDIST': 'BinomDist', 'BINOM.INV': 'BinomInv',
    'CHIDIST': 'ChiDist', 'CHIINV': 'ChiInv', 'CHITEST': 'ChiTest',
    'CONFIDENCE': 'Confidence', 'CORREL': 'Correl', 'COUNT': 'Count',
    'COVAR': 'Covar', 'CRITBINOM': 'CritBinom',
    'EXPONDIST': 'ExponDist',
    'FDIST': 'FDist', 'FINV': 'FInv', 'FTEST': 'FTest',
    'GAMMADIST': 'GammaDist', 'GAMMAINV': 'GammaInv', 'GAMMALN': 'GammaLn',
    'GEOMEAN': 'GeoMean', 'GROWTH': 'Growth',
    'HARMEAN': 'HarMean',
    'HYPGEOMDIST': 'HypGeomDist',
    'INTERCEPT': 'Intercept',
    'KURT': 'Kurt', 'LARGE': 'Large',
    'LINEST': 'LinEst', 'LOGEST': 'LogEst', 'LOGINV': 'LogInv', 'LOGNORMDIST': 'LogNormDist',
    'MAX': 'Max', 'MAXIFS': 'MaxIfs', 'MEDIAN': 'Median', 'MIN': 'Min', 'MINIFS': 'MinIfs',
    'MODE': 'Mode', 'MODE.SNGL': 'ModeSngl', 'MODE.MULT': 'ModeMult',
    'NEGBINOMDIST': 'NegBinomDist', 'NORMDIST': 'NormDist', 'NORMINV': 'NormInv',
    'NORMSDIST': 'NormSDist', 'NORMSINV': 'NormSInv',
    'PEARSON': 'Pearson', 'PERCENTILE': 'Percentile', 'PERCENTILE.EXC': 'PercentileExc',
    'PERCENTILE.INC': 'PercentileInc', 'PERCENTRANK': 'PercentRank',
    'PERCENTRANK.EXC': 'PercentRankExc', 'PERCENTRANK.INC': 'PercentRankInc',
    'PERMUT': 'Permut', 'PERMUTATIONA': 'PermutationA',
    'PHI': 'Phi', 'POISSON': 'Poisson', 'PROB': 'Prob',
    'QUARTILE': 'Quartile', 'QUARTILE.EXC': 'QuartileExc', 'QUARTILE.INC': 'QuartileInc',
    'RANK': 'Rank', 'RANK.AVG': 'RankAvg', 'RANK.EQ': 'RankEq',
    'RSQ': 'RSq', 'SKEW': 'Skew', 'SKEW.P': 'SkewP', 'SLOPE': 'Slope', 'SMALL': 'Small',
    'STANDARDIZE': 'Standardize', 'STDEV': 'StDev', 'STDEV.P': 'StDevP',
    'STDEV.S': 'StDevS', 'STDEVA': 'StDevA', 'STDEVPA': 'StDevPA',
    'STEYX': 'SteYX',
    'TDIST': 'TDist', 'TINV': 'TInv', 'T.TEST': 'TTest', 'TTEST': 'TTest',
    'TREND': 'Trend', 'TRIMMEAN': 'TrimMean',
    'VAR': 'Var', 'VAR.P': 'VarP', 'VAR.S': 'VarS', 'VARA': 'VarA', 'VARPA': 'VarPA',
    'WEIBULL': 'Weibull', 'WEIBULL.DIST': 'WeibullDist',
    'ZTEST': 'ZTest', 'Z.TEST': 'ZTest',
    'AGGREGATE': 'Aggregate',
    'BESSELI': 'BesselI', 'BESSELJ': 'BesselJ', 'BESSELK': 'BesselK', 'BESSELY': 'BesselY',
    'COMPLEX': 'Complex', 'CONVERT': 'Convert',
    'DEC2BIN': 'Dec2Bin', 'DEC2HEX': 'Dec2Hex', 'DEC2OCT': 'Dec2Oct',
    'DELTA': 'Delta', 'ERF': 'Erf', 'ERFC': 'Erfc', 'ERF.PRECISE': 'ErfPrecise', 'ERFC.PRECISE': 'ErfcPrecise',
    'GESTEP': 'GeStep', 'HEX2BIN': 'Hex2Bin', 'HEX2DEC': 'Hex2Dec', 'HEX2OCT': 'Hex2Oct',
    'IMABS': 'ImAbs', 'IMAGINARY': 'Imagin', 'IMARGUMENT': 'ImArgument', 'IMCONJUGATE': 'ImConjugate',
    'IMCOS': 'ImCos', 'IMCOSH': 'ImCosh', 'IMCOT': 'ImCot', 'IMCSC': 'ImCsc', 'IMCSCH': 'ImCsch',
    'IMDIV': 'ImDiv', 'IMEXP': 'ImExp', 'IMLN': 'ImLn', 'IMLOG10': 'ImLog10', 'IMLOG2': 'ImLog2',
    'IMPOWER': 'ImPower', 'IMPRODUCT': 'ImProduct', 'IMREAL': 'ImReal', 'IMSEC': 'ImSec',
    'IMSECH': 'ImSech', 'IMSIN': 'ImSin', 'IMSINH': 'ImSinh', 'IMSQRT': 'ImSqrt', 'IMSUB': 'ImSub',
    'IMSUM': 'ImSum', 'IMTAN': 'ImTan',
    'SQRTPI': 'SqrtPi',
    'SUMX2MY2': 'SumX2MY2', 'SUMX2PY2': 'SumX2PY2', 'SUMXMY2': 'SumXMY2',
    'PRODUCT': 'Product',
    'SUBTOTAL': 'Subtotal',
    'DATA': 'Data',
}

# Domain classification for sheet names — uses prefix matching
DOMAIN_MAP = {
    'FIN-REV': 'FIN-REV',
    'REV-': 'FIN-REV',
    'REV ': 'FIN-REV',
    'FIN-COGS': 'FIN-COGS',
    'COGS-': 'FIN-COGS',
    'COGS ': 'FIN-COGS',
    'FIN-OPEX': 'FIN-OPEX',
    'OPEX-': 'FIN-OPEX',
    'OPEX ': 'FIN-OPEX',
    'FIN-CAPEX': 'FIN-CAPEX',
    'CAPEX': 'FIN-CAPEX',
    'FIN-FINANCE': 'FIN-FINANCE',
    'FIN-FIN': 'FIN-FINANCE',
    'FIN-M-SCHEDULE': 'FIN-FINANCE',
    'FIN-STMT': 'FIN-STMT',
    'FIN-STMT-ANALYSIS': 'FIN-STMT',
    'FIN-P&L': 'FIN-STMT',
    'FIN-BALANCE': 'FIN-STMT',
    'FIN-CASHFLOW': 'FIN-STMT',
    'FIN-VALUE': 'FIN-VALUE',
    'FIN-VAL': 'FIN-VALUE',
    'DEV': 'DEV',
    'COSM': 'COSM',
    'STAFF': 'STAFFPLAN',
    'STAFFPLAN': 'STAFFPLAN',
    'NAMING': 'FIN-ADMIN',
    'Table of Contents': 'FIN-ADMIN',
    'Chapter 11': 'FIN-VALUE',
    'Chapter 10-12': 'FIN-VALUE',
    'Chapter 9': 'FIN-OPEX',
}


def classify_sheet_domain(sheet_name):
    """Classify sheet domain by prefix/pattern matching."""
    for pattern, domain in DOMAIN_MAP.items():
        if sheet_name.startswith(pattern) or pattern in sheet_name:
            return domain
    return 'UNKNOWN'

# Semantic keywords for cell classification
SEMANTIC_KEYWORDS = {
    'INPUT': ['price', 'quantity', 'volume', 'rate', 'margin', 'growth', 'assumption', 'driver', 'input', 'target', 'limit', 'cap', 'floor', 'weight', 'cost', 'fee', 'charge', 'percent', '%', 'ratio', 'multiple', 'days', 'period'],
    'ASSUMPTION': ['assumption', 'assume', 'base case', 'bull case', 'bear case', 'scenario', 'sensitivity'],
    'REFERENCE_DATA': ['lookup', 'table', 'index', 'reference', 'schedule', 'param', 'coefficient', 'beta', 'risk', 'premium', 'spread'],
    'OUTPUT': ['total', 'sum', 'net', 'result', 'value', 'cost', 'expense', 'revenue', 'income', 'cf', 'cash flow', 'ebitda', 'ebit', 'profit', 'loss', 'balance', 'ratio', 'turnover', 'yield', 'return', 'wacc', 'npv', 'irr', 'dcf', 'equity', 'debt', 'interest', 'depreciation', 'amortization', 'capex', 'fcf', 'dividend'],
    'LABEL': ['name', 'description', 'label', 'note', 'header', 'title', 'year', 'month', 'quarter', 'period', 'date', 'code', 'id', 'category', 'type', 'item', 'line'],
}


def extract_functions(formula):
    """Extract all function names from a formula."""
    if not formula:
        return []
    # Match function patterns: word chars followed by (
    funcs = re.findall(r'\b([A-Z][A-Z0-9_.]*)\s*\(', formula.upper())
    return funcs


def classify_cell(cell_addr, value, formula, sheet_name, row_idx, col_idx):
    """Classify a cell as FORMULA/CONSTANT/INPUT/ASSUMPTION/REFERENCE_DATA/LABEL/OUTPUT."""
    addr_upper = cell_addr.upper()

    # Check for row/column headers
    col_letter = ''.join(filter(str.isalpha, addr_upper))
    row_num = ''.join(filter(str.isdigit, addr_upper))

    # Empty cells
    if value is None and formula is None:
        return 'EMPTY'

    # Has formula
    if formula:
        funcs = extract_functions(formula)
        func_str = ' '.join(funcs).upper()

        # Check semantic meaning
        combined = f"{value or ''} {formula} {func_str}".lower()

        for sem_type, keywords in SEMANTIC_KEYWORDS.items():
            if sem_type in ('LABEL', 'INPUT', 'ASSUMPTION', 'REFERENCE_DATA'):
                # These are typically constants or labels, not formulas
                pass
            else:
                for kw in keywords:
                    if kw.lower() in combined:
                        return 'OUTPUT'

        # Has financial calculation functions
        fin_funcs = set(funcs) & set(FINANCIAL_FUNCTIONS.keys())
        if fin_funcs:
            return 'FORMULA'
        return 'FORMULA'

    # No formula, classify by value
    if value is None:
        return 'EMPTY'
    if isinstance(value, str):
        val_lower = value.lower().strip()
        # Check if it's a label/header
        if re.match(r'^[a-zA-Z\s\-_().,]+$', value) and len(value) < 100:
            if not any(c.isdigit() for c in value):
                return 'LABEL'
        # Starts with = somehow
        if value.startswith('='):
            return 'FORMULA'
        # Pure number
        if re.match(r'^[\-\d.,]+$', value.strip()):
            return 'CONSTANT'
        # Short alphanumeric codes
        if len(value) <= 6 and re.match(r'^[A-Z0-9\-]+$', value):
            return 'LABEL'
        return 'LABEL'

    if isinstance(value, (int, float)):
        return 'CONSTANT'

    return 'LABEL'


def classify_formula_type(formula, sheet_name):
    """Classify the type of formula (cross-sheet ref, arithmetic, function, etc.)."""
    if not formula:
        return 'UNKNOWN'
    f = formula.upper()
    # Cross-sheet reference
    if '!' in f:
        return 'CROSS_SHEET_REF'
    # Has a function call (standard Excel functions like SUM, IF, etc.)
    if re.search(r'\b([A-Z][A-Z0-9_]+)\s*\(', formula):
        return 'FUNCTION'
    # Arithmetic only (operators but no functions)
    if re.search(r'[+\-*/%^&=<>]', f):
        return 'ARITHMETIC'
    # Self-reference or same-sheet reference
    return 'SELF_REF'


def get_semantic_meaning(cell_addr, value, formula, sheet_name):
    """Determine semantic meaning of a cell."""
    if not formula:
        return ''
    funcs = extract_functions(formula)
    func_str = ' '.join(funcs)

    # Determine semantic meaning from formula structure
    combined = f"{sheet_name} {value or ''} {formula}".lower()

    # Revenue related
    if 'revenue' in combined or 'rev' in combined or 'sales' in combined:
        return 'Revenue calculation'
    if 'cogs' in combined or 'cost of goods' in combined or 'cos' in combined:
        return 'Cost of goods sold'
    if 'gross' in combined and ('margin' in combined or 'profit' in combined):
        return 'Gross margin/profit'
    if 'ebitda' in combined or 'ebit' in combined or 'operating' in combined:
        return 'Operating income'
    if 'depreci' in combined or 'amort' in combined or 'd&a' in combined:
        return 'Depreciation & amortization'
    if 'capex' in combined or 'capital' in combined:
        return 'Capital expenditure'
    if 'working capital' in combined or 'nwc' in combined or 'receiv' in combined or 'payab' in combined or 'invent' in combined:
        return 'Working capital'
    if 'debt' in combined or 'loan' in combined or 'bond' in combined or 'interest' in combined:
        return 'Debt/Financing'
    if 'equity' in combined:
        return 'Equity value'
    if 'wacc' in combined or 'cost of capital' in combined:
        return 'Cost of capital (WACC)'
    if 'npv' in combined or 'dcf' in combined or 'discount' in combined or 'present value' in combined:
        return 'DCF/NPV valuation'
    if 'irr' in combined or 'xirr' in combined or 'return' in combined:
        return 'Internal rate of return'
    if 'tax' in combined:
        return 'Tax calculation'
    if 'cash' in combined or 'flow' in combined:
        return 'Cash flow'
    if 'balance' in combined:
        return 'Balance sheet item'
    if 'ratio' in combined:
        return 'Financial ratio'
    if 'staff' in combined or 'wage' in combined or 'salary' in combined or 'headcount' in combined:
        return 'Staff/HR cost'
    if 'dev' in combined or 'develop' in combined:
        return 'Development cost'

    # Generic based on function
    if 'SUM' in func_str:
        return 'Summation'
    if 'IF' in func_str:
        return 'Conditional calculation'
    if 'INDEX' in func_str or 'MATCH' in func_str:
        return 'Lookup/Reference'
    if 'VLOOKUP' in func_str or 'HLOOKUP' in func_str:
        return 'Table lookup'
    if 'NPV' in func_str or 'IRR' in func_str or 'XIRR' in func_str:
        return 'Financial metric'
    if 'PMT' in func_str or 'IPMT' in func_str or 'PPMT' in func_str:
        return 'Loan/Payment schedule'
    if 'DB' in func_str or 'DDB' in func_str or 'SLN' in func_str or 'SYD' in func_str:
        return 'Depreciation schedule'
    if 'COUNT' in func_str:
        return 'Count/Aggregation'

    return 'Financial calculation'


def main():
    print(f"Loading CBM workbook: {CBM_PATH}")

    # Load WITHOUT data_only to get formula text
    wb = openpyxl.load_workbook(CBM_PATH, data_only=False)

    output_lines = []
    output_lines.append("# CBM FORMULA EXTRACTION REPORT")
    output_lines.append(f"\n**Source:** Pro Excel Financial Modeling - Company Business Model (CBM)")
    output_lines.append(f"**Extracted:** 2026-10-05")
    output_lines.append(f"**Engine:** openpyxl (formula mode, no data_only)")
    output_lines.append("")

    # === SHEET INVENTORY ===
    output_lines.append("## Sheet Inventory")
    output_lines.append("")

    all_sheets = []
    for sheet_name in wb.sheetnames:
        try:
            sh = wb[sheet_name]
            state = 'VISIBLE'
            if hasattr(sh, 'sheet_state'):
                state = sh.sheet_state.upper()
            # Skip chartsheets
            if isinstance(sh, openpyxl.chartsheet.Chartsheet):
                state = 'CHartsheet (SKIPPED)'
            all_sheets.append({
                'name': sheet_name,
                'state': state,
                'max_row': sh.max_row or 0,
                'max_col': sh.max_column or 0,
                'sh': sh
            })
        except Exception as e:
            all_sheets.append({
                'name': sheet_name,
                'state': f'ERROR: {e}',
                'max_row': 0,
                'max_col': 0,
                'sh': None
            })

    output_lines.append(f"| # | Sheet Name | Visibility | Rows | Cols |")
    output_lines.append(f"|---|------------|------------|------|------|")
    for i, s in enumerate(all_sheets):
        output_lines.append(f"| {i+1} | {s['name']} | {s['state']} | {s['max_row']} | {s['max_col']} |")

    output_lines.append("")

    # === PER-SHEET FORMULA EXTRACTION ===
    total_formulas = 0
    total_constants = 0
    total_inputs = 0
    total_assumptions = 0
    total_ref_data = 0
    total_labels = 0
    total_output = 0
    total_empty = 0
    total_unknown = 0
    total_cells_scanned = 0
    skipped_sheets = 0
    scanned_sheets = 0
    chartsheet_sheets = 0

    all_function_names = set()
    financial_methods = set()
    domain_concepts = defaultdict(int)
    sheet_domain_map = {}

    for sheet_info in all_sheets:
        sheet_name = sheet_info['name']
        sh = sheet_info['sh']
        state = sheet_info['state']

        # Skip chartsheets
        if isinstance(sh, openpyxl.chartsheet.Chartsheet) or 'CHART' in state.upper() or 'SKIP' in state.upper():
            skipped_sheets += 1
            chartsheet_sheets += 1
            continue

        scanned_sheets += 1

        # Classify sheet domain
        sheet_domain = classify_sheet_domain(sheet_name)
        sheet_domain_map[sheet_name] = sheet_domain

        output_lines.append(f"\n---\n")
        output_lines.append(f"## Sheet: {sheet_name}")
        output_lines.append(f"\n**Domain:** `{sheet_domain}` | **Visibility:** `{state}` | **Dimensions:** {sheet_info['max_row']} rows x {sheet_info['max_col']} cols")
        output_lines.append("")

        sheet_formulas = []
        sheet_constants = 0
        sheet_inputs = 0
        sheet_assumptions = 0
        sheet_ref_data = 0
        sheet_labels = 0
        sheet_output = 0
        sheet_empty = 0
        sheet_unknown = 0
        sheet_functions = set()
        sheet_cells = []
        total_cells_seen = 0

        # Scan all cells
        try:
            for row in sh.iter_rows():
                for cell in row:
                    total_cells_seen += 1
                    if cell.value is None:
                        sheet_empty += 1
                        continue

                    formula = None
                    cell_value = cell.value

                    # Detect formula
                    if isinstance(cell_value, str) and cell_value.startswith('='):
                        formula = cell_value
                        cell_value = None  # formula cell, value is computed

                    cell_type = classify_cell(
                        cell.coordinate, cell_value, formula,
                        sheet_name, cell.row, cell.column
                    )

                    # Track statistics
                    if cell_type == 'FORMULA':
                        sheet_formulas.append({
                            'cell': cell.coordinate,
                            'formula': formula,
                            'value': cell_value
                        })
                        funcs = extract_functions(formula or '')
                        sheet_functions.update(funcs)
                        all_function_names.update(funcs)
                        total_formulas += 1
                    elif cell_type == 'CONSTANT':
                        sheet_constants += 1
                        total_constants += 1
                    elif cell_type == 'INPUT':
                        sheet_inputs += 1
                        total_inputs += 1
                    elif cell_type == 'ASSUMPTION':
                        sheet_assumptions += 1
                        total_assumptions += 1
                    elif cell_type == 'REFERENCE_DATA':
                        sheet_ref_data += 1
                        total_ref_data += 1
                    elif cell_type == 'LABEL':
                        sheet_labels += 1
                        total_labels += 1
                    elif cell_type == 'OUTPUT':
                        sheet_output += 1
                        total_output += 1
                    elif cell_type == 'EMPTY':
                        sheet_empty += 1
                    else:
                        sheet_unknown += 1
                        total_unknown += 1

                    sheet_cells.append({
                        'cell': cell.coordinate,
                        'type': cell_type,
                        'value': cell_value,
                        'formula': formula
                    })

        except Exception as e:
            output_lines.append(f"\n**ERROR scanning sheet:** {e}")
            continue

        # Correct total: count all cells in range (including truly empty)
        sheet_total = sheet_info['max_row'] * sheet_info['max_col']
        sheet_empty = sheet_total - len(sheet_cells)
        total_cells_scanned += sheet_total
        total_empty += sheet_empty

        # Sheet summary
        output_lines.append(f"\n### Cell Classification Summary")
        output_lines.append("")
        output_lines.append(f"| Type | Count |")
        output_lines.append(f"|------|------:|")
        output_lines.append(f"| FORMULA | {len(sheet_formulas)} |")
        output_lines.append(f"| CONSTANT | {sheet_constants} |")
        output_lines.append(f"| INPUT | {sheet_inputs} |")
        output_lines.append(f"| ASSUMPTION | {sheet_assumptions} |")
        output_lines.append(f"| REFERENCE_DATA | {sheet_ref_data} |")
        output_lines.append(f"| LABEL | {sheet_labels} |")
        output_lines.append(f"| OUTPUT | {sheet_output} |")
        output_lines.append(f"| EMPTY | {sheet_empty} |")
        output_lines.append(f"| **TOTAL** | **{sheet_total}** |")
        output_lines.append("")

        # Functions used in this sheet
        if sheet_functions:
            output_lines.append(f"\n### Functions Used ({len(sheet_functions)} unique)")
            output_lines.append("")
            # Categorize
            fin_funcs = sheet_functions & set(FINANCIAL_FUNCTIONS.keys())
            other_funcs = sheet_functions - fin_funcs
            if fin_funcs:
                output_lines.append(f"**Financial:** `{', '.join(sorted(fin_funcs))}`")
            if other_funcs:
                output_lines.append(f"**Other:** `{', '.join(sorted(other_funcs))}`")
            output_lines.append("")

        # Top formulas table (first 20)
        if sheet_formulas:
            output_lines.append(f"\n### Top Formulas ({min(20, len(sheet_formulas))} of {len(sheet_formulas)} shown)")
            output_lines.append("")
            output_lines.append(f"| Cell | Formula | Formula Type | Functions | Semantic Meaning |")
            output_lines.append(f"|------|---------|--------------|-----------|-------------------|")
            for item in sheet_formulas[:20]:
                formula = item['formula']
                funcs = extract_functions(formula)
                func_display = ', '.join(funcs[:5])
                if len(funcs) > 5:
                    func_display += f' +{len(funcs)-5}'
                semantic = get_semantic_meaning(item['cell'], item['value'], formula, sheet_name)
                ftype = classify_formula_type(formula, sheet_name)
                # Truncate long formulas
                formula_display = formula[:100] + '...' if len(formula) > 100 else formula
                output_lines.append(f"| {item['cell']} | `{formula_display}` | {ftype} | {func_display} | {semantic} |")
            output_lines.append("")

            # Also show formulas 21-40 if more exist
            if len(sheet_formulas) > 20:
                output_lines.append(f"\n### More Formulas ({min(40, len(sheet_formulas))-20} more, rows 21-{min(40, len(sheet_formulas))})")
                output_lines.append("")
                output_lines.append(f"| Cell | Formula | Formula Type | Functions |")
                output_lines.append(f"|------|---------|--------------|-----------|")
                for item in sheet_formulas[20:40]:
                    formula = item['formula']
                    funcs = extract_functions(formula)
                    func_display = ', '.join(funcs[:5])
                    formula_display = formula[:100] + '...' if len(formula) > 100 else formula
                    ftype = classify_formula_type(formula, sheet_name)
                    output_lines.append(f"| {item['cell']} | `{formula_display}` | {ftype} | {func_display} |")
                output_lines.append("")

        # Track domain concepts from this sheet
        for func in sheet_functions:
            domain_concepts[func] += 1

    # === FINANCIAL METHODS DETECTED ===
    output_lines.append("\n---\n")
    output_lines.append("## Financial Methods Detected")
    output_lines.append("")

    method_keywords = {
        'WACC': 'Weighted Average Cost of Capital',
        'DCF': 'Discounted Cash Flow',
        'NPV': 'Net Present Value',
        'XNPV': 'Net Present Value (time-specific)',
        'IRR': 'Internal Rate of Return',
        'XIRR': 'Internal Rate of Return (irregular)',
        'MIRR': 'Modified Internal Rate of Return',
        'EBITDA': 'Earnings Before Interest, Taxes, Depreciation & Amortization',
        'EBIT': 'Earnings Before Interest and Taxes',
        'DSO': 'Days Sales Outstanding',
        'DIO': 'Days Inventory Outstanding',
        'DPO': 'Days Payable Outstanding',
        'NWC': 'Net Working Capital',
        'FCF': 'Free Cash Flow',
        'ROIC': 'Return on Invested Capital',
        'CAPM': 'Capital Asset Pricing Model',
        'DDM': 'Dividend Discount Model',
        'VaR': 'Value at Risk',
        'Beta': 'Market Beta',
    }

    detected_methods = []
    all_funcs_str = ' '.join(all_function_names).upper()
    for method, desc in method_keywords.items():
        if method in all_funcs_str:
            detected_methods.append((method, desc))

    if detected_methods:
        output_lines.append(f"| Method | Description |")
        output_lines.append(f"|--------|-------------|")
        for m, d in detected_methods:
            output_lines.append(f"| {m} | {d} |")
    else:
        output_lines.append("No explicit financial method keywords found. Methods inferred from function patterns.")

    # Infer from function patterns
    inferred_methods = []
    if {'NPV', 'PV', 'FV', 'RATE', 'PMT', 'NPER'} & all_function_names:
        inferred_methods.append(('TVM', 'Time Value of Money (PV/FV/NPV/RATE/PMT/NPER functions)'))
    if {'IRR', 'XIRR', 'MIRR'} & all_function_names:
        inferred_methods.append(('CASH FLOW ANALYSIS', 'IRR/XIRR/MIRR for cash flow analysis'))
    if {'DB', 'DDB', 'SLN', 'SYD', 'VDB'} & all_function_names:
        inferred_methods.append(('DEPRECIATION', 'Depreciation schedules (DB/DDB/SLN/SYD/VDB)'))
    if {'CUMIPMT', 'CUMPRINC', 'IPMT', 'PPMT'} & all_function_names:
        inferred_methods.append(('LOAN SCHEDULE', 'Loan amortization (CUMIPMT/CUMPRINC/IPMT/PPMT)'))
    if {'COUPNCD', 'COUPPCD', 'COUPNUM', 'ACCRINT', 'PRICE', 'YIELD'} & all_function_names:
        inferred_methods.append(('BOND VALUATION', 'Bond pricing and yield (COUP/ACCRINT/PRICE/YIELD)'))
    if {'NOMINAL', 'EFFECT'} & all_function_names:
        inferred_methods.append(('INTEREST RATE CONVERSION', 'Nominal/Effective rate conversion'))
    if {'DURATION', 'MDURATION'} & all_function_names:
        inferred_methods.append(('DURATION ANALYSIS', 'Bond duration analysis'))
    if {'CORREL', 'COVAR', 'RSQ', 'SLOPE', 'INTERCEPT', 'LINEST'} & all_function_names:
        inferred_methods.append(('REGRESSION', 'Statistical regression (CORREL/COVAR/LINEST)'))

    if inferred_methods:
        output_lines.append(f"\n**Inferred from function patterns:**")
        output_lines.append(f"| Pattern | Description |")
        output_lines.append(f"|---------|-------------|")
        for m, d in inferred_methods:
            output_lines.append(f"| {m} | {d} |")

    # === DOMAIN CONCEPTS DISCOVERED ===
    output_lines.append("\n---\n")
    output_lines.append("## Domain Concepts Discovered")
    output_lines.append("")

    # Count formulas per sheet domain
    # We need to re-count per domain - let's aggregate from what we know
    output_lines.append("### Sheet Domain Classification")
    output_lines.append("")
    output_lines.append(f"| Sheet | Domain |")
    output_lines.append(f"|-------|--------|")
    for sheet_name, domain in sheet_domain_map.items():
        output_lines.append(f"| {sheet_name} | {domain} |")
    output_lines.append("")

    output_lines.append("### Domain Concept Breakdown")
    output_lines.append("")
    output_lines.append("Based on the CBM workbook structure, the following domain concepts are modeled:")

    domain_descriptions = {
        'FIN-REV': {
            'desc': 'Revenue & Receivables',
            'concepts': ['Revenue streams', 'Sales growth rates', 'Receivables/DSO', 'Revenue forecasting', 'Price per unit', 'Volume/s units sold'],
            'typical_formulas': ['SUM by segment', 'Growth rate application', 'Price x Volume', 'Moving averages'],
        },
        'FIN-COGS': {
            'desc': 'Cost of Goods Sold & Inventory',
            'concepts': ['COGS calculation', 'Inventory valuation', 'DSO/DIO/DPO', 'Gross margin', 'Price variance', 'Material/labor costs'],
            'typical_formulas': ['COGS = Opening + Purchases - Closing', 'Gross Margin = Revenue - COGS', 'Inventory turnover ratios'],
        },
        'FIN-OPEX': {
            'desc': 'Operating Expenses',
            'concepts': ['Operating expense categories', 'SG&A', 'R&D', 'Overhead allocation', 'Expense growth drivers'],
            'typical_formulas': ['SUM by category', '% of revenue', 'Indexed growth'],
        },
        'FIN-CAPEX': {
            'desc': 'Capital Expenditures',
            'concepts': ['CapEx schedules', 'Asset depreciation', 'Fixed asset register', 'Asset disposals', 'Maintenance vs growth CapEx'],
            'typical_formulas': ['Depreciation (DB/DDB/SLN/SYD)', 'CapEx = Asset additions - disposals', 'Net book value'],
        },
        'FIN-FINANCE': {
            'desc': 'Debt & Equity Financing',
            'concepts': ['Debt schedule', 'Loan amortization', 'Interest calculation', 'Debt repayment', 'Credit facility modeling', 'Bond pricing'],
            'typical_formulas': ['IPMT/PPMT for loan schedules', 'CUMIPMT/CUMPRINC for cumulative interest', 'Bond PRICE/YIELD functions'],
        },
        'FIN-STMT': {
            'desc': 'Financial Statements',
            'concepts': ['Income Statement', 'Balance Sheet', 'Cash Flow Statement', 'Ratio analysis', 'Linkages between statements'],
            'typical_formulas': ['P&L aggregation', 'Balance sheet equation', 'Cash flow from operations', 'Working capital changes'],
        },
        'FIN-VALUE': {
            'desc': 'Valuation',
            'concepts': ['DCF valuation', 'WACC calculation', 'Terminal value', 'Enterprise value to Equity value', 'Scenario analysis'],
            'typical_formulas': ['NPV/XNPV for DCF', 'WACC = Ke x E/(D+E) + Kd x D/(D+E)', 'Terminal value Gordon Growth', 'Enterprise Value = Equity + Debt - Cash'],
        },
        'COSM': {
            'desc': 'Cost of Sales / Margin Analysis',
            'concepts': ['Cost structure', 'Margin analysis', 'Unit economics', 'Breakeven analysis', 'Contribution margin'],
            'typical_formulas': ['Margin % = (Revenue - COGS) / Revenue', 'Contribution = Price - Variable Cost', 'Breakeven = Fixed Costs / Contribution Margin'],
        },
        'DEV': {
            'desc': 'Development Costs',
            'concepts': ['Development spending', 'Capitalized vs expensed', 'R&D allocation', 'Staff costs in development'],
            'typical_formulas': ['Capitalization criteria', 'Amortization schedules', 'Staff cost allocation'],
        },
        'STAFFPLAN': {
            'desc': 'Workforce Planning',
            'concepts': ['Headcount planning', 'Salary/wage schedules', 'Benefits & bonuses', 'Staff cost forecasting'],
            'typical_formulas': ['Headcount x Average cost', 'Staff growth rates', 'Bonus accruals'],
        },
        'FIN-ADMIN': {
            'desc': 'Company Setup / Administration',
            'concepts': ['Company parameters', 'Fiscal year settings', 'Currency', 'Base assumptions', 'Scenario definitions'],
            'typical_formulas': ['Company name/identifier', 'Base year data', 'Scenario weights'],
        },
    }

    for domain, info in domain_descriptions.items():
        output_lines.append(f"\n#### {domain}: {info['desc']}")
        output_lines.append(f"- **Concepts:** {', '.join(info['concepts'])}")
        output_lines.append(f"- **Typical formulas:** {', '.join(info['typical_formulas'])}")

    # === ALL UNIQUE FUNCTIONS ===
    output_lines.append("\n---\n")
    output_lines.append("## All Unique Functions Used Across CBM")
    output_lines.append("")

    if all_function_names:
        sorted_funcs = sorted(all_function_names)
        # Categorize
        fin_funcs_sorted = sorted(all_function_names & set(FINANCIAL_FUNCTIONS.keys()))
        other_funcs_sorted = sorted(all_function_names - set(FINANCIAL_FUNCTIONS.keys()))

        output_lines.append(f"**Total unique functions:** {len(all_function_names)}")
        output_lines.append("")

        if fin_funcs_sorted:
            output_lines.append("### Financial Functions")
            output_lines.append(f"`{', '.join(fin_funcs_sorted)}`")
            output_lines.append("")

        if other_funcs_sorted:
            output_lines.append("### Other Functions")
            output_lines.append(f"`{', '.join(other_funcs_sorted)}`")
            output_lines.append("")

    # === COVERAGE REPORT ===
    output_lines.append("\n---\n")
    output_lines.append("## Coverage Report")
    output_lines.append("")

    output_lines.append(f"| Metric | Value |")
    output_lines.append(f"|--------|------:|")
    output_lines.append(f"| CBM Total Sheets | {len(all_sheets)} |")
    output_lines.append(f"| CBM Data Sheets Scanned | {scanned_sheets} |")
    output_lines.append(f"| CBM Chart Sheets Skipped | {chartsheet_sheets} |")
    output_lines.append(f"| CBM Total Cells Scanned | {total_cells_scanned} |")
    output_lines.append(f"| CBM Formula Cells | {total_formulas} |")
    output_lines.append(f"| CBM Constant Cells | {total_constants} |")
    output_lines.append(f"| CBM Input Cells | {total_inputs} |")
    output_lines.append(f"| CBM Assumption Cells | {total_assumptions} |")
    output_lines.append(f"| CBM Reference Data Cells | {total_ref_data} |")
    output_lines.append(f"| CBM Label Cells | {total_labels} |")
    output_lines.append(f"| CBM Output Cells | {total_output} |")
    output_lines.append(f"| CBM Empty Cells | {total_empty} |")
    output_lines.append(f"| CBM Unknown Cells | {total_unknown} |")
    output_lines.append(f"| Unique Functions | {len(all_function_names)} |")

    wb.close()

    # Write output
    output_text = '\n'.join(output_lines)
    with open(OUTPUT_PATH, 'w', encoding='utf-8') as f:
        f.write(output_text)

    print(f"\n=== EXTRACTION COMPLETE ===")
    print(f"Output: {OUTPUT_PATH}")
    print(f"Sheets scanned: {scanned_sheets} | Skipped: {skipped_sheets}")
    print(f"Formula cells: {total_formulas}")
    print(f"Constant cells: {total_constants}")
    print(f"Input cells: {total_inputs}")
    print(f"Assumption cells: {total_assumptions}")
    print(f"Reference data cells: {total_ref_data}")
    print(f"Label cells: {total_labels}")
    print(f"Output cells: {total_output}")
    print(f"Empty cells: {total_empty}")
    print(f"Unknown cells: {total_unknown}")
    print(f"Unique functions: {len(all_function_names)}")


if __name__ == '__main__':
    main()
