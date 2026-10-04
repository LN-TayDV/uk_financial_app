"""
Step 2 v2: Extract DTOs from SPEC.md §5/§6 code blocks.
Handles: §5 Trường & control table | §6 TypeScript code blocks | §7 DTO section
"""
import os, re, sys
sys.stdout.reconfigure(encoding='utf-8')

# Module → CTX mapping
CTX_MAP = {
    'ACC': 'acc', 'ANL': 'anl', 'APA': 'apar', 'CAS': 'cas',
    'CFN': 'cfn', 'DAT': 'dat', 'FRM': 'frm', 'GOV': 'gov',
    'HOM': 'hom', 'ORD': 'ord', 'PFL': 'pfl', 'SEC': 'sec',
    'SET': 'set', 'SYS': 'sys', 'TAX': 'tax', 'TSX': 'tsx',
    'UID': 'uid',
}

def extract_from_ts_block(content):
    """Extract TypeScript interfaces from ```typescript blocks."""
    interfaces = []
    # Find all typescript code blocks
    pattern = r'```typescript\s*\n(.*?)\n```'
    for match in re.finditer(pattern, content, re.S):
        block = match.group(1)
        # Extract interface definitions
        for iface_match in re.finditer(r'(?:export\s+)?interface\s+(\w+)\s*\{([^}]*)\}', block, re.S):
            name = iface_match.group(1)
            body = iface_match.group(2)
            fields = []
            for line in body.split('\n'):
                line = line.strip()
                if not line or line.startswith('//'):
                    continue
                # Match: fieldName: Type;
                fmatch = re.match(r'(\w+)\s*:\s*([^;]+);?', line)
                if fmatch:
                    fname = fmatch.group(1)
                    ftype = fmatch.group(2).strip()
                    if fname not in ('meta', 'data', 'error', 'pagination', 'items', 'filters'):
                        fields.append({'code': fname, 'type': ftype})
            interfaces.append({'name': name, 'fields': fields, 'source': 'typescript'})
    return interfaces

def extract_from_field_table(content):
    """Extract fields from §5 field table."""
    rows = []
    # Find field table sections (not "Sub-screens")
    # Pattern: section that has columns "Mã" and "Kiểu"
    for m in re.finditer(r'## 5[.\s][^\n]*\n(.*?)(?=## [0-9]|\Z)', content, re.S):
        section_text = m.group(0)
        # Check if this section has the right columns
        if 'Mã' not in section_text and 'Kiểu' not in section_text:
            continue
        for line in section_text.split('\n'):
            # Match: | `code` | label | type | BB | notes |
            match = re.match(r'\|\s*\x60([^\x60]+)\x60\s+\|\s+([^\|]+?)\s+\|\s+([^\|]+?)\s+\|', line.strip())
            if match:
                code = match.group(1).strip()
                label = match.group(2).strip()
                ftype = match.group(3).strip()
                rows.append({'code': code, 'label': label, 'type': ftype})
    return rows

def ts_type_map(ftype):
    """Map SPEC type to TypeScript."""
    ftype_lower = ftype.lower()
    mapping = {
        'date': 'string', 'datetime': 'string', 'period': 'Period',
        'string': 'string', 'text': 'string', 'enum': 'string',
        'number': 'number', 'money': 'number', 'tiền': 'number',
        'số': 'number', 'ngày': 'number', '%': 'number',
        'boolean': 'boolean', 'checkbox': 'boolean',
        'radio': 'string', 'select': 'string',
        'tab': 'string', 'Period': 'Period',
    }
    return mapping.get(ftype_lower, 'string')

def generate_ts_interfaces(screen_id, ts_interfaces):
    """Generate TypeScript from extracted TS code blocks."""
    lines = [
        f"// Source: extracted from SPEC.md §6/§7 TypeScript blocks",
        f"// Screen: {screen_id}",
        f"// ⚠️ VERIFY: check fn-formula.md for formula fields",
        "",
    ]
    for iface in ts_interfaces:
        lines.append(f"export interface {iface['name']} {{")
        for f in iface['fields']:
            lines.append(f"  /** Source: {f['type']} */")
            lines.append(f"  {f['code']}: {f['type']};")
        lines.append("}")
        lines.append("")
    return '\n'.join(lines)

