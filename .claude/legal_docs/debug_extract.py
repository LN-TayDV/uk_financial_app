# -*- coding: utf-8 -*-
import re, os, json

log = []

with open('.claude/legal_docs/parsed_VBHN_2015.txt', encoding='utf-8', errors='replace') as f:
    tndn = f.read()

lines = tndn.split('\n')
log.append(f"Total lines: {len(lines)}")

# Find Điều 10 line
found_10 = None
for i, line in enumerate(lines):
    if 'Điều 10' in line:
        found_10 = i
        log.append(f"Điều 10 found at line {i}: {repr(line.strip()[:50])}")
        log.append(f"Regex match: {re.match(r'Diều\s+10\s*\.\s*\S', line.strip())}")
        break

# Find Điều 11 line
found_11 = None
for i, line in enumerate(lines):
    if 'Điều 11' in line:
        found_11 = i
        log.append(f"Điều 11 found at line {i}")
        break

os.makedirs('.claude/legal_docs/extracted', exist_ok=True)

# Extract Điều 10
if found_10 is not None:
    result = []
    for i in range(found_10, len(lines)):
        line = lines[i].strip()
        result.append(line)
        if i > found_10 and re.match(r'Diều\s+\d+\.', line):
            break
        if i - found_10 > 200:  # safety limit
            break
    content = '\n'.join(result)
    out = '.claude/legal_docs/extracted/TNDN_Dieu10.txt'
    with open(out, 'w', encoding='utf-8', errors='replace') as f:
        f.write(content)
    log.append(f"Điều 10 extracted: {len(content)} chars, {len(result)} lines")

# Extract Điều 11
if found_11 is not None:
    result = []
    for i in range(found_11, len(lines)):
        line = lines[i].strip()
        result.append(line)
        if i > found_11 and re.match(r'Diều\s+\d+\.', line):
            break
        if i - found_11 > 200:
            break
    content = '\n'.join(result)
    out = '.claude/legal_docs/extracted/TNDN_Dieu11.txt'
    with open(out, 'w', encoding='utf-8', errors='replace') as f:
        f.write(content)
    log.append(f"Điều 11 extracted: {len(content)} chars")

with open('.claude/legal_docs/extracted/debug.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(log))

log.append("Done")
print(json.dumps(log, ensure_ascii=False))
