"""Step 2: Scan all 68 SPECs for fields/actions/DTOs."""
import os, re, sys
sys.stdout.reconfigure(encoding='utf-8')

all_screens = [
    'ACC/001/a','ACC/002/a','ACC/002/b','ACC-002/c','ACC/005/a',
    'ANL/001/a','ANL/002/a',
    'APA/001/a','APA/002/a','APA/003/a','APA-101/a',
    'CAS/001/a','CAS/002/a','CAS/003/a','CAS-101/a','CAS-102/a',
    'CFN/001/a','CFN/002/a','CFN/003/a','CFN/004/a','CFN-101/a','CFN-102/a',
    'DAT/001/a','DAT/002/a','DAT/003/a','DAT/004/a','DAT/005/a','DAT/006/a','DAT/101/a','DAT/102/a','DAT/103/a',
    'FRM/001/a','FRM/002/a','FRM-101/a','FRM-102/a',
    'GOV/001/a',
    'HOM/001/a',
    'ORD/001/a','ORD/002/a','ORD-002/b',
    'PFL/001/a','PFL/002/a','PFL-002/b','PFL/002/c','PFL-002/d',
    'SEC/001/a','SEC/002/a','SEC/002/b','SEC/003/a',
    'SET/001/b','SET/001/c','SET/001/d',
    'SYS/101/a','SYS/102/a','SYS/103/a','SYS/104/a','SYS-105/a','SYS/107/a',
    'TAX/001/a','TAX/002/a',
    'TSX/001/a','TSX/002/a','TSX/003/a','TSX/101/a','TSX-102/a',
    'UID/001/a','UID/002/a',
]

results = {}
for screen in all_screens:
    # Try different path variations
    path = None
    for variant in [
        f'.claude/screens/{screen}/SPEC.md',
        f'.claude/screens/{screen.upper()}/SPEC.md',
    ]:
        if os.path.exists(variant):
            path = variant
            break

    if not path:
        results[screen] = {'status': 'NOT_FOUND', 'fields': 0, 'actions': 0, 'has_dto': False, 'has_sm': False, 'purpose': ''}
        continue

    with open(path, 'r', encoding='utf-8', errors='replace') as f:
        content = f.read()

    field_lines = re.findall(r'\|\s*`([^`]+)`\s*\|', content)
    fields = [f.strip() for f in field_lines if f.strip() and len(f.strip()) < 50 and not f.strip().startswith('//')]

    action_matches = re.findall(r'(?:POST|GET|PUT|DELETE|PATCH)\s+[/a-zA-Z0-9_{}-]+', content)
    has_dto = bool(re.search(r'(?:interface|type)\s+\w+(?:DTO|VM)', content))
    has_sm = bool(re.search(r'State\s*Machine|StateMachine|INITIAL.*LOADING|LOADING.*ERROR', content, re.I))

    m = re.search(r'## 1\..*?\n.*?\n(.*?)(?=\n##|\Z)', content, re.S)
    purpose = m.group(1).strip()[:100] if m else ''

    results[screen] = {
        'status': 'OK',
        'fields': len(fields),
        'actions': len(action_matches),
        'has_dto': has_dto,
        'has_sm': has_sm,
        'purpose': purpose,
    }

for screen, info in sorted(results.items()):
    dto = 'DTO' if info['has_dto'] else 'no-DTO'
    sm = 'SM' if info['has_sm'] else 'no-SM'
    print(f"{screen}|fields={info['fields']}|actions={info['actions']}|{dto}|{sm}|{info['purpose'][:60]}")

ok = [k for k,v in results.items() if v['status'] == 'OK']
has_dto = [k for k,v in results.items() if v['has_dto']]
has_sm = [k for k,v in results.items() if v['has_sm']]
print(f"\nTotal: {len(ok)} OK, {len(has_dto)} with DTO, {len(has_sm)} with SM")
not_found = [k for k,v in results.items() if v['status'] == 'NOT_FOUND']
if not_found:
    print(f"NOT FOUND: {not_found}")