def generate_from_fields(screen_id, fields):
    """Generate TypeScript from field table."""
    dto_name = screen_id.replace('-', '') + 'DTO'
    lines = [
        f"// AUTO-GENERATED from SPEC.md §5 field table",
        f"// Screen: {screen_id}",
        f"// ⚠️ VERIFY: check fn-formula.md for formula fields, CONCEPT_CATALOG.md for metric definitions",
        "",
        f"export interface {dto_name} {{",
    ]
    for f in fields:
        ts_t = ts_type_map(f['type'])
        lines.append(f"  /** {f['label']} [{f['type']}] */")
        lines.append(f"  {f['code']}: {ts_t};")
    lines.append("}")
    lines.append("")
    lines.append(f"export interface {dto_name}Response {{")
    lines.append("  data: " + dto_name + ";")
    lines.append("  meta?: { certStatus?: string; periodId?: string; };")
    lines.append("}")
    return '\n'.join(lines)

# All screens
all_screens = [
    ('ACC/001/a', 'ACC-001', 'acc'),
    ('ACC/002/a', 'ACC-002', 'acc'),
    ('ACC/002/b', 'ACC-002', 'acc'),
    ('ACC/002/c', 'ACC-002', 'acc'),
    ('ACC/005/a', 'ACC-005', 'acc'),
    ('ANL/001/a', 'ANL-001', 'anl'),
    ('ANL/002/a', 'ANL-002', 'anl'),
    ('APA/001/a', 'APA-001', 'apar'),
    ('APA/002/a', 'APA-002', 'apar'),
    ('APA/003/a', 'APA-003', 'apar'),
    ('APA/101/a', 'APA-101', 'apar'),
    ('CAS/001/a', 'CAS-001', 'cas'),
    ('CAS/002/a', 'CAS-002', 'cas'),
    ('CAS/003/a', 'CAS-003', 'cas'),
    ('CAS/101/a', 'CAS-101', 'cas'),
    ('CAS/102/a', 'CAS-102', 'cas'),
    ('CFN/001/a', 'CFN-001', 'cfn'),
    ('CFN/002/a', 'CFN-002', 'cfn'),
    ('CFN/003/a', 'CFN-003', 'cfn'),
    ('CFN/004/a', 'CFN-004', 'cfn'),
    ('CFN/101/a', 'CFN-101', 'cfn'),
    ('CFN/102/a', 'CFN-102', 'cfn'),
    ('DAT/001/a', 'DAT-001', 'dat'),
    ('DAT/002/a', 'DAT-002', 'dat'),
    ('DAT/003/a', 'DAT-003', 'dat'),
    ('DAT/004/a', 'DAT-004', 'dat'),
    ('DAT/005/a', 'DAT-005', 'dat'),
    ('DAT/006/a', 'DAT-006', 'dat'),
    ('DAT/101/a', 'DAT-101', 'dat'),
    ('DAT/102/a', 'DAT-102', 'dat'),
    ('DAT/103/a', 'DAT-103', 'dat'),
    ('FRM/001/a', 'FRM-001', 'frm'),
    ('FRM/002/a', 'FRM-002', 'frm'),
    ('FRM/101/a', 'FRM-101', 'frm'),
    ('FRM/102/a', 'FRM-102', 'frm'),
    ('GOV/001/a', 'GOV-001', 'gov'),
    ('HOM/001/a', 'HOM-001', 'hom'),
    ('ORD/001/a', 'ORD-001', 'ord'),
    ('ORD/002/a', 'ORD-002', 'ord'),
    ('ORD/002/b', 'ORD-002', 'ord'),
    ('PFL/001/a', 'PFL-001', 'pfl'),
    ('PFL/002/a', 'PFL-002', 'pfl'),
    ('PFL/002/b', 'PFL-002', 'pfl'),
    ('PFL/002/c', 'PFL-002', 'pfl'),
    ('PFL/002/d', 'PFL-002', 'pfl'),
    ('SEC/001/a', 'SEC-001', 'sec'),
    ('SEC/002/a', 'SEC-002', 'sec'),
    ('SEC/002/b', 'SEC-002', 'sec'),
    ('SEC/003/a', 'SEC-003', 'sec'),
    ('SET/001/b', 'SET-001', 'set'),
    ('SET/001/c', 'SET-001', 'set'),
    ('SET/001/d', 'SET-001', 'set'),
    ('SYS/101/a', 'SYS-101', 'sys'),
    ('SYS/102/a', 'SYS-102', 'sys'),
    ('SYS/103/a', 'SYS-103', 'sys'),
    ('SYS/104/a', 'SYS-104', 'sys'),
    ('SYS/105/a', 'SYS-105', 'sys'),
    ('SYS/107/a', 'SYS-107', 'sys'),
    ('TAX/001/a', 'TAX-001', 'tax'),
    ('TAX/002/a', 'TAX-002', 'tax'),
    ('TSX/001/a', 'TSX-001', 'tsx'),
    ('TSX/002/a', 'TSX-002', 'tsx'),
    ('TSX/003/a', 'TSX-003', 'tsx'),
    ('TSX/101/a', 'TSX-101', 'tsx'),
    ('TSX/102/a', 'TSX-102', 'tsx'),
    ('UID/001/a', 'UID-001', 'uid'),
    ('UID/002/a', 'UID-002', 'uid'),
]

