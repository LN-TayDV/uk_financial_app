"""Step 1 /step-1: Scan all 68 SPECs for domain concepts."""
import os, re, sys
sys.stdout.reconfigure(encoding='utf-8')

screens = [
    'ACC/001/a','ACC/002/a','ACC/002/b','ACC/002/c','ACC/005/a',
    'ANL/001/a','ANL/002/a',
    'APA/001/a','APA/002/a','APA/003/a','APA/101/a',
    'CAS/001/a','CAS/002/a','CAS/003/a','CAS/101/a','CAS/102/a',
    'CFN/001/a','CFN/002/a','CFN/003/a','CFN/004/a','CFN/101/a','CFN/102/a',
    'DAT/001/a','DAT/002/a','DAT/003/a','DAT/004/a','DAT/005/a','DAT/006/a','DAT/101/a','DAT/102/a','DAT/103/a',
    'FRM/001/a','FRM/002/a','FRM/101/a','FRM/102/a',
    'GOV/001/a',
    'HOM/001/a',
    'ORD/001/a','ORD/002/a','ORD/002/b',
    'PFL/001/a','PFL/002/a','PFL/002/b','PFL/002/c','PFL/002/d',
    'SEC/001/a','SEC/002/a','SEC/002/b','SEC/003/a',
    'SET/001/b','SET/001/c','SET/001/d',
    'SYS/101/a','SYS/102/a','SYS/103/a','SYS/104/a','SYS/105/a','SYS/107/a',
    'TAX/001/a','TAX/002/a',
    'TSX/001/a','TSX/002/a','TSX/003/a','TSX/101/a','TSX/102/a',
    'UID/001/a','UID/002/a',
]

found = 0
not_found = []
for screen in screens:
    path = f'.claude/screens/{screen}/SPEC.md'
    if os.path.exists(path):
        found += 1
    else:
        not_found.append(screen)

print(f'Found: {found}/68')
if not_found:
    print(f'NOT FOUND: {not_found}')