generated = []
skipped = []
errors = []

for screen_path, screen_id, ctx in all_screens:
    spec_path = f'.claude/screens/{screen_path}/SPEC.md'
    if not os.path.exists(spec_path):
        skipped.append(f"{screen_id} (SPEC not found)")
        continue

    try:
        with open(spec_path, 'r', encoding='utf-8', errors='replace') as f:
            content = f.read()
    except Exception as e:
        errors.append(f"{screen_id}: {e}")
        continue

    # Try extract from TypeScript code blocks first
    ts_interfaces = extract_from_ts_block(content)

    # Try extract from field table
    field_rows = extract_from_field_table(content)

    if not ts_interfaces and not field_rows:
        skipped.append(f"{screen_id} (no fields)")
        continue

    # Create output directory
    dto_dir = f'domain/{ctx}/dto'
    os.makedirs(dto_dir, exist_ok=True)

    if ts_interfaces:
        # Use extracted TypeScript interfaces
        dto_path = f'{dto_dir}/{screen_id.replace("-","")}DTO.ts'
        code = generate_ts_interfaces(screen_id, ts_interfaces)
        with open(dto_path, 'w', encoding='utf-8') as f:
            f.write(code)
        generated.append(f"{screen_id}: {len(ts_interfaces)} interfaces from TS blocks -> {dto_path}")
    elif field_rows:
        # Generate from field table
        dto_path = f'{dto_dir}/{screen_id.replace("-","")}DTO.ts'
        code = generate_from_fields(screen_id, field_rows)
        with open(dto_path, 'w', encoding='utf-8') as f:
            f.write(code)
        generated.append(f"{screen_id}: {len(field_rows)} fields from table -> {dto_path}")

print(f"Generated: {len(generated)}")
print(f"Skipped: {len(skipped)}")
print(f"Errors: {len(errors)}")
print()
for g in sorted(generated):
    print(f"  + {g}")
print()
if skipped:
    print(f"Skipped ({len(skipped)}):")
    for s in sorted(skipped):
        print(f"  - {s}")
if errors:
    print(f"Errors ({len(errors)}):")
    for e in errors:
        print(f"  ! {e}")
